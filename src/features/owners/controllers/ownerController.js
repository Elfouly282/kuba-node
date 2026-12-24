const mongoose = require('mongoose');
const User = require('../../auth/models/userModel');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Review = require('../../reviews/models/reviewModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const { getImageUrl } = require('../../../utils/imageUrl');
const { isPublicListing } = require('../../search/listingSearch');
const { presentReview } = require('../../reviews/reviewService');

exports.getPublicProfile = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return next(new APIError('errors.invalidOwnerId', 400));
        }

        const owner = await User.findById(req.params.id).select('name avatar role createdAt active');
        if (!owner || owner.active === false || !['owner', 'advertiser', 'admin'].includes(owner.role)) {
            return next(new APIError('errors.ownerNotFound', 404));
        }

        const listings = await Advertisement.find({
            owner: owner._id,
            active: { $ne: false },
            status: { $nin: ['draft', 'pending', 'archived'] },
        })
            .select('title titleAr image price pricing ratingAverage ratingCount city region type')
            .populate('city', 'name nameAr')
            .populate('region', 'name nameAr')
            .sort({ createdAt: -1 });

        const publicListings = listings.filter(isPublicListing);
        const listingIds = publicListings.map((ad) => ad._id);

        const [stats] = listingIds.length
            ? await Review.aggregate([
                { $match: { advertisement: { $in: listingIds } } },
                {
                    $group: {
                        _id: null,
                        ratingAverage: { $avg: '$rating' },
                        ratingCount: { $sum: 1 },
                    },
                },
            ])
            : [];

        const recentReviews = listingIds.length
            ? await Review.find({ advertisement: { $in: listingIds } })
                .populate('user', 'name avatar')
                .sort({ createdAt: -1 })
                .limit(6)
            : [];

        SuccessResponse.ok(res, {
            data: {
                owner: {
                    id: owner._id,
                    name: owner.name || '',
                    avatar: owner.avatar ? getImageUrl(owner.avatar) : '',
                    memberSince: owner.createdAt,
                    listingsCount: publicListings.length,
                    ratingAverage: stats ? Math.round(stats.ratingAverage * 10) / 10 : 0,
                    ratingCount: stats ? stats.ratingCount : 0,
                    listings: publicListings.map((ad) => ({
                        id: ad._id,
                        title: ad.title,
                        titleAr: ad.titleAr,
                        image: ad.image ? getImageUrl(ad.image) : '',
                        price: ad.pricing?.finalPrice ?? ad.price ?? 0,
                        currency: ad.pricing?.currency || 'USD',
                        ratingAverage: ad.ratingAverage || 0,
                        ratingCount: ad.ratingCount || 0,
                        type: ad.type,
                        city: ad.city,
                        region: ad.region,
                    })),
                    reviews: recentReviews.map(presentReview),
                },
            },
        });
    } catch (err) {
        next(err);
    }
};
