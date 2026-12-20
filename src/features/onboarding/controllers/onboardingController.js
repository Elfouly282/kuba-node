const OnboardingScreen = require('../models/onboardingScreenModel');
const { localizeOnboardingScreens } = require('../../../../utils/localize');
const { presentOnboardingScreens } = require('../presentOnboardingScreen');
const { SuccessResponse } = require('../../../utils/apiResponse');

exports.getAll = async (req, res) => {
    const screens = await OnboardingScreen.find().sort('order');
    const presented = presentOnboardingScreens(screens);

    SuccessResponse.ok(res, {
        results: presented.length,
        data: { screens: localizeOnboardingScreens(presented, req.locale) },
    });
};
