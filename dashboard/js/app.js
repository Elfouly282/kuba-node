// ─── Kuba Admin Dashboard Application ─────────────────────────────────────────

const I18N = {
    ar: {
        appName: 'لوحة تحكم كوبا',
        appSubtitle: 'الإدارة والتحكم الشامل بالتطبيق',
        overview: 'نظرة عامة',
        overviewSubtitle: 'ملخص سريع لحالة التطبيق والأقسام',
        navGroupGeneral: 'عام',
        navGroupPeople: 'المستخدمون',
        navGroupContent: 'المحتوى',
        navGroupApp: 'واجهة التطبيق',
        navGroupSystem: 'النظام',
        sectionUsers: 'المستخدمون والحجوزات',
        sectionListings: 'العقارات والمواقع',
        sectionApp: 'واجهة التطبيق',
        bookings: 'الحجوزات والطلبات',
        listingRequestsTitle: 'طلبات إضافة إعلان',
        listingRequestsSubtitle: 'طلبات المستخدمين من التطبيق — قبول يفعّل الإعلان والحساب كمقدّم خدمة',
        listingRequestsSearchPlaceholder: 'ابحث بالاسم، البريد، أو عنوان الإعلان...',
        listingRequestsListing: 'الإعلان',
        listingRequestsDate: 'تاريخ الطلب',
        listingRequestsPendingOnly: 'قيد المراجعة فقط',
        listingRequestsApproved: 'مقبولة',
        listingRequestsRejected: 'مرفوضة',
        listingRequestApprove: 'قبول',
        listingRequestReject: 'رفض',
        confirmApproveListingRequest: 'قبول الطلب وتفعيل الإعلان وترقية المستخدم كصاحب إعلان؟',
        listingRequestRejectPrompt: 'سبب الرفض (اختياري — يُرسل للمستخدم بالبريد):',
        kpiRegistered: 'المسجلين في النظام',
        kpiActiveHint: 'حسابات نشطة ومفعلة',
        kpiBookingsHint: 'طلبات الحجز المسجلة',
        kpiAdsHint: 'شاليهات ووحدات سكنية',
        kpiRegionsHint: 'المدن والمحافظات',
        kpiTypesHint: 'شاليهات، فنادق، يخوت',
        kpiCategoriesHint: 'تصنيفات العرض الرئيسية',
        kpiBannersHint: 'بانرات الواجهة النشطة',
        kpiOnboardingHint: 'شاشات البداية',
        users: 'إدارة المستخدمين',
        notificationsTitle: 'الإشعارات',
        notificationsSubtitle: 'اختَر مين هيوصله الإشعار، اكتب الرسالة، وشوف شكلها قبل الإرسال.',
        notificationAudience: 'الجمهور',
        notificationOne: 'شخص واحد',
        notificationGroup: 'مجموعة',
        notificationCity: 'مدينة كاملة',
        notificationRegion: 'منطقة',
        notificationRecipients: 'كل المستخدمين في قاعدة البيانات',
        notificationTitleLabel: 'عنوان الإشعار',
        notificationBodyLabel: 'نص الإشعار',
        notificationImageLabel: 'صورة (اختياري)',
        notificationImageUrlLabel: 'أو رابط صورة',
        notificationSend: 'إرسال الإشعار',
        notificationHistory: 'الإشعارات السابقة',
        notificationStepAudience: 'مين هيوصله الإشعار؟',
        notificationStepAudienceHint: 'اختَر شخص واحد، مجموعة، أو كل مستخدمي مدينة أو منطقة.',
        notificationOneHint: 'مستخدم محدد من القائمة',
        notificationGroupHint: 'أكتر من شخص في نفس الرسالة',
        notificationCityHint: 'كل المستخدمين في المدينة',
        notificationRegionHint: 'كل المستخدمين في المنطقة',
        notificationSearchPlaceholder: 'ابحث بالاسم أو الإيميل أو الموبايل',
        notificationSelectVisible: 'تحديد الظاهر',
        notificationClearVisible: 'إلغاء تحديد الظاهر',
        notificationCityLabel: 'المدينة',
        notificationRegionLabel: 'المنطقة',
        notificationStepMessage: 'اكتب الرسالة',
        notificationStepMessageHint: 'العنوان والنص يظهروا للمستخدم على الموبايل. الصورة اختيارية.',
        notificationTitlePlaceholder: 'مثال: عرض جديد في سهل حشيش',
        notificationBodyPlaceholder: 'اكتب الرسالة اللي هتوصل للمستخدم',
        notificationImageDrop: 'اضغط لاختيار صورة',
        notificationImageHint: 'JPG أو PNG أو WEBP',
        notificationClearImage: 'إزالة الصورة',
        notificationSendHint: 'راجع المعاينة والجمهور قبل الإرسال.',
        notificationPreviewTitle: 'شكل الإشعار على الموبايل',
        notificationPreviewHint: 'دي معاينة تقريبية للي هيشوفه المستخدم.',
        notificationPreviewNow: 'الآن',
        notificationPreviewEmptyTitle: 'عنوان الإشعار',
        notificationPreviewEmptyBody: 'نص الإشعار هيظهر هنا',
        notificationHistoryHint: 'آخر الرسائل اللي اتبعتت من اللوحة.',
        onboarding: 'شاشات الترحيب',
        privacyPolicy: 'سياسة الخصوصية',
        cancellationPolicy: 'سياسة الإلغاء والاسترجاع',
        cancellationPolicySubtitle: 'سياسة واحدة لكل التطبيق. عدّل الأرقام والمفاتيح، والتطبيق يستلم النص جاهز.',
        cancellationTitles: 'عنوان السياسة',
        cancellationRules: 'جدول الخصم حسب موعد الإلغاء',
        cancellationRulesHint: 'كل صف معناه: لو العميل لغى قبل العدد ده من الأيام، يتخصم النسبة دي.',
        addRule: 'إضافة صف',
        cancellationTourismTerms: 'أحكام الحجز السياحي',
        cancellationTourismHint: 'البنود دي بتدخل تلقائي في النص اللي هيظهر للعميل.',
        termNoShow: 'عدم الحضور يخصم',
        termUnusedNights: 'استرجاع الليالي غير المستخدمة عند المغادرة المبكرة',
        termDateChange: 'تعديل التاريخ مسموح',
        termDateChangeDays: 'آخر موعد لتعديل التاريخ قبل الوصول',
        termWeather: 'إلغاء الرحلة بسبب الطقس أو البحر: استرجاع كامل أو إعادة جدولة',
        termFees: 'رسوم النظافة والخدمة تُسترجع في فترة الإلغاء المجاني فقط',
        termHostCancel: 'لو مقدم الخدمة ألغى: استرجاع كامل للعميل',
        termLateArrival: 'التأخير في الوصول لا يلغي الحجز تلقائياً',
        termRefundDays: 'الاسترجاع يتم خلال',
        termDaysUnit: 'يوم',
        cancellationNotes: 'ملاحظات إضافية تظهر تحت السياسة',
        cancellationNotesAr: 'عربي',
        cancellationNotesEn: 'English',
        cancellationPreviewTitle: 'النص اللي هيوصل للتطبيق',
        cancellationPreviewHint: 'ده الكلام اللي العميل هيقراه. بيتحدث لوحده وأنت بتعدّل.',
        cancellationDaysBefore: 'لو ألغى قبل',
        cancellationDeductPercent: 'يتخصم',
        cancellationDaysUnit: 'يوم',
        removeRule: 'حذف',
        privacyPolicySubtitle: 'الرابط العام المطلوب في Google Play و App Store. الصفحة مفتوحة بدون تسجيل دخول.',
        privacyStoreLink: 'رابط المتاجر',
        privacyStoreHint: 'الصق هذا الرابط في Google Play Console و App Store Connect.',
        privacyContentAr: 'النص (باللغة العربية)',
        privacyContentEn: 'النص (باللغة الإنجليزية)',
        copy: 'نسخ',
        open: 'فتح',
        privacyUpdatedAt: 'آخر تحديث',
        categoriesBanners: 'الفئات والبانرات',
        systemStatus: 'فحص النظام والـ APIs',
        logout: 'تسجيل الخروج',
        online: 'متصل',
        totalUsers: 'إجمالي المستخدمين',
        activeUsers: 'المستخدمون النشطون',
        verifiedAccounts: 'الحسابات الموثقة',
        totalOnboarding: 'شاشات الترحيب',
        quickActions: 'إجراءات سريعة',
        addUser: 'إضافة مستخدم جديد',
        addOnboarding: 'إضافة شاشة ترحيب',
        refresh: 'تحديث البيانات',
        recentUsers: 'أحدث المستخدمين المسجلين',
        systemInfo: 'معلومات الخادم وقاعدة البيانات',
        environment: 'البيئة',
        serverTime: 'توقيت الخادم',
        databaseStatus: 'حالة قاعدة البيانات',
        connected: 'متصلة بنجاح (MongoDB)',
        searchUsersPlaceholder: 'ابحث بالاسم، البريد أو الهاتف...',
        filterAll: 'الكل',
        filterActive: 'نشط فقط',
        filterInactive: 'معطل فقط',
        filterVerified: 'موثق',
        filterUnverified: 'غير موثق',
        filterGoogle: 'Google',
        filterLocal: 'محلي (كلمة مرور)',
        roleAdmin: 'مدير (Admin)',
        roleUser: 'مستخدم (User)',
        user: 'المستخدم',
        contact: 'الاتصال',
        provider: 'طريقة التسجيل',
        status: 'الحالة',
        role: 'الصلاحية',
        actions: 'الإجراءات',
        edit: 'تعديل',
        delete: 'حذف',
        active: 'نشط',
        inactive: 'معطل',
        verified: 'موثق',
        unverified: 'غير موثق',
        confirmDeleteUser: 'هل أنت متأكد من رغبتك في حذف هذا المستخدم نهائياً؟',
        confirmDeleteScreen: 'هل أنت متأكد من رغبتك في حذف شاشة الترحيب هذه؟',
        save: 'حفظ',
        cancel: 'إلغاء',
        close: 'إغلاق',
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        phone: 'الهاتف',
        titleEn: 'العنوان (باللغة الإنجليزية)',
        titleAr: 'العنوان (باللغة العربية)',
        descEn: 'الوصف (باللغة الإنجليزية)',
        descAr: 'الوصف (باللغة العربية)',
        order: 'الترتيب',
        image: 'الصورة',
        onboardingMedia: 'صورة أو فيديو الشاشة',
        onboardingMediaHint: 'الفيديو يُضغط تلقائياً بعد الرفع ليصبح أخف وأنسب للموبايل. الحد الأقصى 80 ميجابايت.',
        onboardingSavingVideo: 'جاري رفع الفيديو وضغطه...',
        screenPreview: 'معاينة شاشة الترحيب',
        loginTitle: 'تسجيل الدخول للوحة التحكم',
        loginSubtitle: 'أدخل بيانات حساب المدير للمتابعة',
        loginBtn: 'دخول للوحة التحكم',
        quickFillAdmin: 'تعبئة بيانات المدير التجريبي',
        forgotPassword: 'نسيت كلمة المرور؟',
        forgotPasswordHint: 'أدخل بريد تسجيل الدخول أو الإيميل الشخصي، وسنرسل رمز التحقق إلى الإيميل الشخصي.',
        sendResetOtp: 'إرسال رمز التحقق',
        backToLogin: 'العودة لتسجيل الدخول',
        otpHint: 'أدخل الرمز المكوّن من 6 أرقام اللي وصلك على البريد. الرمز صالح لمدة 10 دقائق.',
        otpCode: 'رمز التحقق',
        verifyOtp: 'تأكيد الرمز',
        resendOtp: 'إعادة إرسال الرمز',
        changeEmail: 'تغيير البريد الإلكتروني',
        resetPasswordHint: 'اختَر كلمة مرور جديدة لحساب لوحة التحكم.',
        newPassword: 'كلمة المرور الجديدة',
        confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
        saveNewPassword: 'حفظ كلمة المرور',
        categoriesInfo: 'قسم إدارة التصنيفات والبانرات الإعلانية المرتبطة بإعلانات التطبيق.',
        addCategory: 'إضافة تصنيف جديد',
        addBanner: 'إضافة بانر جديد',
        categoriesTitle: 'الأقسام والتصنيفات',
        addSection: 'إضافة قسم',
        bannersTitle: 'البانرات الإعلانية',
        flashsaleTitle: 'عروض الفلاش',
        flashsaleSubtitle: 'اختر من الإعلانات الموجودة ما يظهر في عروض الفلاش',
        paymentMethodsTitle: 'طرق الدفع',
        paymentMethodsSubtitle: 'التطبيق يعرض «عند الوصول» دائمًا. أضف منصة دفع هنا لما تجهز، وهتظهر في خطوة الدفع.',
        kpiFlashSaleHint: 'إعلانات اخترتها لعروض الفلاش',
        categoryName: 'اسم التصنيف',
        categoryImage: 'صورة التصنيف',
        bannerImage: 'صورة البانر',
        bannerClickAction: 'عند الضغط على البانر',
        bannerPosition: 'موضع البانر',
        positionTop: 'أعلى الصفحة (Top)',
        positionCenter: 'منتصف الصفحة (Center)',
        positionBottom: 'أسفل الصفحة (Bottom)',
        linkedAd: 'الإعلان المرتبط',
        confirmDeleteCategory: 'هل أنت متأكد من رغبتك في حذف هذا التصنيف نهائياً؟',
        confirmDeleteSection: 'هل أنت متأكد من رغبتك في حذف هذا القسم؟ لازم يكون فاضي من التصنيفات.',
        confirmDeleteBanner: 'هل أنت متأكد من رغبتك في حذف هذا البانر نهائياً؟',
        regions: 'المناطق',
        regionsSubtitle: 'إدارة المناطق والمدن المعتمدة بالتطبيق لتصفية الشاليهات والإعلانات',
        addRegion: 'إضافة منطقة جديدة',
        regionName: 'اسم المنطقة',
        regionImage: 'صورة المنطقة',
        regionZone: 'نطاق المنطقة (Zone)',
        zonePoints: 'نقاط النطاق',
        confirmDeleteRegion: 'هل أنت متأكد من رغبتك في حذف هذه المنطقة نهائياً؟',
        unitTypes: 'أنواع الوحدات',
        advertisements: 'الإعلانات والشاليهات',
        advertisementsSubtitle: 'كل كارت يوضح إن كانت الوحدة كاملة أو فندق بغرف. افتح الإدارة ثم استخدم التبويبات للوصول لكل جزء.',
        addAdvertisement: 'إضافة إعلان جديد',
        adTitle: 'عنوان الإعلان',
        adType: 'نوع الوحدة',
        adPrice: 'السعر ($)',
        adLocation: 'الموقع',
        adRegion: 'المنطقة',
        adCategory: 'التصنيف',
        adDescription: 'الوصف',
        adImage: 'صورة الإعلان',
        latitude: 'خط العرض',
        longitude: 'خط الطول',
        coordinates: 'الإحداثيات',
        viewOnMap: 'عرض على الخريطة',
        confirmDeleteAdvertisement: 'هل أنت متأكد من رغبتك في حذف هذا الإعلان نهائياً؟',
        apiTestSuccess: 'الـ API يعمل بنجاح!',
        apiTestFail: 'فشل الاتصال بالـ API',
        testMainApi: 'فحص API الرئيسي (:3000)',
        testAdminApi: 'فحص API الإدارة',
        previous: 'السابق',
        next: 'التالي',
        page: 'صفحة',
        of: 'من',
        bookings: 'الحجوزات والطلبات',
        ownerHome: 'الداشبورد',
        ownerAds: 'إعلاناتي',
        ownerMyBookings: 'حجوزاتي',
        ownerAddAd: 'إضافة إعلان',
        ownerOverview: 'إدارة الإعلان',
        ownerListing: 'بيانات وتفاصيل الإعلان',
        ownerMap: 'موقع الإعلان على الخريطة',
        ownerGallery: 'معرض صور الإعلان',
        ownerSpaces: 'مساحات الوحدة والخدمات',
        ownerFacilities: 'مرافق الفندق والخدمات',
        ownerRooms: 'غرف الفندق',
        ownerBookings: 'الحجوزات والطلبات',
        ownerClosures: 'إغلاق المواعيد',
        ownerProfile: 'بيانات حسابي والأمان',
        reviewsTitle: 'التقييمات',
        chatTitle: 'المحادثات',
        chatAlertsTitle: 'رسايل مرفوضة',
        listingsMapTitle: 'خريطة الإعلانات',
        manageOwner: 'إدارة حساب المالك',
        createOwner: 'تعيين مالك للإعلان',
        noOwner: 'بدون مالك',
    },
    en: {
        appName: 'Kuba Admin Dashboard',
        appSubtitle: 'Comprehensive Application Management',
        overview: 'Overview',
        overviewSubtitle: 'A short snapshot of the app and its sections',
        navGroupGeneral: 'General',
        navGroupPeople: 'People',
        navGroupContent: 'Content',
        navGroupApp: 'App surface',
        navGroupSystem: 'System',
        sectionUsers: 'Users and bookings',
        sectionListings: 'Listings and places',
        sectionApp: 'App surface',
        bookings: 'Bookings and requests',
        listingRequestsTitle: 'Listing requests',
        listingRequestsSubtitle: 'Requests from the mobile app — approve activates the listing and promotes the user to host',
        listingRequestsSearchPlaceholder: 'Search by name, email, or listing title...',
        listingRequestsListing: 'Listing',
        listingRequestsDate: 'Requested',
        listingRequestsPendingOnly: 'Pending only',
        listingRequestsApproved: 'Approved',
        listingRequestsRejected: 'Rejected',
        listingRequestApprove: 'Approve',
        listingRequestReject: 'Reject',
        confirmApproveListingRequest: 'Approve this request and activate the listing and host account?',
        listingRequestRejectPrompt: 'Rejection reason (optional — sent by email):',
        kpiRegistered: 'Registered in the system',
        kpiActiveHint: 'Active enabled accounts',
        kpiBookingsHint: 'Recorded booking requests',
        kpiAdsHint: 'Chalets and units',
        kpiRegionsHint: 'Cities and regions',
        kpiTypesHint: 'Chalets, hotels, yachts',
        kpiCategoriesHint: 'Main listing categories',
        kpiBannersHint: 'Active home banners',
        kpiOnboardingHint: 'Welcome screens',
        users: 'Users Management',
        notificationsTitle: 'Notifications',
        notificationsSubtitle: 'Choose who receives the notification, write the message, and preview it before sending.',
        notificationAudience: 'Audience',
        notificationOne: 'One person',
        notificationGroup: 'Group',
        notificationCity: 'Whole city',
        notificationRegion: 'Region',
        notificationRecipients: 'Every user in the database',
        notificationTitleLabel: 'Notification title',
        notificationBodyLabel: 'Notification text',
        notificationImageLabel: 'Image (optional)',
        notificationImageUrlLabel: 'Or an image URL',
        notificationSend: 'Send notification',
        notificationHistory: 'Sent notifications',
        notificationStepAudience: 'Who should receive this?',
        notificationStepAudienceHint: 'Choose one person, a group, or everyone in a city or region.',
        notificationOneHint: 'One selected user from the list',
        notificationGroupHint: 'More than one person in the same message',
        notificationCityHint: 'Every user in the city',
        notificationRegionHint: 'Every user in the region',
        notificationSearchPlaceholder: 'Search by name, email, or phone',
        notificationSelectVisible: 'Select visible',
        notificationClearVisible: 'Clear visible',
        notificationCityLabel: 'City',
        notificationRegionLabel: 'Region',
        notificationStepMessage: 'Write the message',
        notificationStepMessageHint: 'The title and text appear on the phone. An image is optional.',
        notificationTitlePlaceholder: 'Example: A new offer in Sahl Hasheesh',
        notificationBodyPlaceholder: 'Write the message the user will receive',
        notificationImageDrop: 'Click to choose an image',
        notificationImageHint: 'JPG, PNG, or WEBP',
        notificationClearImage: 'Remove image',
        notificationSendHint: 'Review the preview and audience before sending.',
        notificationPreviewTitle: 'How it looks on the phone',
        notificationPreviewHint: 'This is an approximate preview of what the user will see.',
        notificationPreviewNow: 'Now',
        notificationPreviewEmptyTitle: 'Notification title',
        notificationPreviewEmptyBody: 'The notification text will appear here',
        notificationHistoryHint: 'The latest messages sent from the dashboard.',
        onboarding: 'Onboarding Screens',
        privacyPolicy: 'Privacy Policy',
        cancellationPolicy: 'Cancellation and refund policy',
        cancellationPolicySubtitle: 'One policy for the whole app. Change the numbers and switches. The app receives the generated text.',
        cancellationTitles: 'Policy title',
        cancellationRules: 'Deduction table by cancellation date',
        cancellationRulesHint: 'Each row means: if the guest cancels this many days before arrival, this percent is deducted.',
        addRule: 'Add row',
        cancellationTourismTerms: 'Tourism booking terms',
        cancellationTourismHint: 'These terms are added automatically to the text guests will see.',
        termNoShow: 'No-show deduction',
        termUnusedNights: 'Refund unused nights if the guest leaves early',
        termDateChange: 'Date changes allowed',
        termDateChangeDays: 'Last day to change the date before arrival',
        termWeather: 'Trip cancelled for weather or sea: full refund or reschedule',
        termFees: 'Cleaning and service fees refunded only in the free-cancel window',
        termHostCancel: 'If the host cancels: full refund to the guest',
        termLateArrival: 'Late arrival does not cancel the booking automatically',
        termRefundDays: 'Refund is processed within',
        termDaysUnit: 'days',
        cancellationNotes: 'Extra notes shown under the policy',
        cancellationNotesAr: 'Arabic',
        cancellationNotesEn: 'English',
        cancellationPreviewTitle: 'Text the app will receive',
        cancellationPreviewHint: 'This is what the guest will read. It updates as you edit.',
        cancellationDaysBefore: 'If cancelled before',
        cancellationDeductPercent: 'Deduct',
        cancellationDaysUnit: 'days',
        removeRule: 'Remove',
        privacyPolicySubtitle: 'Public URL required by Google Play and the App Store. The page is open without login.',
        privacyStoreLink: 'Store URL',
        privacyStoreHint: 'Paste this URL in Google Play Console and App Store Connect.',
        privacyContentAr: 'Content (Arabic)',
        privacyContentEn: 'Content (English)',
        copy: 'Copy',
        open: 'Open',
        privacyUpdatedAt: 'Last updated',
        categoriesBanners: 'Categories & Banners',
        systemStatus: 'System & API Console',
        logout: 'Logout',
        online: 'Online',
        totalUsers: 'Total Users',
        activeUsers: 'Active Users',
        verifiedAccounts: 'Verified Accounts',
        totalOnboarding: 'Onboarding Screens',
        quickActions: 'Quick Actions',
        addUser: 'Add New User',
        addOnboarding: 'Add Onboarding Screen',
        refresh: 'Refresh Data',
        recentUsers: 'Recent Registered Users',
        systemInfo: 'Server & Database Info',
        environment: 'Environment',
        serverTime: 'Server Time',
        databaseStatus: 'Database Status',
        connected: 'Connected (MongoDB)',
        searchUsersPlaceholder: 'Search by name, email or phone...',
        filterAll: 'All',
        filterActive: 'Active only',
        filterInactive: 'Inactive only',
        filterVerified: 'Verified',
        filterUnverified: 'Unverified',
        filterGoogle: 'Google',
        filterLocal: 'Local (Password)',
        roleAdmin: 'Admin',
        roleUser: 'User',
        user: 'User',
        contact: 'Contact',
        provider: 'Provider',
        status: 'Status',
        role: 'Role',
        actions: 'Actions',
        edit: 'Edit',
        delete: 'Delete',
        active: 'Active',
        inactive: 'Inactive',
        verified: 'Verified',
        unverified: 'Unverified',
        confirmDeleteUser: 'Are you sure you want to permanently delete this user?',
        confirmDeleteScreen: 'Are you sure you want to delete this onboarding screen?',
        save: 'Save',
        cancel: 'Cancel',
        close: 'Close',
        name: 'Name',
        email: 'Email',
        password: 'Password',
        phone: 'Phone',
        titleEn: 'Title (English)',
        titleAr: 'Title (Arabic)',
        descEn: 'Description (English)',
        descAr: 'Description (Arabic)',
        order: 'Order',
        image: 'Image',
        onboardingMedia: 'Screen image or video',
        onboardingMediaHint: 'Videos are compressed automatically after upload so they stay light on mobile. Maximum size is 80 MB.',
        onboardingSavingVideo: 'Uploading and compressing the video...',
        screenPreview: 'Screen Preview',
        loginTitle: 'Admin Dashboard Login',
        loginSubtitle: 'Enter administrator credentials to proceed',
        loginBtn: 'Sign In to Dashboard',
        quickFillAdmin: 'Quick Fill Demo Admin',
        forgotPassword: 'Forgot password?',
        forgotPasswordHint: 'Enter the login email or personal email, and we will send the verification code to the personal email.',
        sendResetOtp: 'Send verification code',
        backToLogin: 'Back to login',
        otpHint: 'Enter the 6-digit code sent to your email. The code expires in 10 minutes.',
        otpCode: 'Verification code',
        verifyOtp: 'Verify code',
        resendOtp: 'Resend code',
        changeEmail: 'Change email',
        resetPasswordHint: 'Choose a new password for the dashboard account.',
        newPassword: 'New password',
        confirmNewPassword: 'Confirm new password',
        saveNewPassword: 'Save password',
        categoriesInfo: 'Categories & Promotional Banners management linked to app advertisements.',
        addCategory: 'Add Category',
        addBanner: 'Add Banner',
        categoriesTitle: 'Sections & Categories',
        addSection: 'Add section',
        bannersTitle: 'Promotional Banners',
        flashsaleTitle: 'Flash Sale',
        flashsaleSubtitle: 'Pick existing listings to show in the home flash sale',
        paymentMethodsTitle: 'Payment methods',
        paymentMethodsSubtitle: 'The app always offers pay on arrival. Add a payment platform here when you are ready and it will show up at checkout.',
        kpiFlashSaleHint: 'Listings you marked as flash sale',
        categoryName: 'Category Name',
        categoryImage: 'Category Image',
        bannerImage: 'Banner Image',
        bannerClickAction: 'When the banner is tapped',
        bannerPosition: 'Banner Position',
        positionTop: 'Top',
        positionCenter: 'Center',
        positionBottom: 'Bottom',
        linkedAd: 'Linked Advertisement',
        confirmDeleteCategory: 'Are you sure you want to delete this category?',
        confirmDeleteSection: 'Delete this section? It must have no categories.',
        confirmDeleteBanner: 'Are you sure you want to delete this banner?',
        regions: 'Regions',
        regionsSubtitle: 'Manage regions and cities for filtering chalets, ads and banners',
        addRegion: 'Add Region',
        regionName: 'Region Name',
        regionImage: 'Region Image',
        regionZone: 'Region Zone',
        zonePoints: 'Zone Points',
        confirmDeleteRegion: 'Are you sure you want to delete this region permanently?',
        unitTypes: 'Unit Types',
        advertisements: 'Advertisements & Chalets',
        advertisementsSubtitle: 'Each card shows whether the listing is a whole unit or a hotel with rooms. Open manage, then use the tabs to reach every section.',
        addAdvertisement: 'Add Advertisement',
        adTitle: 'Advertisement Title',
        adType: 'Unit Type',
        adPrice: 'Price (USD)',
        adLocation: 'Location',
        adRegion: 'Region',
        adCategory: 'Category',
        adDescription: 'Description',
        adImage: 'Image',
        latitude: 'Latitude',
        longitude: 'Longitude',
        coordinates: 'Coordinates',
        viewOnMap: 'View on Map',
        confirmDeleteAdvertisement: 'Are you sure you want to delete this advertisement permanently?',
        apiTestSuccess: 'API is running successfully!',
        apiTestFail: 'Failed to connect to API',
        testMainApi: 'Test Main API (:3000)',
        testAdminApi: 'Test Admin API',
        previous: 'Previous',
        next: 'Next',
        page: 'Page',
        of: 'of',
        bookings: 'Bookings & Orders',
        ownerHome: 'Dashboard',
        ownerAds: 'My listings',
        ownerMyBookings: 'My bookings',
        ownerAddAd: 'Add listing',
        ownerOverview: 'Manage listing',
        ownerListing: 'Listing Details',
        ownerMap: 'Listing Map',
        ownerGallery: 'Photo Gallery',
        ownerSpaces: 'Spaces & Services',
        ownerFacilities: 'Hotel facilities and services',
        ownerRooms: 'Hotel rooms',
        ownerBookings: 'Bookings & Orders',
        ownerClosures: 'Close Availability',
        ownerProfile: 'My Profile & Security',
        reviewsTitle: 'Reviews',
        chatTitle: 'Messages',
        chatAlertsTitle: 'Blocked messages',
        listingsMapTitle: 'Listings map',
        manageOwner: 'Manage Owner',
        createOwner: 'Assign Owner',
        noOwner: 'No Owner',
    }
};

function dashboardMoneyUnit() {
    return state.lang === 'ar' ? 'دولار' : 'USD';
}

function formatDashboardMoney(amount) {
    const value = Number(amount);
    const safe = Number.isFinite(value) ? value : 0;
    return `${safe.toLocaleString()} ${dashboardMoneyUnit()}`;
}

const state = {
    token: localStorage.getItem('kuba_admin_token') || '',
    user: JSON.parse(localStorage.getItem('kuba_admin_user') || 'null'),
    lang: localStorage.getItem('kuba_admin_lang') || 'ar',
    currentTab: 'overview',
    stats: null,
    users: [],
    usersTotal: 0,
    usersPage: 1,
    usersTotalPages: 1,
    listingRequests: [],
    listingRequestsTotal: 0,
    listingRequestsPage: 1,
    listingRequestsTotalPages: 1,
    onboardingScreens: [],
    categories: [],
    sections: [],
    banners: [],
    flashsale: [],
    advertisements: [],
    ownerSelectUsers: [],
    countries: [],
    cities: [],
    regions: [],
    unitTypes: [],
    selectedUnitTypeId: null,
    unitTypeAttributes: [],
    editingUserId: null,
    editingScreenId: null,
    editingCategoryId: null,
    editingSectionId: null,
    editingBannerId: null,
    bannerPositionFilter: 'all',
    editingCountryId: null,
    editingCityId: null,
    editingRegionId: null,
    locationSubTab: 'countries',
    selectedCountryFilter: '',
    selectedCityFilter: '',
    editingAdvertisementId: null,
    adTypeFilter: '',
    adGalleryKeep: [],
    editingUnitTypeId: null,
    editingAttributeId: null,
    bookings: [],
    bookingsTotal: 0,
    ownerAds: [],
    activeOwnerAdId: null,
    ownerBookings: [],
    ownerClosureMonth: '',
    ownerCurrentBookingFilter: 'all',
    ownerReturnTab: 'owner-ads',
    ownerListingRequests: [],
    selectedAdForOwnerModal: null,
    ownerMapInstance: null,
    ownerMapMarker: null,
    activeHotelId: null,
    activeHotelTitle: '',
    hotelRooms: [],
    managingAdId: null,
    editingHotelRoomId: null,
};

const assetPromises = {};

function loadCssOnce(href) {
    if (assetPromises[href]) return assetPromises[href];
    assetPromises[href] = new Promise((resolve, reject) => {
        if (document.querySelector(`link[href="${href}"]`)) {
            resolve();
            return;
        }
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = reject;
        document.head.appendChild(link);
    });
    return assetPromises[href];
}

function loadScriptOnce(src) {
    if (assetPromises[src]) return assetPromises[src];
    assetPromises[src] = new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = reject;
        document.head.appendChild(script);
    });
    return assetPromises[src];
}

function ensureChart() {
    if (window.Chart) return Promise.resolve();
    return loadScriptOnce('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js');
}

function setMapLoading(containerId, loading) {
    const el = document.getElementById(containerId);
    if (!el) return;
    let overlay = el.querySelector('.kuba-map-loading');
    if (loading) {
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'kuba-map-loading';
            overlay.textContent = 'جاري تحميل الخريطة...';
            el.appendChild(overlay);
        }
        overlay.classList.remove('hidden');
        return;
    }
    overlay?.classList.add('hidden');
}

function ensureLeaflet() {
    if (window.L && window.google?.maps) return Promise.resolve();
    if (assetPromises.googleMaps) return assetPromises.googleMaps;

    assetPromises.googleMaps = (async () => {
        const baseUrl = typeof getApiBaseUrl === 'function' ? getApiBaseUrl() : '';
        const res = await fetch(`${baseUrl}/api/v1/maps/config`);
        const payload = await res.json().catch(() => ({}));
        const apiKey = payload?.data?.apiKey || payload?.apiKey || '';
        if (!apiKey) {
            throw new Error('Google Maps API key is missing');
        }
        const lang = state?.lang === 'en' ? 'en' : 'ar';
        await loadScriptOnce(`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&language=${lang}&region=EG&v=weekly`);
        await loadScriptOnce('js/kuba-google-map.js?v=20261223a');
        if (!window.google?.maps || !window.L) {
            throw new Error('Google Maps failed to load');
        }
    })().catch((err) => {
        delete assetPromises.googleMaps;
        throw err;
    });

    return assetPromises.googleMaps;
}

function preloadMaps() {
    ensureLeaflet().catch(() => {});
}

// ─── HELPERS & API ────────────────────────────────────────────────────────────

function t(key) {
    return I18N[state.lang]?.[key] || I18N.en[key] || key;
}

function fieldText(item, field = 'name') {
    if (!item || typeof item === 'string') return item || '';
    const en = item[field] || item[`${field}En`] || '';
    const ar = item[`${field}Ar`] || '';
    return state.lang === 'ar' ? (ar || en) : (en || ar);
}

function englishContent(value, { required = false } = {}) {
    const raw = String(value || '').trim();
    const plain = raw.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim();
    if (!plain) {
        if (!required) return '';
        showToast(state.lang === 'ar' ? 'اكتب النص بالإنجليزي' : 'Enter the text in English', 'error');
        return null;
    }
    if (/[\u0600-\u06FF]/.test(plain)) {
        showToast(state.lang === 'ar'
            ? 'بيانات الحقل الإنجليزي لازم تتكتب بالإنجليزي'
            : 'The English field must be written in English', 'error');
        return null;
    }
    return raw;
}

function englishList(value) {
    const items = String(value || '').split(',').map((item) => item.trim()).filter(Boolean);
    if (items.some((item) => /[\u0600-\u06FF]/.test(item))) {
        showToast(state.lang === 'ar' ? 'اكتب القيم الإنجليزية بالإنجليزي' : 'Write the English values in English', 'error');
        return null;
    }
    return items;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function getApiBaseUrl() {
    if (window.location.protocol === 'file:') {
        return 'http://localhost:4000';
    }
    const port = window.location.port;
    if ((window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && port !== '3000' && port !== '4000') {
        return 'http://localhost:4000';
    }
    return '';
}

function findRecord(list, id) {
    return (list || []).find((item) => String(item.id || item._id) === String(id)) || null;
}

async function apiFetchLang(endpoint, lang, options = {}) {
    return apiFetch(endpoint, {
        ...options,
        headers: {
            ...(options.headers || {}),
            lang,
            'Accept-Language': lang,
            'x-locale-exact': '1',
            currency: 'USD',
        },
    });
}

async function fetchLangPair(endpoint, pick) {
    const [enRes, arRes] = await Promise.all([
        apiFetchLang(endpoint, 'en'),
        apiFetchLang(endpoint, 'ar'),
    ]);
    return {
        en: (pick ? pick(enRes) : enRes) || {},
        ar: (pick ? pick(arRes) : arRes) || {},
    };
}

function mergeStayForForm(enStay = {}, arStay = {}) {
    const english = Array.isArray(enStay.addOns) ? enStay.addOns : [];
    const arabic = Array.isArray(arStay.addOns) ? arStay.addOns : [];
    const arabicById = new Map(arabic.map((item) => [String(item.id || item._id || ''), item]));
    return {
        ...enStay,
        taxLabel: enStay.taxLabel || '',
        taxLabelAr: arStay.taxLabel || '',
        addOns: english.map((item, index) => {
            const match = arabicById.get(String(item.id || item._id || '')) || arabic[index] || {};
            return {
                ...item,
                title: item.title || '',
                titleAr: match.title || '',
                description: item.description || '',
                descriptionAr: match.description || '',
            };
        }),
    };
}

async function apiFetch(endpoint, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (state.token && !headers.Authorization && !headers.authorization) {
        headers.Authorization = `Bearer ${state.token}`;
    }

    if (!headers.lang && !headers.Lang) headers.lang = state.lang;
    if (!headers['Accept-Language']) headers['Accept-Language'] = headers.lang || state.lang;
    if (!headers.currency) headers.currency = 'USD';

    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    const baseUrl = getApiBaseUrl();
    const url = endpoint.startsWith('http') ? endpoint : `${baseUrl}${endpoint}`;

    try {
        let res;
        try {
            res = await fetch(url, { ...options, headers });
        } catch (fetchErr) {
            if (baseUrl && baseUrl.includes(':4000') && !options._fallbackAttempted) {
                const altUrl = url.replace(':4000', ':3000');
                res = await fetch(altUrl, { ...options, headers, _fallbackAttempted: true });
            } else {
                throw fetchErr;
            }
        }
        
        if (res.status === 401 && !endpoint.includes('/login')) {
            logout();
            showToast('Session expired. Please log in again.', 'warning');
            throw new Error('Unauthorized');
        }

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            const errorMsg = data.message || `Request failed (${res.status})`;
            throw new Error(errorMsg);
        }

        return data;
    } catch (err) {
        if (!options.silent) {
            showToast(err.message, 'error');
        }
        throw err;
    }
}

// ─── AUTHENTICATION ───────────────────────────────────────────────────────────

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    let res = null;
    let primaryError = null;

    try {
        res = await apiFetch('/api/v1/admin/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
            silent: true,
        });
    } catch (err) {
        primaryError = err;
        // Fallback to client login route if admin route not yet reloaded in node process
        try {
            res = await apiFetch('/api/v1/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
                silent: true,
            });
        } catch (fallbackErr) {
            if (primaryError.message?.includes('غير موجود') || primaryError.message?.includes('not found') || primaryError.message?.includes('404')) {
                showToast(state.lang === 'ar' ? 'تنبيه: يجب إعادة تشغيل السيرفر (Ctrl+C ثم npm start) لتفعيل مسارات الأدمن الجديدة.' : 'Notice: Please restart your server (Ctrl+C then npm start) to load new admin routes.', 'warning');
            } else {
                showToast(primaryError.message || fallbackErr.message, 'error');
            }
            return;
        }
    }

    if (res && res.token) {
        state.token = res.token;
        state.user = res.data?.user || { name: 'Admin', email };
        localStorage.setItem('kuba_admin_token', state.token);
        localStorage.setItem('kuba_admin_user', JSON.stringify(state.user));

        showToast(state.lang === 'ar' ? 'تم تسجيل الدخول بنجاح!' : 'Logged in successfully!', 'success');
        checkAuth();
    }
}

function fillDemoAdmin() {
    document.getElementById('login-email').value = 'admin@kuba-app.com';
    document.getElementById('login-password').value = 'Admin@123456';
}

const forgotPasswordState = {
    email: '',
    resetToken: '',
};

function showForgotPasswordStep(step) {
    const loginForm = document.getElementById('login-form');
    const emailForm = document.getElementById('forgot-email-form');
    const otpForm = document.getElementById('forgot-otp-form');
    const resetForm = document.getElementById('forgot-reset-form');
    const demoFill = document.getElementById('login-demo-fill');
    const title = document.querySelector('#auth-screen [data-i18n="loginTitle"]');
    const subtitle = document.querySelector('#auth-screen [data-i18n="loginSubtitle"]');

    loginForm?.classList.toggle('hidden', step !== 'login');
    emailForm?.classList.toggle('hidden', step !== 'email');
    otpForm?.classList.toggle('hidden', step !== 'otp');
    resetForm?.classList.toggle('hidden', step !== 'reset');
    demoFill?.classList.toggle('hidden', step !== 'login');

    if (step === 'email') {
        const loginEmail = document.getElementById('login-email')?.value.trim();
        const forgotEmail = document.getElementById('forgot-email');
        if (forgotEmail && loginEmail && !forgotEmail.value) forgotEmail.value = loginEmail;
        if (title) title.textContent = state.lang === 'ar' ? 'نسيت كلمة المرور' : 'Forgot password';
        if (subtitle) subtitle.textContent = state.lang === 'ar' ? 'هنبعتلك رمز تحقق على الإيميل الشخصي' : 'We will send a verification code to the personal email';
    } else if (step === 'otp') {
        if (title) title.textContent = state.lang === 'ar' ? 'أدخل رمز التحقق' : 'Enter verification code';
        if (subtitle) subtitle.textContent = state.lang === 'ar' ? 'لو الحساب موجود، الرمز اتبعت على الإيميل الشخصي' : 'If the account exists, the code was sent to the personal email';
        document.getElementById('forgot-otp')?.focus();
    } else if (step === 'reset') {
        if (title) title.textContent = state.lang === 'ar' ? 'تعيين كلمة مرور جديدة' : 'Set a new password';
        if (subtitle) subtitle.textContent = state.lang === 'ar' ? 'اكتب كلمة المرور الجديدة ثم احفظها' : 'Enter and save your new password';
    } else {
        if (title) {
            title.setAttribute('data-i18n', 'loginTitle');
            title.textContent = t('loginTitle');
        }
        if (subtitle) {
            subtitle.setAttribute('data-i18n', 'loginSubtitle');
            subtitle.textContent = t('loginSubtitle');
        }
        forgotPasswordState.resetToken = '';
    }
}

async function handleForgotPasswordRequest(e) {
    if (e) e.preventDefault();
    const email = (document.getElementById('forgot-email')?.value || forgotPasswordState.email || '').trim();
    if (!email) {
        showToast(state.lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required', 'error');
        return;
    }

    try {
        const res = await apiFetch('/api/v1/admin/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
        forgotPasswordState.email = email;
        showToast(res.message || (state.lang === 'ar' ? 'تم إرسال رمز التحقق' : 'Verification code sent'), 'success');
        showForgotPasswordStep('otp');
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function handleVerifyResetOtp(e) {
    if (e) e.preventDefault();
    const otp = document.getElementById('forgot-otp')?.value.trim();
    if (!forgotPasswordState.email || !otp) {
        showToast(state.lang === 'ar' ? 'أدخل رمز التحقق' : 'Enter the verification code', 'error');
        return;
    }

    try {
        const res = await apiFetch('/api/v1/admin/auth/verify-reset-otp', {
            method: 'POST',
            body: JSON.stringify({ email: forgotPasswordState.email, otp }),
        });
        forgotPasswordState.resetToken = res.resetToken || '';
        if (!forgotPasswordState.resetToken) {
            showToast(state.lang === 'ar' ? 'تعذر التحقق من الرمز' : 'Could not verify the code', 'error');
            return;
        }
        showToast(res.message || (state.lang === 'ar' ? 'تم التحقق من الرمز' : 'Code verified'), 'success');
        showForgotPasswordStep('reset');
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function handleResetPassword(e) {
    if (e) e.preventDefault();
    const password = document.getElementById('forgot-new-password')?.value || '';
    const confirmPassword = document.getElementById('forgot-confirm-password')?.value || '';

    if (password.length < 8) {
        showToast(state.lang === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters', 'error');
        return;
    }
    if (password !== confirmPassword) {
        showToast(state.lang === 'ar' ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match', 'error');
        return;
    }
    if (!forgotPasswordState.resetToken) {
        showForgotPasswordStep('email');
        return;
    }

    try {
        const res = await apiFetch(`/api/v1/admin/auth/reset-password/${encodeURIComponent(forgotPasswordState.resetToken)}`, {
            method: 'PATCH',
            body: JSON.stringify({ password, confirmPassword }),
        });

        if (res?.token) {
            state.token = res.token;
            state.user = res.data?.user || { email: forgotPasswordState.email };
            localStorage.setItem('kuba_admin_token', state.token);
            localStorage.setItem('kuba_admin_user', JSON.stringify(state.user));
            showToast(state.lang === 'ar' ? 'تم تعيين كلمة المرور الجديدة بنجاح' : 'Password reset successfully', 'success');
            showForgotPasswordStep('login');
            checkAuth();
            return;
        }

        showToast(state.lang === 'ar' ? 'تم تعيين كلمة المرور. سجّل الدخول الآن.' : 'Password reset. Please sign in.', 'success');
        showForgotPasswordStep('login');
    } catch (err) {
        // apiFetch shows error toast
    }
}

function logout() {
    state.token = '';
    state.user = null;
    localStorage.removeItem('kuba_admin_token');
    localStorage.removeItem('kuba_admin_user');
    checkAuth();
}

function isOwnerUser() {
    return state.user && (state.user.role === 'owner' || state.user.role === 'advertiser');
}

function checkAuth() {
    const authScreen = document.getElementById('auth-screen');
    const appScreen = document.getElementById('app-screen');

    if (!state.token) {
        authScreen.classList.remove('hidden');
        appScreen.classList.add('hidden');
    } else {
        authScreen.classList.add('hidden');
        appScreen.classList.remove('hidden');
        setupRoleUI();
        preloadMaps();
        loadCurrentTab();
    }
}

function setupRoleUI() {
    const adminNav = document.getElementById('sidebar-admin-nav');
    const ownerNav = document.getElementById('sidebar-owner-nav');
    const roleBadge = document.getElementById('header-role-badge');
    const portalLabel = document.getElementById('header-portal-label');
    const avatarIcon = document.getElementById('header-user-avatar-icon');
    updateAdminProfileUI();

    if (isOwnerUser()) {
        if (adminNav) adminNav.classList.add('hidden');
        if (ownerNav) ownerNav.classList.remove('hidden');
        if (roleBadge) {
            roleBadge.textContent = 'صاحب إعلان';
            roleBadge.className = 'badge bg-amber-500 text-white text-[9px] ms-1 py-0 px-1.5';
        }
        if (portalLabel) portalLabel.textContent = 'بوابة صاحب الإعلان';
        if (avatarIcon) avatarIcon.innerHTML = '<i class="fas fa-crown text-[10px] text-amber-300"></i>';

        // If currently on an admin tab, switch to the unified owner dashboard
        if (!state.currentTab || !state.currentTab.startsWith('owner-')) {
            state.currentTab = 'owner-home';
        }
        // Initialize Owner Portal Data
        initOwnerPortal();
    } else {
        if (adminNav) adminNav.classList.remove('hidden');
        if (ownerNav) ownerNav.classList.add('hidden');
        if (roleBadge) {
            roleBadge.textContent = 'مدير عام';
            roleBadge.className = 'badge badge-brand text-[9px] ms-1 py-0 px-1.5';
        }
        if (portalLabel) portalLabel.textContent = 'لوحة تحكم كوبا الإدارية';
        if (avatarIcon) avatarIcon.innerHTML = '<i class="fas fa-user-shield text-[10px]"></i>';

        if (state.currentTab && state.currentTab.startsWith('owner-') && state.currentTab !== 'owner-profile') {
            state.currentTab = 'overview';
        }
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.tab === navTabFor(state.currentTab));
    });
    document.querySelectorAll('.tab-view').forEach(view => {
        view.classList.toggle('hidden', view.id !== `view-${state.currentTab}`);
    });
    updatePageTitle();
    syncListingWorkspace();
}

function updateAdminProfileUI() {
    const nameEl = document.getElementById('header-admin-name');
    const emailEl = document.getElementById('header-admin-email');
    if (nameEl) nameEl.textContent = state.user?.name || (isOwnerUser() ? 'صاحب الإعلان' : 'Administrator');
    if (emailEl) emailEl.textContent = state.user?.email || '';
}

// ─── NAVIGATION & TABS ────────────────────────────────────────────────────────

const PAGE_TITLES = {
    overview: 'overview',
    users: 'users',
    'listing-requests': 'listingRequestsTitle',
    notifications: 'notificationsTitle',
    bookings: 'bookings',
    reviews: 'reviewsTitle',
    conversations: 'chatTitle',
    'chat-alerts': 'chatAlertsTitle',
    'listings-map': 'listingsMapTitle',
    regions: 'regions',
    advertisements: 'advertisements',
    'unit-types': 'unitTypes',
    onboarding: 'onboarding',
    privacy: 'privacyPolicy',
    'cancellation-policy': 'cancellationPolicy',
    'payment-methods': 'paymentMethodsTitle',
    categories: 'categoriesTitle',
    banners: 'bannersTitle',
    flashsale: 'flashsaleTitle',
    system: 'systemStatus',
    'owner-home': 'ownerHome',
    'owner-ads': 'ownerAds',
    'owner-my-bookings': 'ownerMyBookings',
    'owner-add-ad': 'ownerAddAd',
    'owner-overview': 'ownerOverview',
    'owner-listing': 'ownerListing',
    'owner-map': 'ownerMap',
    'owner-gallery': 'ownerGallery',
    'owner-spaces': 'ownerSpaces',
    'owner-rooms': 'ownerRooms',
    'owner-bookings': 'ownerBookings',
    'owner-closures': 'ownerClosures',
    'owner-profile': 'ownerProfile',
};

function updatePageTitle() {
    const el = document.getElementById('page-title');
    if (!el) return;
    let key = PAGE_TITLES[state.currentTab] || 'overview';
    if (state.currentTab === 'owner-spaces' && listingUsesRooms(getActiveOwnerAd())) {
        key = 'ownerFacilities';
    }
    el.setAttribute('data-i18n', key);
    el.textContent = t(key);
}

const LISTING_WORKSPACE_TABS = ['owner-overview', 'owner-listing', 'owner-map', 'owner-gallery', 'owner-spaces', 'owner-rooms', 'owner-bookings', 'owner-closures'];
const OWNER_MAIN_TABS = ['owner-home', 'owner-ads', 'owner-my-bookings', 'owner-add-ad', 'owner-profile', 'reviews', 'conversations', 'chat-alerts', 'listings-map'];

function navTabFor(tab) {
    if (LISTING_WORKSPACE_TABS.includes(tab)) {
        return isOwnerUser() ? 'owner-ads' : 'advertisements';
    }
    return tab;
}

function switchTab(tab) {
    if (isOwnerUser()) {
        if (OWNER_MAIN_TABS.includes(tab)) {
            state.activeOwnerAdId = null;
            state.managingAdId = null;
        } else if (LISTING_WORKSPACE_TABS.includes(tab) && !state.activeOwnerAdId) {
            tab = 'owner-home';
        }
    } else if (LISTING_WORKSPACE_TABS.includes(tab) && !state.managingAdId) {
        tab = 'advertisements';
    }
    state.currentTab = tab;
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.tab === navTabFor(tab));
    });

    document.querySelectorAll('.tab-view').forEach(view => {
        view.classList.toggle('hidden', view.id !== `view-${tab}`);
    });
    updatePageTitle();
    syncListingWorkspace();
    document.getElementById('sidebar')?.classList.remove('open');
    loadCurrentTab();
}

function loadCurrentTab() {
    if (state.currentTab === 'overview') {
        loadStats();
    } else if (state.currentTab === 'users') {
        loadUsers();
    } else if (state.currentTab === 'listing-requests') {
        loadListingRequests();
    } else if (state.currentTab === 'notifications') {
        loadNotifications();
    } else if (state.currentTab === 'bookings') {
        loadBookingsTab();
    } else if (state.currentTab === 'reviews') {
        if (typeof loadReviewsTab === 'function') loadReviewsTab();
    } else if (state.currentTab === 'conversations') {
        if (typeof loadConversationsTab === 'function') loadConversationsTab();
    } else if (state.currentTab === 'chat-alerts') {
        if (typeof loadChatAlertsTab === 'function') loadChatAlertsTab();
    } else if (state.currentTab === 'listings-map') {
        if (typeof loadListingsMapTab === 'function') loadListingsMapTab();
    } else if (state.currentTab === 'regions') {
        loadCitiesAndRegions();
    } else if (state.currentTab === 'unit-types') {
        loadUnitTypes();
    } else if (state.currentTab === 'advertisements') {
        loadAdvertisementsTab();
    } else if (state.currentTab === 'onboarding') {
        loadOnboarding();
    } else if (state.currentTab === 'privacy') {
        loadPrivacyPolicy();
    } else if (state.currentTab === 'cancellation-policy') {
        loadCancellationPolicy();
    } else if (state.currentTab === 'payment-methods') {
        loadPaymentMethods();
    } else if (state.currentTab === 'categories') {
        if (!state.cities?.length) loadCitiesAndRegions();
        loadCategories();
    } else if (state.currentTab === 'banners') {
        loadBannersTab();
    } else if (state.currentTab === 'flashsale') {
        loadFlashSaleTab();
    } else if (state.currentTab === 'owner-home') {
        loadOwnerHomeTab();
    } else if (state.currentTab === 'owner-ads') {
        loadOwnerAdsTab();
    } else if (state.currentTab === 'owner-add-ad') {
        loadOwnerAddAdTab();
    } else if (state.currentTab === 'owner-my-bookings') {
        loadOwnerMyBookingsTab();
    } else if (state.currentTab === 'owner-overview') {
        loadOwnerOverviewTab();
    } else if (state.currentTab === 'owner-listing') {
        loadOwnerListingTab();
    } else if (state.currentTab === 'owner-map') {
        loadOwnerMapTab();
    } else if (state.currentTab === 'owner-gallery') {
        loadOwnerGalleryTab();
    } else if (state.currentTab === 'owner-spaces') {
        if (typeof loadListingSpacesTab === 'function') loadListingSpacesTab();
    } else if (state.currentTab === 'owner-rooms') {
        loadListingRoomsTab();
    } else if (state.currentTab === 'owner-bookings') {
        loadOwnerBookingsTab();
    } else if (state.currentTab === 'owner-closures') {
        loadOwnerClosuresTab();
    } else if (state.currentTab === 'owner-profile') {
        loadOwnerProfileTab();
    }
}

async function ensureListingMeta() {
    const jobs = [];
    if (!state.categories?.length || !state.sections?.length) jobs.push(loadCategories());
    if (!state.cities?.length) jobs.push(loadCitiesAndRegions());
    if (!state.unitTypes?.length) jobs.push(loadUnitTypes());
    if (jobs.length) await Promise.allSettled(jobs);
}

function ownerAdIsHotelSafe(ad) {
    if (!ad) return false;
    return Boolean(ad.isHotel || ad.type === 'hotel' || ad.unitType?.slug === 'hotel' || ad.unitType?.slug === 'hotel_room');
}

function listingUsesRooms(ad) {
    return Boolean(ad && (ad.hasRooms || ownerAdIsHotelSafe(ad)));
}

function listingKindLabel(ad) {
    const rooms = listingUsesRooms(ad);
    if (ad?.booking?.mode === 'ticket' || ad?.pricing?.pricingUnit === 'per_ticket') {
        return state.lang === 'en' ? 'Tickets' : 'تذاكر';
    }
    if (state.lang === 'en') return rooms ? 'Hotel with rooms' : 'Whole unit';
    return rooms ? 'فندق بغرف' : 'وحدة كاملة';
}

function syncListingWorkspace() {
    const bar = document.getElementById('listing-workspace');
    if (!bar) return;

    const show = LISTING_WORKSPACE_TABS.includes(state.currentTab)
        && Boolean(state.activeOwnerAdId)
        && (isOwnerUser() || Boolean(state.managingAdId));
    bar.classList.toggle('hidden', !show);
    if (!show) return;

    const ad = getActiveOwnerAd();
    const titleEl = document.getElementById('listing-workspace-title');
    const metaEl = document.getElementById('listing-workspace-meta');
    const kindEl = document.getElementById('listing-workspace-kind');
    const backBtn = document.getElementById('listing-workspace-back');
    const roomsTab = document.getElementById('listing-tab-rooms');
    const spacesTab = document.getElementById('listing-tab-spaces');
    const spacesLabel = document.getElementById('listing-tab-spaces-label');
    const ownerTab = document.getElementById('listing-tab-owner');
    const usesRooms = listingUsesRooms(ad);

    if (titleEl) titleEl.textContent = ad?.title || (state.lang === 'ar' ? 'إدارة الإعلان' : 'Manage listing');
    if (kindEl) {
        kindEl.textContent = listingKindLabel(ad);
        kindEl.classList.toggle('is-rooms', usesRooms);
        kindEl.classList.toggle('is-unit', !usesRooms);
    }
    if (metaEl) {
        const typeName = ad?.unitType ? fieldText(ad.unitType) : (ad?.type || '');
        const location = ad?.location || ad?.city?.name || '';
        const price = ad?.pricing?.finalPrice || ad?.price;
        const priceText = price ? dashboardMoney(price) : '';
        metaEl.textContent = [typeName, location, priceText].filter(Boolean).join(' · ');
    }
    if (spacesLabel) {
        spacesLabel.textContent = usesRooms
            ? (state.lang === 'en' ? 'Facilities' : 'المرافق')
            : (state.lang === 'en' ? 'Spaces' : 'المساحات');
    }
    if (spacesTab) spacesTab.classList.remove('hidden');
    const cover = document.getElementById('listing-workspace-image');
    if (cover) {
        const img = ad?.image;
        cover.src = img?.startsWith('http') ? img : (img ? `/uploads/${img}` : 'images/kuba-logo.jpeg');
    }
    updateOwnerAdStatusUI(ad ? ad.active !== false : true);
    if (backBtn) backBtn.classList.remove('hidden');
    if (roomsTab) roomsTab.classList.toggle('hidden', !usesRooms);
    if (ownerTab) ownerTab.classList.toggle('hidden', isOwnerUser());
    document.getElementById('listing-shortcut-rooms')?.classList.toggle('hidden', !usesRooms);
    const spacesShortcutTitle = document.getElementById('listing-shortcut-spaces-title');
    const spacesShortcutNote = document.getElementById('listing-shortcut-spaces-note');
    if (spacesShortcutTitle) spacesShortcutTitle.textContent = usesRooms ? (state.lang === 'en' ? 'Facilities' : 'المرافق') : (state.lang === 'en' ? 'Spaces' : 'المساحات');
    if (spacesShortcutNote) {
        spacesShortcutNote.textContent = usesRooms
            ? (state.lang === 'en' ? 'Hotel facilities, Wi-Fi, and photos' : 'مرافق الفندق والواي فاي والصور')
            : (state.lang === 'en' ? 'Bedroom, bathroom, kitchen photos and services' : 'صور الغرف والحمام والمطبخ والخدمات');
    }
    const spacesBtn = document.getElementById('owner-manage-spaces-btn');
    if (spacesBtn) {
        spacesBtn.classList.remove('hidden');
        const spacesBtnLabel = spacesBtn.querySelector('span');
        if (spacesBtnLabel) spacesBtnLabel.textContent = usesRooms
            ? (state.lang === 'en' ? 'Facilities tab' : 'تاب المرافق')
            : (state.lang === 'en' ? 'Spaces tab' : 'تاب المساحات');
    }

    document.querySelectorAll('.listing-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.listingTab === state.currentTab);
    });
}

async function openAdWorkspace(adId, tab = 'owner-overview') {
    if (!adId) return;
    await ensureListingMeta();

    let ad = (state.ownerAds || []).find((item) => String(item.id || item._id) === String(adId))
        || (state.advertisements || []).find((item) => String(item.id || item._id) === String(adId));
    if (!ad) {
        try {
            const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`);
            ad = res.data?.advertisement;
        } catch (err) {
            showToast(err.message || (state.lang === 'ar' ? 'تعذّر فتح الإعلان' : 'Could not open listing'), 'error');
            return;
        }
    }
    if (!ad) {
        showToast(state.lang === 'ar' ? 'الإعلان غير موجود' : 'Listing not found', 'warning');
        return;
    }

    if (OWNER_MAIN_TABS.includes(state.currentTab)) state.ownerReturnTab = state.currentTab;
    state.managingAdId = adId;
    state.activeOwnerAdId = adId;
    const existing = (state.ownerAds || []).some((item) => String(item.id || item._id) === String(adId));
    state.ownerAds = existing ? state.ownerAds.map((item) => (String(item.id || item._id) === String(adId) ? { ...item, ...ad } : item)) : [ad, ...(state.ownerAds || [])];
    if (!(state.advertisements || []).some((item) => String(item.id || item._id) === String(adId))) {
        state.advertisements = [ad, ...(state.advertisements || [])];
    }
    switchTab(tab);
}

function closeAdWorkspace() {
    state.managingAdId = null;
    state.activeOwnerAdId = null;
    switchTab(isOwnerUser() ? (state.ownerReturnTab || 'owner-ads') : 'advertisements');
}

function openListingRoomsTab() {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    if (!listingUsesRooms(ad)) {
        switchTab('owner-spaces');
        return;
    }
    switchTab('owner-rooms');
}

function loadListingRoomsTab() {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    if (!listingUsesRooms(ad)) {
        switchTab('owner-spaces');
        return;
    }
    state.activeHotelId = ad.id || ad._id;
    state.activeHotelTitle = ad.title || '';
    const titleEl = document.getElementById('hotel-rooms-modal-hotel-title');
    if (titleEl) titleEl.textContent = (ad.title || '') + (state.lang === 'en' ? ' — each room has photos, bathroom, and Wi-Fi.' : ' — كل غرفة لها صورها وحمامها وخدماتها.');
    switchHotelRoomsSubTab('list');
    loadHotelRooms(state.activeHotelId);
    if (typeof renderHotelRoomAmenityChips === 'function') renderHotelRoomAmenityChips();
}

function openListingOwnerTab() {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    openAdOwnerModal(ad.id || ad._id);
}

async function loadPrivacyPolicy() {
    const pair = await fetchLangPair('/api/v1/admin/privacy-policy', (res) => res.data?.policy);
    const policy = pair.en.url ? pair.en : (pair.ar || {});
    const url = policy.url || 'https://kuba-app.com/privacy-policy';
    const urlInput = document.getElementById('privacy-url');
    const openLink = document.getElementById('privacy-open');
    if (urlInput) urlInput.value = url;
    if (openLink) openLink.href = url;
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value || '';
    };
    setValue('privacy-email', policy.contactEmail);
    setValue('privacy-title-ar', pair.ar.title);
    setValue('privacy-title-en', pair.en.title);
    setValue('privacy-content-ar', pair.ar.content);
    setValue('privacy-content-en', pair.en.content);
    const updatedEl = document.getElementById('privacy-updated');
    if (updatedEl) {
        updatedEl.textContent = policy.updatedAt
            ? `${t('privacyUpdatedAt')}: ${new Date(policy.updatedAt).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-GB')}`
            : '';
    }
}

async function savePrivacyPolicy(e) {
    e.preventDefault();
    const data = await apiFetch('/api/v1/admin/privacy-policy', {
        method: 'PUT',
        body: JSON.stringify({
            titleAr: document.getElementById('privacy-title-ar').value,
            titleEn: document.getElementById('privacy-title-en').value || document.getElementById('privacy-title-ar').value,
            contentAr: document.getElementById('privacy-content-ar').value,
            contentEn: document.getElementById('privacy-content-en').value || document.getElementById('privacy-content-ar').value,
            contactEmail: document.getElementById('privacy-email').value,
        }),
    });
    const policy = data.data?.policy;
    if (policy?.url) {
        document.getElementById('privacy-url').value = policy.url;
        document.getElementById('privacy-open').href = policy.url;
    }
    showToast(data.message || (state.lang === 'ar' ? 'تم حفظ سياسة الخصوصية' : 'Privacy policy saved'), 'success');
    loadPrivacyPolicy();
}

async function copyPrivacyLink() {
    const url = document.getElementById('privacy-url')?.value || 'https://kuba-app.com/privacy-policy';
    try {
        await navigator.clipboard.writeText(url);
        showToast(state.lang === 'ar' ? 'تم نسخ رابط السياسة' : 'Policy link copied', 'success');
    } catch (_) {
        showToast(url, 'warning');
    }
}

function cancellationRuleRowHtml(rule = {}) {
    return `
        <div class="cancellation-rule-row">
            <div class="policy-rule-unit">
                <input type="number" min="0" step="1" class="form-input text-sm cancellation-days" value="${rule.daysBefore ?? ''}" oninput="previewCancellationPolicy()">
                <em>${t('cancellationDaysUnit')}</em>
            </div>
            <div class="policy-rule-unit">
                <input type="number" min="0" max="100" step="any" class="form-input text-sm cancellation-percent" value="${rule.deductPercent ?? ''}" oninput="previewCancellationPolicy()">
                <em>%</em>
            </div>
            <button type="button" onclick="this.closest('.cancellation-rule-row').remove(); previewCancellationPolicy();" class="btn-secondary text-[11px] py-1 px-2">${t('removeRule')}</button>
        </div>`;
}

function defaultCancellationTerms() {
    return {
        noShowDeductPercent: 100,
        unusedNightsRefund: false,
        dateChangeAllowed: true,
        dateChangeDaysBefore: 3,
        weatherFullRefund: true,
        refundWithinDays: 14,
        feesRefundableInFreeWindow: true,
        hostCancelFullRefund: true,
        lateArrivalKeepsBooking: true,
    };
}

function readCancellationTerms() {
    const fallback = defaultCancellationTerms();
    const numberOr = (id, fallbackValue) => {
        const value = Number(document.getElementById(id)?.value);
        return Number.isFinite(value) ? value : fallbackValue;
    };
    const checked = (id, fallbackValue) => {
        const el = document.getElementById(id);
        return el ? el.checked : fallbackValue;
    };
    return {
        noShowDeductPercent: numberOr('term-noshow-percent', fallback.noShowDeductPercent),
        unusedNightsRefund: checked('term-unused-nights', fallback.unusedNightsRefund),
        dateChangeAllowed: checked('term-date-change', fallback.dateChangeAllowed),
        dateChangeDaysBefore: numberOr('term-date-change-days', fallback.dateChangeDaysBefore),
        weatherFullRefund: checked('term-weather', fallback.weatherFullRefund),
        refundWithinDays: numberOr('term-refund-days', fallback.refundWithinDays),
        feesRefundableInFreeWindow: checked('term-fees', fallback.feesRefundableInFreeWindow),
        hostCancelFullRefund: checked('term-host-cancel', fallback.hostCancelFullRefund),
        lateArrivalKeepsBooking: checked('term-late-arrival', fallback.lateArrivalKeepsBooking),
    };
}

function fillCancellationTerms(terms = {}) {
    const merged = { ...defaultCancellationTerms(), ...terms };
    const setNumber = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value;
    };
    const setCheck = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.checked = Boolean(value);
    };
    setNumber('term-noshow-percent', merged.noShowDeductPercent);
    setCheck('term-unused-nights', merged.unusedNightsRefund);
    setCheck('term-date-change', merged.dateChangeAllowed);
    setNumber('term-date-change-days', merged.dateChangeDaysBefore);
    setCheck('term-weather', merged.weatherFullRefund);
    setCheck('term-fees', merged.feesRefundableInFreeWindow);
    setCheck('term-host-cancel', merged.hostCancelFullRefund);
    setCheck('term-late-arrival', merged.lateArrivalKeepsBooking);
    setNumber('term-refund-days', merged.refundWithinDays);
    const dateDays = document.getElementById('term-date-change-days');
    if (dateDays) dateDays.disabled = !merged.dateChangeAllowed;
}

function showCancellationPreview(lang) {
    const ar = document.getElementById('cancellation-preview-ar');
    const en = document.getElementById('cancellation-preview-en');
    document.querySelectorAll('.policy-preview-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-preview-lang') === lang);
    });
    if (ar) ar.classList.toggle('hidden', lang !== 'ar');
    if (en) en.classList.toggle('hidden', lang !== 'en');
}

function cancellationTermsLines(terms, lang) {
    const daysWord = (days) => {
        if (lang === 'ar') {
            if (days === 1) return 'يوم';
            if (days === 2) return 'يومين';
            return 'أيام';
        }
        return days === 1 ? 'day' : 'days';
    };
    if (lang === 'ar') {
        return [
            `عدم الحضور من غير إلغاء مسبق: خصم ${terms.noShowDeductPercent}% من قيمة الحجز.`,
            terms.unusedNightsRefund
                ? 'المغادرة قبل موعد الخروج: تُراجع الليالي غير المستخدمة للاسترجاع حسب قواعد الإلغاء.'
                : 'المغادرة قبل موعد الخروج: الليالي غير المستخدمة لا تُسترجع.',
            terms.dateChangeAllowed
                ? `تعديل تاريخ الحجز مسموح حتى ${terms.dateChangeDaysBefore} ${daysWord(terms.dateChangeDaysBefore)} قبل الوصول، حسب التوفر وفرق السعر إن وجد.`
                : 'تعديل تاريخ الحجز غير متاح. أي تغيير يتم بإلغاء الحجز الحالي وإنشاء حجز جديد.',
            terms.weatherFullRefund
                ? 'إذا أُلغيت الرحلة أو اليخت أو الجولف كار بسبب الطقس أو حالة البحر غير الآمنة: استرجاع كامل أو إعادة جدولة حسب اختيار العميل.'
                : 'إذا أُلغيت الرحلة بسبب الطقس: يُطبَّق جدول الإلغاء حسب تاريخ الإلغاء.',
            terms.feesRefundableInFreeWindow
                ? 'رسوم النظافة والخدمة تُسترجع فقط إذا تم الإلغاء خلال فترة الاسترجاع الكامل.'
                : 'رسوم النظافة والخدمة غير قابلة للاسترجاع بعد تأكيد الحجز.',
            terms.hostCancelFullRefund
                ? 'إذا ألغى مقدم الخدمة الحجز: يسترد العميل كامل المبلغ المدفوع.'
                : 'إذا ألغى مقدم الخدمة الحجز: يتم التنسيق مع العميل على الاسترجاع أو بديل مناسب.',
            terms.lateArrivalKeepsBooking
                ? 'التأخير في الوصول لا يلغي الحجز تلقائياً، ويظل الحجز قائماً حتى نهاية المدة المحجوزة.'
                : 'التأخير الكبير في الوصول من غير إبلاغ قد يُعامل كعدم حضور.',
            `الاسترجاع المعتمد يتم خلال ${terms.refundWithinDays} ${daysWord(terms.refundWithinDays)} من تأكيد الإلغاء.`,
        ];
    }
    return [
        `If the guest does not show up and did not cancel in advance, ${terms.noShowDeductPercent}% of the booking amount is deducted.`,
        terms.unusedNightsRefund
            ? 'If the guest leaves before check-out, unused nights are reviewed for a refund under the cancellation rules.'
            : 'If the guest leaves before check-out, unused nights are not refunded.',
        terms.dateChangeAllowed
            ? `Date changes are allowed until ${terms.dateChangeDaysBefore} ${daysWord(terms.dateChangeDaysBefore)} before arrival, subject to availability and any price difference.`
            : 'Date changes are not available. A change requires cancelling the current booking and making a new one.',
        terms.weatherFullRefund
            ? 'If a trip, yacht, or golf car is cancelled because of unsafe weather or sea conditions, the guest receives a full refund or a reschedule.'
            : 'If a trip is cancelled because of weather, the cancellation table applies based on the cancellation date.',
        terms.feesRefundableInFreeWindow
            ? 'Cleaning and service fees are refunded only when the booking is cancelled during the full-refund window.'
            : 'Cleaning and service fees are not refundable after the booking is confirmed.',
        terms.hostCancelFullRefund
            ? 'If the host cancels the booking, the guest receives a full refund of the amount paid.'
            : 'If the host cancels the booking, a refund or a suitable alternative is arranged with the guest.',
        terms.lateArrivalKeepsBooking
            ? 'Late arrival does not cancel the booking automatically. The booking stays active until the end of the reserved period.'
            : 'A long late arrival without notice may be treated as a no-show.',
        `Approved refunds are processed within ${terms.refundWithinDays} ${daysWord(terms.refundWithinDays)} after the cancellation is confirmed.`,
    ];
}

function addCancellationRuleRow(rule = {}) {
    const box = document.getElementById('cancellation-rules');
    if (!box) return;
    box.insertAdjacentHTML('beforeend', cancellationRuleRowHtml(rule));
    previewCancellationPolicy();
}

function readCancellationRules() {
    return [...document.querySelectorAll('#cancellation-rules .cancellation-rule-row')].map((row) => ({
        daysBefore: Number(row.querySelector('.cancellation-days')?.value),
        deductPercent: Number(row.querySelector('.cancellation-percent')?.value),
    }));
}

function daysWordAr(days) {
    if (days === 1) return 'يوم';
    if (days === 2) return 'يومين';
    return 'أيام';
}

function previewCancellationPolicy() {
    const rules = readCancellationRules()
        .filter((rule) => Number.isFinite(rule.daysBefore) && Number.isFinite(rule.deductPercent))
        .sort((a, b) => b.daysBefore - a.daysBefore);
    const notesAr = document.getElementById('cancellation-notes-ar')?.value.trim() || '';
    const notesEn = document.getElementById('cancellation-notes-en')?.value.trim() || '';
    const terms = readCancellationTerms();
    const dateDays = document.getElementById('term-date-change-days');
    if (dateDays) dateDays.disabled = !terms.dateChangeAllowed;
    const linesAr = rules.map((rule, index) => {
        const higher = rules[index - 1];
        let windowText = '';
        if (!higher) windowText = rule.daysBefore === 0 ? 'في أي وقت' : `قبل ${rule.daysBefore} ${daysWordAr(rule.daysBefore)} أو أكثر من موعد الوصول`;
        else if (rule.daysBefore === 0) windowText = `قبل أقل من ${higher.daysBefore} ${daysWordAr(higher.daysBefore)} من موعد الوصول، أو في يوم الوصول`;
        else windowText = `قبل ${rule.daysBefore} ${daysWordAr(rule.daysBefore)} وحتى أقل من ${higher.daysBefore} ${daysWordAr(higher.daysBefore)} من موعد الوصول`;
        const refund = rule.deductPercent <= 0
            ? 'استرجاع كامل بدون خصم.'
            : (rule.deductPercent >= 100 ? 'خصم 100% من قيمة الحجز، من غير استرجاع.' : `خصم ${rule.deductPercent}% من قيمة الحجز.`);
        return `- ${windowText}: ${refund}`;
    });
    const linesEn = rules.map((rule, index) => {
        const higher = rules[index - 1];
        const dayWord = (days) => (days === 1 ? 'day' : 'days');
        let windowText = '';
        if (!higher) windowText = rule.daysBefore === 0 ? 'At any time' : `${rule.daysBefore} ${dayWord(rule.daysBefore)} or more before arrival`;
        else if (rule.daysBefore === 0) windowText = `Less than ${higher.daysBefore} ${dayWord(higher.daysBefore)} before arrival, or on the arrival day`;
        else windowText = `${rule.daysBefore} ${dayWord(rule.daysBefore)} before arrival and less than ${higher.daysBefore} ${dayWord(higher.daysBefore)}`;
        const refund = rule.deductPercent <= 0
            ? 'full refund with no deduction.'
            : (rule.deductPercent >= 100 ? '100% of the booking amount is deducted, with no refund.' : `${rule.deductPercent}% of the booking amount is deducted.`);
        return `- ${windowText}: ${refund}`;
    });
    const previewAr = document.getElementById('cancellation-preview-ar');
    const previewEn = document.getElementById('cancellation-preview-en');
    if (previewAr) {
        previewAr.textContent = [
            'سياسة الإلغاء والاسترجاع سارية على كل حجوزات التطبيق.',
            '',
            'مواعيد الإلغاء:',
            ...linesAr,
            '',
            'أحكام الحجز السياحي:',
            ...cancellationTermsLines(terms, 'ar').map((line) => `- ${line}`),
            ...(notesAr ? ['', notesAr] : []),
        ].join('\n');
    }
    if (previewEn) {
        previewEn.textContent = [
            'This cancellation and refund policy applies to every booking in the app.',
            '',
            'Cancellation windows:',
            ...linesEn,
            '',
            'Tourism booking terms:',
            ...cancellationTermsLines(terms, 'en').map((line) => `- ${line}`),
            ...(notesEn ? ['', notesEn] : []),
        ].join('\n');
    }
}

async function loadCancellationPolicy() {
    const pair = await fetchLangPair('/api/v1/admin/cancellation-policy', (res) => res.data?.policy);
    const policy = pair.en.rules ? pair.en : (pair.ar || {});
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value || '';
    };
    setValue('cancellation-title-ar', pair.ar.title);
    setValue('cancellation-title-en', pair.en.title);
    setValue('cancellation-notes-ar', pair.ar.notes);
    setValue('cancellation-notes-en', pair.en.notes);
    const box = document.getElementById('cancellation-rules');
    if (box) {
        box.innerHTML = '';
        (policy.rules || []).forEach((rule) => addCancellationRuleRow(rule));
        if (!(policy.rules || []).length) addCancellationRuleRow({ daysBefore: 7, deductPercent: 0 });
    }
    fillCancellationTerms(policy.terms || pair.ar.terms || {});
    const notesAr = document.getElementById('cancellation-notes-ar');
    const notesEn = document.getElementById('cancellation-notes-en');
    if (notesAr) notesAr.oninput = previewCancellationPolicy;
    if (notesEn) notesEn.oninput = previewCancellationPolicy;
    previewCancellationPolicy();
    showCancellationPreview(state.lang === 'en' ? 'en' : 'ar');
    const updatedEl = document.getElementById('cancellation-updated');
    if (updatedEl) {
        updatedEl.textContent = policy.updatedAt
            ? `${t('privacyUpdatedAt')}: ${new Date(policy.updatedAt).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-GB')}`
            : '';
    }
}

async function saveCancellationPolicy(e) {
    e.preventDefault();
    const rules = readCancellationRules();
    const data = await apiFetch('/api/v1/admin/cancellation-policy', {
        method: 'PUT',
        body: JSON.stringify({
            titleAr: document.getElementById('cancellation-title-ar').value,
            titleEn: document.getElementById('cancellation-title-en').value || document.getElementById('cancellation-title-ar').value,
            notesAr: document.getElementById('cancellation-notes-ar').value,
            notesEn: document.getElementById('cancellation-notes-en').value || document.getElementById('cancellation-notes-ar').value,
            rules,
            terms: readCancellationTerms(),
        }),
    });
    showToast(data.message || (state.lang === 'ar' ? 'تم حفظ سياسة الإلغاء' : 'Cancellation policy saved'), 'success');
    loadCancellationPolicy();
}

// ─── OVERVIEW / STATS ─────────────────────────────────────────────────────────

let userGrowthChartInstance = null;
let adsRegionChartInstance = null;

function setElText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text !== undefined && text !== null ? text : '0';
}

async function loadStats() {
    const icon = document.getElementById('refresh-icon');
    if (icon) icon.classList.add('fa-spin');

    try {
        const res = await apiFetch('/api/v1/admin/users/stats');
        state.stats = res.data;
        renderStats();
    } catch (err) {
        console.error('Stats loading error:', err);
    } finally {
        if (icon) {
            setTimeout(() => icon.classList.remove('fa-spin'), 600);
        }
    }
}

function renderStats() {
    if (!state.stats) return;
    const s = state.stats;

    // 1. Primary KPIs
    setElText('stat-total-users', Number(s.totalUsers || 0).toLocaleString());
    setElText('stat-active-users', Number(s.activeUsers || 0).toLocaleString());
    setElText('stat-inactive-users', Number(s.inactiveUsers || 0).toLocaleString());
    setElText('stat-verified-users', Number(s.verifiedUsers || 0).toLocaleString());

    setElText('stat-bookings', Number(s.totalBookings || 0).toLocaleString());
    const confirmedCount = s.charts?.bookingsByStatus?.find(b => b.status === 'confirmed')?.count || 0;
    const pendingCount = s.charts?.bookingsByStatus?.find(b => b.status === 'pending')?.count || 0;
    setElText('stat-bookings-confirmed', confirmedCount);
    setElText('stat-bookings-pending', pendingCount);

    setElText('stat-advertisements', Number(s.totalAdvertisements || 0).toLocaleString());
    setElText('stat-unit-types', Number(s.totalUnitTypes || 0).toLocaleString());
    setElText('stat-unit-types-bar', Number(s.totalUnitTypes || 0).toLocaleString());

    setElText('stat-countries', Number(s.totalCountries !== undefined ? s.totalCountries : (state.countries?.length || 0)).toLocaleString());
    setElText('stat-cities', Number(s.totalCities !== undefined ? s.totalCities : (state.cities?.length || 0)).toLocaleString());
    setElText('stat-regions', Number(s.totalRegions !== undefined ? s.totalRegions : (state.regions?.length || 0)).toLocaleString());

    // 2. Micro Content KPIs
    setElText('stat-categories', Number(s.totalCategories || 0).toLocaleString());
    setElText('stat-banners', Number(s.totalBanners || 0).toLocaleString());
    setElText('stat-flashsale', Number(s.totalFlashSale || 0).toLocaleString());
    setElText('stat-onboarding', Number(s.totalOnboarding || 0).toLocaleString());

    // 3. Date & Banner Info
    const todayDateStr = new Date().toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    setElText('overview-today-date', todayDateStr);

    // 4. Render Visual Analytics Charts
    renderOverviewCharts(s.charts);

    // 5. Render Recent Registered Users
    renderOverviewRecentUsers(s.recentUsers);
}

async function renderOverviewCharts(charts) {
    if (!charts) return;
    try {
        await ensureChart();
    } catch (_) {
        return;
    }
    if (!window.Chart) return;

    // Set Arabic-friendly font defaults
    Chart.defaults.font.family = "'Cairo', sans-serif";
    Chart.defaults.color = '#64748b';

    // A. User Growth Trend Chart (Last 6 Months)
    const growthCanvas = document.getElementById('overviewUserGrowthChart');
    if (growthCanvas) {
        if (userGrowthChartInstance) {
            userGrowthChartInstance.destroy();
            userGrowthChartInstance = null;
        }

        const growthData = Array.isArray(charts.userGrowth) && charts.userGrowth.length > 0 ? charts.userGrowth : [];
        const labels = growthData.map(item => item.label);
        const data = growthData.map(item => item.count);
        const totalRecent = data.reduce((a, b) => a + b, 0);

        setElText('chart-user-growth-total', `+${totalRecent}`);

        const ctx = growthCanvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 240);
        gradient.addColorStop(0, 'rgba(45, 79, 46, 0.28)');
        gradient.addColorStop(1, 'rgba(45, 79, 46, 0.01)');

        userGrowthChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels.length ? labels : ['الشهر 1', 'الشهر 2', 'الشهر 3', 'الشهر 4', 'الشهر 5', 'الشهر الحالي'],
                datasets: [{
                    label: state.lang === 'ar' ? 'مستخدم جديد' : 'New Users',
                    data: data.length ? data : [0, 0, 0, 0, 0, 0],
                    borderColor: '#2D4F2E',
                    borderWidth: 3,
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.38,
                    pointBackgroundColor: '#2D4F2E',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4.5,
                    pointHoverRadius: 7,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        rtl: state.lang === 'ar',
                        backgroundColor: '#1b331c',
                        titleFont: { family: "'Cairo', sans-serif", size: 12, weight: 'bold' },
                        bodyFont: { family: "'Cairo', sans-serif", size: 11 },
                        padding: 10,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: (context) => ` ${context.parsed.y} ${state.lang === 'ar' ? 'مستخدم جديد' : 'new users'}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            font: { family: "'Cairo', sans-serif", size: 11 },
                            color: '#64748b'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0,
                            font: { family: "'Outfit', 'Cairo', sans-serif", size: 11 },
                            color: '#94a3b8'
                        },
                        grid: {
                            color: 'rgba(226, 232, 240, 0.7)',
                            drawBorder: false
                        }
                    }
                }
            }
        });
    }

    // B. Ads by Region / Distribution Chart
    const adsCanvas = document.getElementById('overviewAdsRegionChart');
    if (adsCanvas) {
        if (adsRegionChartInstance) {
            adsRegionChartInstance.destroy();
            adsRegionChartInstance = null;
        }

        const hasRegions = Array.isArray(charts.adsByRegion) && charts.adsByRegion.length > 0;
        const regionItems = hasRegions ? charts.adsByRegion : [{ label: state.lang === 'ar' ? 'لا توجد بيانات كافية' : 'No data yet', count: 1 }];
        const labels = regionItems.map(r => r.label);
        const data = regionItems.map(r => r.count);
        const palette = hasRegions
            ? ['#2D4F2E', '#0284c7', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899']
            : ['#cbd5e1'];

        adsRegionChartInstance = new Chart(adsCanvas, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: palette,
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: state.lang === 'ar',
                        labels: {
                            boxWidth: 10,
                            boxHeight: 10,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            padding: 10,
                            font: { family: "'Cairo', sans-serif", size: 11 }
                        }
                    },
                    tooltip: {
                        enabled: hasRegions,
                        rtl: state.lang === 'ar',
                        backgroundColor: '#1b331c',
                        padding: 10,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => ` ${context.label}: ${context.parsed} ${state.lang === 'ar' ? 'إعلان' : 'listing'}`
                        }
                    }
                }
            }
        });
    }
}

function renderOverviewRecentUsers(users) {
    const container = document.getElementById('recent-users-list');
    if (!container) return;

    if (!Array.isArray(users) || users.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 text-slate-400">
                <i class="fas fa-user-clock text-3xl mb-2 opacity-50 text-slate-300"></i>
                <p class="text-xs">لا يوجد مستخدمون مسجلون حتى الآن</p>
            </div>
        `;
        return;
    }

    container.innerHTML = users.map(u => {
        const name = u.name || (state.lang === 'ar' ? 'بدون اسم' : 'Unnamed');
        const initial = (u.name || u.email || 'U')[0].toUpperCase();
        const contact = u.email || u.phone || '—';
        const dateStr = u.createdAt ? new Date(u.createdAt).toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
        const isActive = u.active !== false;
        const isGoogle = u.provider === 'google';
        const isApple = u.provider === 'apple';
        const regionName = u.region?.name || null;

        return `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl hover:bg-slate-50 transition border border-slate-100 hover:border-slate-200 gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 text-[#2D4F2E] flex items-center justify-center font-black text-sm shrink-0 shadow-xs border border-emerald-300/40">
                        ${initial}
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-sm text-slate-900 truncate">${name}</span>
                            ${isGoogle ? `<span class="inline-flex items-center gap-1 text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100"><i class="fab fa-google text-[9px]"></i> Google</span>` : ''}
                            ${isApple ? `<span class="inline-flex items-center gap-1 text-[10px] bg-slate-900 text-white px-1.5 py-0.5 rounded"><i class="fab fa-apple text-[9px]"></i> Apple</span>` : ''}
                            ${regionName ? `<span class="inline-flex items-center gap-1 text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium truncate max-w-[100px]"><i class="fas fa-location-dot text-[8px] text-[#2D4F2E]"></i> ${regionName}</span>` : ''}
                        </div>
                        <div class="text-xs text-slate-500 font-mono truncate mt-0.5">${contact}</div>
                    </div>
                </div>

                <div class="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-600 border border-rose-200'}">
                        <span class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
                        <span>${isActive ? (state.lang === 'ar' ? 'نشط' : 'Active') : (state.lang === 'ar' ? 'معطل' : 'Inactive')}</span>
                    </span>
                    <span class="text-[11px] text-slate-400 font-medium">${dateStr}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ─── USERS MANAGEMENT ─────────────────────────────────────────────────────────

async function loadUsers(page = 1) {
    state.usersPage = page;
    const search = document.getElementById('user-search-input')?.value || '';
    const role = document.getElementById('user-filter-role')?.value || '';
    const active = document.getElementById('user-filter-active')?.value || '';
    const provider = document.getElementById('user-filter-provider')?.value || '';

    const params = new URLSearchParams({
        page: state.usersPage,
        limit: 0,
        search,
        role,
        active,
        provider,
    });

    try {
        const res = await apiFetch(`/api/v1/admin/users?${params.toString()}`);
        state.users = res.data?.users || [];
        state.usersTotal = res.total || 0;
        state.usersTotalPages = res.totalPages || 1;
        renderUsersTable();
    } catch (err) {
        console.error('Users load error:', err);
    }
}

function renderUsersTable() {
    const tbody = document.getElementById('users-table-body');
    const paginationEl = document.getElementById('users-pagination');
    if (!tbody) return;

    const cards = document.getElementById('users-cards');
    const roleLabel = { admin: 'مدير', owner: 'مالك', advertiser: 'معلن', user: 'مستخدم' };
    const providerLabel = { google: 'Google', apple: 'Apple', local: 'كلمة مرور' };

    if (state.users.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-slate-400">لا توجد نتائج مطابقة للبحث أو الفلتر</td></tr>`;
        if (cards) cards.innerHTML = `<div class="card p-6 text-center text-xs text-slate-400">لا توجد نتائج مطابقة للبحث أو الفلتر</div>`;
        if (paginationEl) paginationEl.innerHTML = '';
        return;
    }

    tbody.innerHTML = state.users.map((u) => {
        const name = escapeHtmlText(u.name || 'غير محدد');
        const email = escapeHtmlText(u.email || '—');
        const phone = escapeHtmlText(u.phone || '—');
        const initial = escapeHtmlText((u.name || u.email || 'U').trim().charAt(0).toUpperCase() || 'U');
        const provider = u.provider || 'local';
        return `
        <tr>
            <td>
                <div class="user-identity">
                    <div class="user-avatar">${initial}</div>
                    <div class="min-w-0">
                        <div class="user-identity-name">${name}</div>
                        <div class="user-identity-meta">${providerLabel[provider] || escapeHtmlText(provider)}</div>
                    </div>
                </div>
            </td>
            <td>
                <div class="user-contact-email">${email}</div>
                <div class="user-contact-phone">${phone}</div>
            </td>
            <td>
                <span class="badge ${u.role === 'admin' ? 'badge-brand' : u.role === 'owner' || u.role === 'advertiser' ? 'badge-warning' : 'badge-info'}">
                    ${roleLabel[u.role] || escapeHtmlText(u.role || 'مستخدم')}
                </span>
            </td>
            <td>
                <div class="user-status">
                    <span class="badge ${u.isEmailVerified ? 'badge-success' : 'badge-danger'}">
                        ${u.isEmailVerified ? t('verified') : t('unverified')}
                    </span>
                    <label class="switch" title="${u.active ? 'نشط' : 'معطل'}">
                        <input type="checkbox" ${u.active ? 'checked' : ''} onchange="toggleUserActive('${u._id}')">
                        <span class="slider"></span>
                    </label>
                </div>
            </td>
            <td>
                <div class="user-row-actions">
                    <button class="btn-secondary text-xs" onclick="openEditUserModal('${u._id}')">
                        <i class="fas fa-pen"></i>
                        <span>${t('edit')}</span>
                    </button>
                    <button class="icon-btn danger" onclick="deleteUser('${u._id}')" title="${t('delete')}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </td>
        </tr>`;
    }).join('');

    if (cards) {
        cards.innerHTML = state.users.map((u) => {
            const name = escapeHtmlText(u.name || 'غير محدد');
            const email = escapeHtmlText(u.email || '—');
            const phone = escapeHtmlText(u.phone || '—');
            const initial = escapeHtmlText((u.name || u.email || 'U').trim().charAt(0).toUpperCase() || 'U');
            return `
            <article class="user-card">
                <div class="user-identity">
                    <div class="user-avatar">${initial}</div>
                    <div class="min-w-0">
                        <div class="user-identity-name">${name}</div>
                        <div class="user-contact-email">${email}</div>
                        <div class="user-contact-phone">${phone}</div>
                    </div>
                </div>
                <div class="user-card-meta">
                    <span class="badge ${u.role === 'admin' ? 'badge-brand' : u.role === 'owner' || u.role === 'advertiser' ? 'badge-warning' : 'badge-info'}">${roleLabel[u.role] || 'مستخدم'}</span>
                    <span class="badge ${u.isEmailVerified ? 'badge-success' : 'badge-danger'}">${u.isEmailVerified ? t('verified') : t('unverified')}</span>
                    <label class="switch">
                        <input type="checkbox" ${u.active ? 'checked' : ''} onchange="toggleUserActive('${u._id}')">
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="user-row-actions">
                    <button class="btn-secondary text-xs" onclick="openEditUserModal('${u._id}')">
                        <i class="fas fa-pen"></i>
                        <span>${t('edit')}</span>
                    </button>
                    <button class="icon-btn danger" onclick="deleteUser('${u._id}')" title="${t('delete')}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </article>`;
        }).join('');
    }

    if (paginationEl) {
        paginationEl.innerHTML = `
            <div class="users-pagination-info">
                ${t('page')} ${state.usersPage} ${t('of')} ${state.usersTotalPages} · ${state.usersTotal} ${t('users')}
            </div>
            <div class="page-actions">
                <button class="btn-secondary text-xs" ${state.usersPage <= 1 ? 'disabled style="opacity:0.5"' : ''} onclick="loadUsers(${state.usersPage - 1})">
                    ${t('previous')}
                </button>
                <button class="btn-secondary text-xs" ${state.usersPage >= state.usersTotalPages ? 'disabled style="opacity:0.5"' : ''} onclick="loadUsers(${state.usersPage + 1})">
                    ${t('next')}
                </button>
            </div>
        `;
    }
}

async function toggleUserActive(userId) {
    try {
        await apiFetch(`/api/v1/admin/users/${userId}/toggle-status`, { method: 'PATCH' });
        showToast('تم تحديث حالة المستخدم بنجاح', 'success');
        loadUsers(state.usersPage);
    } catch (err) {
        loadUsers(state.usersPage);
    }
}

// ─── LISTING REQUESTS (register-as-owner) ────────────────────────────────────

async function loadListingRequests(page = 1) {
    state.listingRequestsPage = page;
    const search = document.getElementById('listing-request-search')?.value?.trim() || '';
    const status = document.getElementById('listing-request-filter-status')?.value ?? 'pending';

    const params = new URLSearchParams({
        page: String(state.listingRequestsPage),
        limit: '0',
    });
    if (status) params.append('status', status);
    if (search) params.append('search', search);

    const tbody = document.getElementById('listing-requests-table-body');
    if (tbody) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-slate-400">${state.lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</td></tr>`;
    }

    try {
        const res = await apiFetch(`/api/v1/admin/register-as-owner?${params.toString()}`);
        state.listingRequests = res.data?.requests || [];
        state.listingRequestsTotal = res.total || 0;
        state.listingRequestsTotalPages = res.totalPages || 1;
        renderListingRequestsTable();
    } catch (err) {
        console.error('Listing requests load error:', err);
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-rose-500 text-xs">${err.message || 'تعذّر تحميل الطلبات'}</td></tr>`;
        }
    }
}

function listingRequestStatusBadge(status) {
    const map = {
        pending: { ar: 'قيد المراجعة', en: 'Pending', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
        approved: { ar: 'مقبول', en: 'Approved', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
        rejected: { ar: 'مرفوض', en: 'Rejected', cls: 'bg-rose-100 text-rose-800 border-rose-200' },
    };
    const s = map[status] || { ar: status, en: status, cls: 'bg-slate-100 text-slate-700' };
    const label = state.lang === 'ar' ? s.ar : s.en;
    return `<span class="badge border text-[10px] font-bold ${s.cls}">${label}</span>`;
}

function renderListingRequestsTable() {
    const tbody = document.getElementById('listing-requests-table-body');
    const paginationEl = document.getElementById('listing-requests-pagination');
    if (!tbody) return;

    if (state.listingRequests.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-slate-400">${state.lang === 'ar' ? 'لا توجد طلبات مطابقة' : 'No matching requests'}</td></tr>`;
        if (paginationEl) paginationEl.innerHTML = '';
        return;
    }

    tbody.innerHTML = state.listingRequests.map((item) => {
        const reqId = item.id || item._id;
        const account = item.dashboardAccount || {};
        const ad = item.advertisement || {};
        const userName = account.name || '—';
        const userEmail = account.email || '—';
        const adTitle = fieldText(ad, 'title') || '—';
        const adId = ad.id || ad._id;
        const cityName = fieldText(ad.city) || '';
        const categoryName = fieldText(ad.category) || '';
        const kindLabel = item.requestKind === 'additional_listing'
            ? (state.lang === 'ar' ? 'إعلان إضافي' : 'Additional listing')
            : (state.lang === 'ar' ? 'تسجيل مالك جديد' : 'New host signup');
        const meta = [kindLabel, categoryName, cityName].filter(Boolean).join(' · ');
        const img = ad.image || '';
        const imgSrc = img ? (String(img).startsWith('http') || String(img).startsWith('/uploads/') ? img : `/uploads/${img}`) : '';
        const created = item.createdAt ? new Date(item.createdAt).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
        const isPending = item.status === 'pending';
        const rejection = item.rejectionReason ? `<div class="text-[10px] text-rose-600 mt-1">${item.rejectionReason}</div>` : '';

        return `
            <tr>
                <td>
                    <div class="font-bold text-sm text-slate-900">${userName}</div>
                    <div class="text-xs text-slate-500" dir="ltr">${userEmail}</div>
                    ${account.contactEmail ? `<div class="text-[10px] text-indigo-600" dir="ltr" title="${state.lang === 'ar' ? 'بريد التواصل' : 'Contact email'}"><i class="fas fa-envelope-circle-check me-1"></i>${account.contactEmail}</div>` : ''}
                    ${account.phone ? `<div class="text-xs text-slate-400">${account.phone}</div>` : ''}
                </td>
                <td>
                    <div class="flex items-start gap-2">
                        ${imgSrc ? `<img src="${imgSrc}" alt="" class="w-12 h-12 rounded-lg object-cover border border-slate-100 shrink-0" onerror="this.style.display='none'">` : ''}
                        <div class="min-w-0">
                            <div class="font-semibold text-sm text-slate-900 truncate max-w-[220px]">${adTitle}</div>
                            ${meta ? `<div class="text-[10px] text-slate-500">${meta}</div>` : ''}
                            ${adId ? `<div class="text-[10px] text-slate-400 font-mono truncate">${adId}</div>` : ''}
                        </div>
                    </div>
                </td>
                <td class="text-xs text-slate-600 whitespace-nowrap">${created}</td>
                <td>
                    ${listingRequestStatusBadge(item.status)}
                    ${rejection}
                </td>
                <td>
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${isPending ? `
                            <button type="button" class="gold-btn text-[10px] py-1 px-2" onclick="approveListingRequest('${reqId}')">
                                <i class="fas fa-check"></i> ${t('listingRequestApprove')}
                            </button>
                            <button type="button" class="btn-danger text-[10px] py-1 px-2" onclick="rejectListingRequest('${reqId}')">
                                <i class="fas fa-times"></i> ${t('listingRequestReject')}
                            </button>
                        ` : ''}
                        ${adId ? `
                            <button type="button" class="btn-secondary text-[10px] py-1 px-2" onclick="viewListingRequest('${reqId}')" title="${state.lang === 'ar' ? 'عرض الطلب' : 'View request'}">
                                <i class="fas fa-eye"></i>
                            </button>
                        ` : ''}
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    if (paginationEl) {
        paginationEl.innerHTML = `
            <div class="text-xs text-gray-400">
                ${t('page')} ${state.listingRequestsPage} ${t('of')} ${state.listingRequestsTotalPages} (${state.listingRequestsTotal})
            </div>
            <div class="flex gap-2">
                <button type="button" class="btn-secondary text-xs py-1 px-3" ${state.listingRequestsPage <= 1 ? 'disabled style="opacity:0.5"' : ''} onclick="loadListingRequests(${state.listingRequestsPage - 1})">${t('previous')}</button>
                <button type="button" class="btn-secondary text-xs py-1 px-3" ${state.listingRequestsPage >= state.listingRequestsTotalPages ? 'disabled style="opacity:0.5"' : ''} onclick="loadListingRequests(${state.listingRequestsPage + 1})">${t('next')}</button>
            </div>
        `;
    }
}

async function approveListingRequest(requestId) {
    if (!requestId) return;
    if (!window.confirm(t('confirmApproveListingRequest'))) return;

    try {
        const res = await apiFetch(`/api/v1/admin/register-as-owner/${requestId}/approve`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ notes: '' }),
        });
        showToast(res.message || (state.lang === 'ar' ? 'تم قبول الطلب' : 'Request approved'), 'success');
        await loadListingRequests(state.listingRequestsPage);
        if (state.currentTab === 'advertisements') loadAdvertisementsTab();
    } catch (err) {
        showToast(err.message || 'Error', 'error');
    }
}

async function rejectListingRequest(requestId) {
    if (!requestId) return;
    const reason = window.prompt(t('listingRequestRejectPrompt'), '');
    if (reason === null) return;

    try {
        const res = await apiFetch(`/api/v1/admin/register-as-owner/${requestId}/reject`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rejectionReason: reason.trim(), notes: '' }),
        });
        showToast(res.message || (state.lang === 'ar' ? 'تم رفض الطلب' : 'Request rejected'), 'success');
        await loadListingRequests(state.listingRequestsPage);
    } catch (err) {
        showToast(err.message || 'Error', 'error');
    }
}

async function viewListingRequest(requestId) {
    if (!requestId) return;
    const body = document.getElementById('listing-request-modal-body');
    const openAdBtn = document.getElementById('listing-request-open-ad-btn');
    if (!body) return;

    body.innerHTML = `<p class="text-center text-slate-400 text-xs py-6">${state.lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>`;
    if (openAdBtn) {
        openAdBtn.classList.add('hidden');
        openAdBtn.onclick = null;
    }
    document.getElementById('listing-request-modal')?.classList.add('active');

    try {
        const res = await apiFetch(`/api/v1/admin/register-as-owner/${requestId}`);
        const item = res.data?.request;
        if (!item) {
            throw new Error(state.lang === 'ar' ? 'الطلب غير موجود' : 'Request not found');
        }

        const acc = item.dashboardAccount || {};
        const ad = item.advertisement || {};
        const adTitle = fieldText(ad, 'title') || '—';
        const adId = ad.id || ad._id;
        const pricing = ad.pricing || {};
        const price = pricing.finalPrice ?? ad.price ?? '—';
        const img = ad.image || '';
        const imgSrc = img
            ? (String(img).startsWith('http') || String(img).startsWith('/uploads/') ? img : `/uploads/${img}`)
            : '';
        const statusHtml = listingRequestStatusBadge(item.status);
        const created = item.createdAt
            ? new Date(item.createdAt).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })
            : '—';

        body.innerHTML = `
            <div class="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900">
                <strong>${item.requestKind === 'additional_listing'
                    ? (state.lang === 'ar' ? 'إعلان إضافي لمالك حالي' : 'Additional listing for an existing host')
                    : (state.lang === 'ar' ? 'حساب لوحة المالك (بعد القبول)' : 'Owner dashboard account (on approve)')}</strong>
                <div class="mt-2 space-y-1">
                    <div><span class="text-slate-500">${state.lang === 'ar' ? 'الاسم:' : 'Name:'}</span> <strong>${acc.name || '—'}</strong></div>
                    <div><span class="text-slate-500">${state.lang === 'ar' ? 'دخول الداشبورد:' : 'Dashboard login:'}</span> <strong dir="ltr">${acc.email || '—'}</strong></div>
                    <div><span class="text-slate-500">${state.lang === 'ar' ? 'البريد الشخصي:' : 'Personal email:'}</span> <strong dir="ltr">${acc.contactEmail || '—'}</strong></div>
                    <div><span class="text-slate-500">${state.lang === 'ar' ? 'الهاتف:' : 'Phone:'}</span> ${acc.phone || '—'}</div>
                </div>
            </div>
            <div class="flex items-start gap-3">
                ${imgSrc ? `<img src="${imgSrc}" alt="" class="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0" onerror="this.style.display='none'">` : ''}
                <div class="min-w-0 flex-1">
                    <div class="font-bold text-slate-900">${adTitle}</div>
                    <div class="text-xs text-slate-500 mt-1">${escapeHtmlText(ad.location || '')}</div>
                    ${ad.address || ad.addressAr ? `<div class="text-xs text-slate-600 mt-1 whitespace-pre-wrap">${escapeHtmlText(ad.addressAr || ad.address)}</div>` : ''}
                    ${ad.mapUrl ? `<a href="${escapeHtmlText(ad.mapUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs text-emerald-700 font-bold mt-1 underline">${state.lang === 'ar' ? 'الموقع على الخريطة' : 'View on map'}</a>` : ''}
                    <div class="text-xs text-[#2D4F2E] font-bold mt-1">${price !== '—' ? dashboardMoney(price) : '—'}</div>
                </div>
            </div>
            <div class="text-xs text-slate-600 prose prose-sm max-w-none listing-request-desc"></div>
            <div class="flex items-center justify-between gap-2 text-xs pt-2 border-t border-slate-100">
                <span>${state.lang === 'ar' ? 'تاريخ الطلب:' : 'Submitted:'} ${created}</span>
                ${statusHtml}
            </div>
            ${item.rejectionReason ? `<p class="text-rose-600 text-xs">${item.rejectionReason}</p>` : ''}
        `;

        const descHost = body.querySelector('.listing-request-desc');
        if (descHost) {
            if (ad.description && String(ad.description).trim()) {
                descHost.innerHTML = ad.description;
            } else {
                descHost.innerHTML = `<span class="text-slate-400">${state.lang === 'ar' ? 'لا يوجد وصف' : 'No description'}</span>`;
            }
        }

        if (openAdBtn && adId) {
            openAdBtn.classList.remove('hidden');
            openAdBtn.onclick = async () => {
                closeModal('listing-request-modal');
                await openEditAdvertisementModal(adId);
            };
        }
    } catch (err) {
        body.innerHTML = `<p class="text-center text-rose-500 text-xs py-4">${err.message || 'Error'}</p>`;
    }
}

function setUserModalPreview(user) {
    const preview = document.getElementById('user-modal-preview');
    const subtitle = document.getElementById('user-modal-subtitle');
    if (!preview) return;
    if (!user) {
        preview.classList.add('hidden');
        if (subtitle) subtitle.textContent = state.lang === 'ar' ? 'أدخل بيانات الحساب والصلاحية.' : 'Enter account details and role.';
        return;
    }
    preview.classList.remove('hidden');
    const name = user.name || (state.lang === 'ar' ? 'مستخدم' : 'User');
    document.getElementById('user-modal-avatar').textContent = (name || user.email || 'U').trim().charAt(0).toUpperCase();
    document.getElementById('user-modal-preview-name').textContent = name;
    document.getElementById('user-modal-preview-email').textContent = user.email || '—';
    if (subtitle) subtitle.textContent = state.lang === 'ar' ? 'عدّل البيانات ثم احفظ التغييرات.' : 'Update the details, then save.';
}

function openAddUserModal() {
    state.editingUserId = null;
    document.getElementById('user-modal-title').textContent = t('addUser');
    document.getElementById('user-form').reset();
    document.getElementById('user-modal-password-container').classList.remove('hidden');
    document.getElementById('user-modal-password-hint')?.classList.add('hidden');
    const passwordInput = document.getElementById('user-modal-password');
    if (passwordInput) passwordInput.placeholder = state.lang === 'ar' ? '8 أحرف على الأقل' : 'At least 8 characters';
    setUserModalPreview(null);
    document.getElementById('user-modal').classList.add('active');
}

function openEditUserModal(userId) {
    const user = state.users.find(u => u._id === userId);
    if (!user) return;

    state.editingUserId = userId;
    document.getElementById('user-modal-title').textContent = state.lang === 'ar' ? 'تعديل بيانات المستخدم' : 'Edit user';
    document.getElementById('user-modal-name').value = user.name || '';
    document.getElementById('user-modal-email').value = user.email || '';
    document.getElementById('user-modal-phone').value = user.phone || '';
    document.getElementById('user-modal-role').value = user.role || 'user';
    document.getElementById('user-modal-active').checked = user.active !== false;
    document.getElementById('user-modal-verified').checked = !!user.isEmailVerified;
    document.getElementById('user-modal-password-container').classList.remove('hidden');
    document.getElementById('user-modal-password-hint')?.classList.remove('hidden');
    const passwordInput = document.getElementById('user-modal-password');
    if (passwordInput) {
        passwordInput.value = '';
        passwordInput.placeholder = state.lang === 'ar' ? 'كلمة مرور جديدة (اختياري)' : 'New password (optional)';
    }
    setUserModalPreview(user);

    document.getElementById('user-modal').classList.add('active');
}

async function handleUserFormSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('user-modal-name').value;
    const email = document.getElementById('user-modal-email').value;
    const phone = document.getElementById('user-modal-phone').value;
    const role = document.getElementById('user-modal-role').value;
    const active = document.getElementById('user-modal-active').checked;
    const isEmailVerified = document.getElementById('user-modal-verified').checked;
    const password = document.getElementById('user-modal-password')?.value;

    const payload = { name, email, phone, role, active, isEmailVerified };
    if (password) {
        if (password.length < 8) {
            showToast(state.lang === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters', 'error');
            return;
        }
        payload.password = password;
    } else if (!state.editingUserId) {
        showToast(state.lang === 'ar' ? 'كلمة المرور مطلوبة' : 'Password is required', 'error');
        return;
    }

    try {
        if (state.editingUserId) {
            await apiFetch(`/api/v1/admin/users/${state.editingUserId}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
            });
            showToast('تم تعديل بيانات المستخدم بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/users', {
                method: 'POST',
                body: JSON.stringify(payload),
            });
            showToast('تمت إضافة المستخدم بنجاح', 'success');
        }

        closeModal('user-modal');
        loadUsers(state.usersPage);
    } catch (err) {}
}

async function deleteUser(userId) {
    if (!confirm(t('confirmDeleteUser'))) return;

    try {
        await apiFetch(`/api/v1/admin/users/${userId}`, { method: 'DELETE' });
        showToast('تم حذف المستخدم بنجاح', 'success');
        const removedId = String(userId);
        notificationState.recipients = notificationState.recipients.filter((user) => user.id !== removedId);
        notificationState.selected = notificationState.selected.filter((user) => user.id !== removedId);
        renderNotificationRecipients();
        loadUsers(state.usersPage);
    } catch (err) {}
}

// ─── ONBOARDING SCREENS MANAGEMENT ────────────────────────────────────────────

function onboardingMediaUrl(mediaPath) {
    if (!mediaPath) return '';
    if (/^https?:\/\//i.test(mediaPath) || mediaPath.startsWith('/')) return mediaPath;
    return `/uploads/${mediaPath}`;
}

function onboardingMediaPreviewHtml(screen, className, compact = false) {
    const video = screen?.video;
    const image = screen?.image;
    if (video) {
        const poster = image ? ` poster="${onboardingMediaUrl(image)}"` : '';
        return `<video src="${onboardingMediaUrl(video)}" class="${className}"${poster} ${compact ? 'controls' : 'muted playsinline'} preload="metadata"></video>`;
    }
    if (image) {
        return `<img src="${onboardingMediaUrl(image)}" class="${className}" onerror="this.onerror=null;this.parentElement.innerHTML='<div class=\\'text-xs text-slate-400\\'>الوسائط غير متوفرة</div>'">`;
    }
    if (compact) return '';
    return `<div class="text-xs text-slate-400 flex flex-col items-center gap-1"><i class="fas fa-image text-2xl text-slate-300"></i><span>بدون صورة أو فيديو</span></div>`;
}

function previewOnboardingMedia(input) {
    const preview = document.getElementById('onboarding-modal-preview');
    if (!preview) return;
    const file = input?.files?.[0];
    if (!file) {
        preview.innerHTML = '';
        return;
    }
    const url = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
    preview.innerHTML = isVideo
        ? `<video src="${url}" class="h-24 w-auto rounded border border-slate-200 mt-2" controls></video>`
        : `<img src="${url}" class="h-24 w-auto rounded border border-slate-200 object-cover mt-2">`;
}

async function loadOnboarding() {
    try {
        const res = await apiFetch('/api/v1/admin/onboarding');
        state.onboardingScreens = res.data?.screens || [];
        renderOnboardingGrid();
    } catch (err) {
        console.error('Onboarding loading error:', err);
    }
}

function renderOnboardingGrid() {
    const grid = document.getElementById('onboarding-grid');
    if (!grid) return;

    if (state.onboardingScreens.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-400">لا توجد شاشات ترحيب حالياً. اضغط على "إضافة شاشة ترحيب" لإنشاء الأولى!</div>`;
        return;
    }

    grid.innerHTML = state.onboardingScreens.map(s => `
        <div class="card p-4 flex flex-col justify-between bg-white border border-slate-200 shadow-sm">
            <div>
                <div class="h-44 bg-slate-50 rounded-lg overflow-hidden border border-slate-200 mb-3 flex items-center justify-center relative">
                    ${onboardingMediaPreviewHtml(s, 'w-full h-full object-cover')}
                    <div class="absolute top-2 start-2">
                        <span class="badge badge-brand">#${s.order}</span>
                    </div>
                    <div class="absolute top-2 end-2">
                        <span class="badge ${s.active ? 'badge-success' : 'badge-danger'}">${s.active ? t('active') : t('inactive')}</span>
                    </div>
                </div>

                <div class="mb-3">
                    <h3 class="font-bold text-slate-900 text-sm mb-1">${s.title || ''}</h3>
                    <p class="text-xs text-slate-500 line-clamp-2">${s.description || '—'}</p>
                </div>
            </div>

            <div class="flex items-center justify-between border-t border-slate-100 pt-3">
                <div class="text-xs text-slate-500 font-medium">الترتيب: ${s.order}</div>
                <div class="flex items-center gap-2">
                    <button class="btn-secondary text-xs" onclick="openEditOnboardingModal('${s._id}')">
                        <i class="fas fa-edit"></i> ${t('edit')}
                    </button>
                    <button class="btn-danger text-xs" onclick="deleteOnboardingScreen('${s._id}')">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openAddOnboardingModal() {
    state.editingScreenId = null;
    document.getElementById('onboarding-modal-title').textContent = t('addOnboarding');
    document.getElementById('onboarding-form').reset();
    document.getElementById('onboarding-modal-preview').innerHTML = '';
    document.getElementById('onboarding-modal').classList.add('active');
}

async function openEditOnboardingModal(screenId) {
    const screen = state.onboardingScreens.find(s => (s._id || s.id) === screenId);
    if (!screen) return;
    const pair = await fetchLangPair(`/api/v1/admin/onboarding/${screenId}`, (res) => res.data?.screen);

    state.editingScreenId = screenId;
    document.getElementById('onboarding-modal-title').textContent = t('edit');
    document.getElementById('onboarding-title-en').value = pair.en.title || '';
    document.getElementById('onboarding-title-ar').value = pair.ar.title || '';
    document.getElementById('onboarding-desc-en').value = pair.en.description || '';
    document.getElementById('onboarding-desc-ar').value = pair.ar.description || '';
    document.getElementById('onboarding-order').value = screen.order ?? 0;
    document.getElementById('onboarding-active').checked = screen.active !== false;

    const previewContainer = document.getElementById('onboarding-modal-preview');
    previewContainer.innerHTML = onboardingMediaPreviewHtml(screen, 'h-24 w-auto rounded border border-slate-200 object-cover mt-2', true);

    document.getElementById('onboarding-modal').classList.add('active');
}

async function handleOnboardingFormSubmit(e) {
    e.preventDefault();
    const titleAr = document.getElementById('onboarding-title-ar').value.trim();
    const titleEn = englishContent(document.getElementById('onboarding-title-en').value, { required: true });
    if (titleEn == null) return;
    const descriptionAr = document.getElementById('onboarding-desc-ar').value.trim();
    const descriptionEn = englishContent(document.getElementById('onboarding-desc-en').value);
    if (descriptionEn == null) return;
    const order = document.getElementById('onboarding-order').value;
    const active = document.getElementById('onboarding-active').checked;
    const mediaFile = document.getElementById('onboarding-image').files[0];
    const isVideo = Boolean(mediaFile && (mediaFile.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(mediaFile.name)));

    const formData = new FormData();
    formData.append('titleEn', titleEn);
    formData.append('titleAr', titleAr);
    formData.append('descriptionEn', descriptionEn);
    formData.append('descriptionAr', descriptionAr);
    formData.append('order', order);
    formData.append('active', active);

    if (mediaFile) {
        formData.append(isVideo ? 'video' : 'image', mediaFile);
    }

    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (isVideo) showToast(t('onboardingSavingVideo'), 'info');

    try {
        if (state.editingScreenId) {
            await apiFetch(`/api/v1/admin/onboarding/${state.editingScreenId}`, {
                method: 'PATCH',
                body: formData,
            });
            showToast('تم تعديل شاشة الترحيب بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/onboarding', {
                method: 'POST',
                body: formData,
            });
            showToast('تمت إضافة شاشة الترحيب بنجاح', 'success');
        }

        closeModal('onboarding-modal');
        loadOnboarding();
    } catch (err) {
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
}

async function deleteOnboardingScreen(screenId) {
    if (!confirm(t('confirmDeleteScreen'))) return;

    try {
        await apiFetch(`/api/v1/admin/onboarding/${screenId}`, { method: 'DELETE' });
        showToast('تم حذف شاشة الترحيب بنجاح', 'success');
        loadOnboarding();
    } catch (err) {}
}

// ─── CATEGORIES & BANNERS MANAGEMENT ──────────────────────────────────────────

async function loadBannersTab() {
    await Promise.all([loadBanners(), loadAdvertisements(), loadRegions()]);
}

async function loadCategoriesAndBanners() {
    await Promise.all([loadCategories(), loadBanners(), loadAdvertisements()]);
}

function bilingualRecord(item, other = {}) {
    return {
        ...item,
        name: item.name || '',
        nameAr: state.lang === 'ar' ? (item.name || '') : (other.name || ''),
        nameEn: state.lang === 'en' ? (item.name || '') : (other.name || ''),
    };
}

function sectionIdOf(value) {
    if (!value) return '';
    if (typeof value === 'object') return String(value.id || value._id || '');
    return String(value);
}

function categorySectionId(cat) {
    return sectionIdOf(cat?.section);
}

function populateCategorySectionSelect(selectedId = '') {
    const select = document.getElementById('category-modal-section');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر القسم --</option>' +
        (state.sections || []).map((section) => {
            const id = section.id || section._id;
            const selected = String(id) === String(selectedId) ? 'selected' : '';
            return `<option value="${id}" ${selected}>${escapeHtmlText(fieldText(section) || section.name || 'قسم')}</option>`;
        }).join('');
}

function categoryOptionLabel(cat) {
    const sectionName = typeof cat.section === 'object' ? (fieldText(cat.section) || cat.section?.name || '') : '';
    return sectionName ? `${cat.name} — ${sectionName}` : (cat.name || 'تصنيف');
}

function groupedCategoryOptionsHtml(selectedId = '') {
    const groups = [];
    const used = new Set();
    (state.sections || []).forEach((section) => {
        const sectionId = String(section.id || section._id);
        const items = (state.categories || []).filter((cat) => categorySectionId(cat) === sectionId);
        if (!items.length) return;
        items.forEach((cat) => used.add(String(cat.id || cat._id)));
        groups.push(`<optgroup label="${escapeHtmlText(fieldText(section) || section.name || 'قسم')}">${
            items.map((cat) => {
                const id = cat.id || cat._id;
                const selected = String(id) === String(selectedId) ? 'selected' : '';
                return `<option value="${id}" ${selected}>${escapeHtmlText(cat.name || 'تصنيف')}</option>`;
            }).join('')
        }</optgroup>`);
    });
    const leftover = (state.categories || []).filter((cat) => !used.has(String(cat.id || cat._id)));
    if (leftover.length) {
        groups.push(`<optgroup label="بدون قسم">${
            leftover.map((cat) => {
                const id = cat.id || cat._id;
                const selected = String(id) === String(selectedId) ? 'selected' : '';
                return `<option value="${id}" ${selected}>${escapeHtmlText(cat.name || 'تصنيف')}</option>`;
            }).join('')
        }</optgroup>`);
    }
    return groups.join('');
}

async function loadSections() {
    const pair = await fetchLangPair('/api/v1/admin/sections', (res) => res.data?.sections || []);
    const currentList = state.lang === 'ar' ? pair.ar : pair.en;
    const otherList = state.lang === 'ar' ? pair.en : pair.ar;
    const otherById = new Map((otherList || []).map((section) => [String(section.id || section._id), section]));
    state.sections = (currentList || []).map((section) => bilingualRecord(section, otherById.get(String(section.id || section._id)) || {}));
}

// 1. Categories
async function loadCategories() {
    try {
        await loadSections();
        const pair = await fetchLangPair('/api/v1/admin/categories', (res) => res.data?.categories || []);
        const currentList = state.lang === 'ar' ? pair.ar : pair.en;
        const otherList = state.lang === 'ar' ? pair.en : pair.ar;
        const otherById = new Map((otherList || []).map((cat) => [String(cat.id || cat._id), cat]));
        state.categories = (currentList || []).map((cat) => {
            const other = otherById.get(String(cat.id || cat._id)) || {};
            const merged = bilingualRecord(cat, other);
            if (merged.section && typeof merged.section === 'object') {
                const otherSection = other.section && typeof other.section === 'object' ? other.section : {};
                merged.section = bilingualRecord(merged.section, otherSection);
            }
            return merged;
        });
        renderCategories();
    } catch (err) {
        console.error('Error loading categories:', err);
    }
}

function renderCategoryCard(cat) {
    const catId = cat.id || cat._id;
    const imgSrc = cat.image ? adImageSrc(cat.image) : 'https://placehold.co/400x300?text=No+Image';
    const title = fieldText(cat) || cat.name || 'تصنيف';
    const secondary = state.lang === 'ar' ? (cat.nameEn || '') : (cat.nameAr || '');
    const showSecondary = secondary && secondary !== title;
    const isActive = cat.active !== false;
    return `
        <article class="category-card${isActive ? '' : ' is-inactive'}" data-category-id="${escapeHtmlText(String(catId))}">
            <div class="category-card-media">
                <img src="${imgSrc}" alt="${escapeHtmlText(title)}" loading="lazy" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
            </div>
            <div class="category-card-body">
                <div class="category-card-title">${escapeHtmlText(title)}</div>
                ${showSecondary ? `<div class="category-card-meta">${escapeHtmlText(secondary)}</div>` : ''}
                <label class="ad-card-status-row" title="تفعيل أو إيقاف التصنيف">
                    <span class="ad-card-status-label">${isActive ? 'نشط' : 'معطل'}</span>
                    <span class="switch">
                        <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleCategoryActive('${catId}', this)">
                        <span class="slider"></span>
                    </span>
                </label>
                <div class="category-card-actions">
                    <button type="button" onclick="openEditCategoryModal('${catId}')" class="btn-secondary">${t('edit')}</button>
                    <button type="button" onclick="deleteCategory('${catId}')" class="btn-danger">${t('delete')}</button>
                </div>
            </div>
        </article>
    `;
}

function renderCategories() {
    const grid = document.getElementById('categories-grid');
    const badge = document.getElementById('badge-categories-count');
    const sectionsBadge = document.getElementById('badge-sections-count');
    if (badge) badge.textContent = `${state.categories.length} تصنيف`;
    if (sectionsBadge) sectionsBadge.textContent = `${state.sections.length} قسم`;

    if (!grid) return;

    if (!state.sections.length && !state.categories.length) {
        grid.innerHTML = `<div class="categories-grid-empty">لا توجد أقسام حالياً. اضغط "إضافة قسم" لإضافة أول قسم.</div>`;
        return;
    }

    const used = new Set();
    const blocks = (state.sections || []).map((section) => {
        const sectionId = String(section.id || section._id);
        const items = (state.categories || []).filter((cat) => categorySectionId(cat) === sectionId);
        items.forEach((cat) => used.add(String(cat.id || cat._id)));
        const title = fieldText(section) || section.name || 'قسم';
        const secondary = state.lang === 'ar' ? (section.nameEn || '') : (section.nameAr || '');
        const isActive = section.active !== false;
        const placeText = placeLabel(section.city, section.region);
        return `
            <section class="category-section-block${isActive ? '' : ' is-inactive'}">
                <div class="category-section-head">
                    <div>
                        <div class="category-section-title">${escapeHtmlText(title)}</div>
                        <div class="category-section-meta">${items.length} تصنيف${secondary && secondary !== title ? ` · ${escapeHtmlText(secondary)}` : ''} · ${escapeHtmlText(placeText)}</div>
                    </div>
                    <div class="category-section-actions">
                        <label class="ad-card-status-row" title="تفعيل أو إيقاف القسم">
                            <span class="ad-card-status-label">${isActive ? 'نشط' : 'معطل'}</span>
                            <span class="switch">
                                <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleSectionActive('${sectionId}', this)">
                                <span class="slider"></span>
                            </span>
                        </label>
                        <button type="button" class="btn-secondary text-xs" onclick="openAddCategoryModal('${sectionId}')">إضافة تصنيف</button>
                        <button type="button" class="btn-secondary text-xs" onclick="openEditSectionModal('${sectionId}')">${t('edit')}</button>
                        <button type="button" class="btn-danger text-xs" onclick="deleteSection('${sectionId}')">${t('delete')}</button>
                    </div>
                </div>
                ${items.length
                    ? `<div class="categories-grid">${items.map(renderCategoryCard).join('')}</div>`
                    : `<div class="category-section-empty">لا توجد تصنيفات في القسم ده. اضغط "إضافة تصنيف".</div>`}
            </section>
        `;
    });

    const leftover = (state.categories || []).filter((cat) => !used.has(String(cat.id || cat._id)));
    if (leftover.length) {
        blocks.push(`
            <section class="category-section-block">
                <div class="category-section-head">
                    <div>
                        <div class="category-section-title">بدون قسم</div>
                        <div class="category-section-meta">${leftover.length} تصنيف</div>
                    </div>
                </div>
                <div class="categories-grid">${leftover.map(renderCategoryCard).join('')}</div>
            </section>
        `);
    }

    grid.innerHTML = blocks.join('') || `<div class="categories-grid-empty">لا توجد أقسام حالياً. اضغط "إضافة قسم" لإضافة أول قسم.</div>`;
}

async function toggleCategoryActive(categoryId, input) {
    const cat = state.categories.find((item) => String(item.id || item._id) === String(categoryId));
    if (!cat || !input) return;

    const newActive = Boolean(input.checked);
    const previous = cat.active !== false;
    if (newActive === previous) return;

    input.disabled = true;
    cat.active = newActive;
    const card = input.closest('.category-card');
    const label = card?.querySelector('.ad-card-status-label');
    if (card) card.classList.toggle('is-inactive', !newActive);
    if (label) label.textContent = newActive ? 'نشط' : 'معطل';

    try {
        await apiFetch(`/api/v1/admin/categories/${categoryId}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        showToast(newActive ? 'تم تفعيل التصنيف، أصبح معروضاً للعملاء' : 'تم إيقاف التصنيف، لن يظهر في قوائم التطبيق', 'success');
    } catch (err) {
        cat.active = previous;
        input.checked = previous;
        if (card) card.classList.toggle('is-inactive', !previous);
        if (label) label.textContent = previous ? 'نشط' : 'معطل';
    } finally {
        input.disabled = false;
    }
}

function openAddCategoryModal(sectionId = '') {
    state.editingCategoryId = null;
    document.getElementById('category-modal-title').textContent = t('addCategory');
    document.getElementById('category-form').reset();
    document.getElementById('category-modal-preview').innerHTML = '';
    populateCategorySectionSelect(sectionId);
    const activeInput = document.getElementById('category-modal-active');
    if (activeInput) activeInput.checked = true;
    document.getElementById('category-modal').classList.add('active');
}

async function openEditCategoryModal(categoryId) {
    const cat = state.categories.find(c => (c.id || c._id) === categoryId);
    if (!cat) return;
    const pair = await fetchLangPair('/api/v1/admin/categories', (res) => findRecord(res.data?.categories, categoryId));

    state.editingCategoryId = categoryId;
    document.getElementById('category-modal-title').textContent = `${t('edit')}: ${pair.ar.name || pair.en.name || cat.name}`;
    document.getElementById('category-modal-name').value = pair.en.name || '';
    document.getElementById('category-modal-name-ar').value = pair.ar.name || '';
    populateCategorySectionSelect(categorySectionId(cat) || categorySectionId(pair.en) || categorySectionId(pair.ar));
    
    const urlInput = document.getElementById('category-modal-image-url');
    if (cat.image?.startsWith('http')) {
        urlInput.value = cat.image;
    } else {
        urlInput.value = '';
    }

    const preview = document.getElementById('category-modal-preview');
    const imgSrc = cat.image?.startsWith('http') ? cat.image : `/uploads/${cat.image}`;
    preview.innerHTML = cat.image ? `<img src="${imgSrc}" class="h-20 w-auto rounded border border-slate-300 object-cover mt-2">` : '';

    const activeInput = document.getElementById('category-modal-active');
    if (activeInput) activeInput.checked = cat.active !== false;

    document.getElementById('category-modal').classList.add('active');
}

async function handleCategoryFormSubmit(e) {
    e.preventDefault();
    const nameAr = document.getElementById('category-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('category-modal-name').value, { required: true });
    if (name == null) return;
    const imageFile = document.getElementById('category-modal-image-file').files[0];
    const imageUrl = document.getElementById('category-modal-image-url').value.trim();
    const active = document.getElementById('category-modal-active')?.checked !== false;
    const section = document.getElementById('category-modal-section')?.value || '';
    if (!section) {
        showToast('اختَر القسم اللي التصنيف تابع له', 'error');
        return;
    }

    let payload;
    let isFormData = false;

    if (imageFile) {
        payload = new FormData();
        payload.append('name', name);
        payload.append('nameAr', nameAr);
        payload.append('section', section);
        payload.append('image', imageFile);
        payload.append('active', active);
        isFormData = true;
    } else if (imageUrl) {
        payload = JSON.stringify({ name, nameAr, image: imageUrl, active, section });
    } else if (state.editingCategoryId) {
        payload = JSON.stringify({ name, nameAr, active, section });
    } else {
        showToast('يرجى اختيار ملف صورة أو إدخال رابط الصورة للتصنيف', 'error');
        return;
    }

    try {
        if (state.editingCategoryId) {
            await apiFetch(`/api/v1/admin/categories/${state.editingCategoryId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث التصنيف بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/categories', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة التصنيف بنجاح', 'success');
        }

        closeModal('category-modal');
        loadCategories();
    } catch (err) {}
}

async function deleteCategory(categoryId) {
    if (!confirm(t('confirmDeleteCategory'))) return;

    try {
        await apiFetch(`/api/v1/admin/categories/${categoryId}`, { method: 'DELETE' });
        showToast('تم حذف التصنيف بنجاح', 'success');
        loadCategories();
    } catch (err) {}
}

function openAddSectionModal() {
    state.editingSectionId = null;
    document.getElementById('section-modal-title').textContent = t('addSection');
    document.getElementById('section-form').reset();
    document.getElementById('section-modal-preview').innerHTML = '';
    document.getElementById('section-modal-order').value = String((state.sections?.length || 0) + 1);
    const activeInput = document.getElementById('section-modal-active');
    if (activeInput) activeInput.checked = true;
    populateLocationSelects();
    const citySelect = document.getElementById('section-modal-city-select');
    const regionSelect = document.getElementById('section-modal-region-select');
    if (citySelect) citySelect.value = '';
    if (regionSelect) regionSelect.value = '';
    document.getElementById('section-modal').classList.add('active');
}

async function openEditSectionModal(sectionId) {
    const section = state.sections.find((item) => String(item.id || item._id) === String(sectionId));
    if (!section) return;
    const pair = await fetchLangPair('/api/v1/admin/sections', (res) => findRecord(res.data?.sections, sectionId));

    state.editingSectionId = sectionId;
    document.getElementById('section-modal-title').textContent = `${t('edit')}: ${pair.ar.name || pair.en.name || section.name}`;
    document.getElementById('section-modal-name').value = pair.en.name || '';
    document.getElementById('section-modal-name-ar').value = pair.ar.name || '';
    document.getElementById('section-modal-order').value = section.order || 0;

    const urlInput = document.getElementById('section-modal-image-url');
    urlInput.value = section.image?.startsWith('http') ? section.image : '';

    const preview = document.getElementById('section-modal-preview');
    const imgSrc = section.image?.startsWith('http') ? section.image : (section.image ? `/uploads/${section.image}` : '');
    preview.innerHTML = section.image ? `<img src="${imgSrc}" class="h-20 w-auto rounded border border-slate-300 object-cover mt-2">` : '';

    const activeInput = document.getElementById('section-modal-active');
    if (activeInput) activeInput.checked = section.active !== false;

    populateLocationSelects();
    const citySelect = document.getElementById('section-modal-city-select');
    if (citySelect) {
        citySelect.value = placeIdOf(section.city);
        onSectionModalCityChange();
    }
    const regionSelect = document.getElementById('section-modal-region-select');
    if (regionSelect) regionSelect.value = placeIdOf(section.region);

    document.getElementById('section-modal').classList.add('active');
}

async function handleSectionFormSubmit(e) {
    e.preventDefault();
    const nameAr = document.getElementById('section-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('section-modal-name').value, { required: true });
    if (name == null) return;
    const imageFile = document.getElementById('section-modal-image-file').files[0];
    const imageUrl = document.getElementById('section-modal-image-url').value.trim();
    const active = document.getElementById('section-modal-active')?.checked !== false;
    const order = Number(document.getElementById('section-modal-order')?.value || 0);
    const city = document.getElementById('section-modal-city-select')?.value || '';
    const region = document.getElementById('section-modal-region-select')?.value || '';

    let payload;
    if (imageFile) {
        payload = new FormData();
        payload.append('name', name);
        payload.append('nameAr', nameAr);
        payload.append('image', imageFile);
        payload.append('active', active);
        payload.append('order', order);
        payload.append('city', city);
        payload.append('region', region);
    } else {
        payload = JSON.stringify({
            name,
            nameAr,
            active,
            order,
            city: city || null,
            region: region || null,
            ...(imageUrl ? { image: imageUrl } : {}),
        });
    }

    try {
        if (state.editingSectionId) {
            await apiFetch(`/api/v1/admin/sections/${state.editingSectionId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث القسم بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/sections', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة القسم بنجاح', 'success');
        }
        closeModal('section-modal');
        loadCategories();
    } catch (err) {}
}

async function toggleSectionActive(sectionId, input) {
    const section = state.sections.find((item) => String(item.id || item._id) === String(sectionId));
    if (!section || !input) return;

    const newActive = Boolean(input.checked);
    const previous = section.active !== false;
    if (newActive === previous) return;

    input.disabled = true;
    section.active = newActive;
    try {
        await apiFetch(`/api/v1/admin/sections/${sectionId}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        showToast(newActive ? 'تم تفعيل القسم' : 'تم إيقاف القسم، ومش هيظهر في التطبيق', 'success');
        renderCategories();
    } catch (err) {
        section.active = previous;
        input.checked = previous;
    } finally {
        input.disabled = false;
    }
}

async function deleteSection(sectionId) {
    if (!confirm(t('confirmDeleteSection'))) return;
    try {
        await apiFetch(`/api/v1/admin/sections/${sectionId}`, { method: 'DELETE' });
        showToast('تم حذف القسم بنجاح', 'success');
        loadCategories();
    } catch (err) {}
}

// 2. Advertisements Helper (for selecting linked ad in Banners)
async function loadAdvertisements() {
    try {
        const res = await apiFetch('/api/v1/admin/advertisements');
        state.advertisements = res.data?.advertisements || [];
        populateBannerAdSelect();
    } catch (err) {
        console.error('Error loading advertisements:', err);
    }
}

function populateBannerAdSelect() {
    const select = document.getElementById('banner-modal-ad-select');
    if (!select) return;

    const currentVal = select.value;
    select.innerHTML = '<option value="">-- اختر الإعلان من القائمة --</option>' + 
        state.advertisements.map(ad => {
            const adId = ad.id || ad._id;
            return `<option value="${adId}">${ad.title} (${ad.location || ad.type || ''}) - [${adId}]</option>`;
        }).join('');

    if (currentVal) select.value = currentVal;
}

function syncBannerAdInput() {
    const select = document.getElementById('banner-modal-ad-select');
    const input = document.getElementById('banner-modal-ad-id');
    if (select && input && select.value) {
        input.value = select.value;
    }
}

const BANNER_PAGE_LABELS = {
    all_services: 'كل الخدمات',
    explore: 'استكشف',
    home: 'الرئيسية',
    search: 'البحث',
    flash_sale: 'عروض الفلاش',
    wishlist: 'المفضلة',
    bookings: 'حجوزاتي',
    profile: 'الحساب',
};

function bannerLinkTypeOf(banner) {
    const stored = String(banner?.linkType || '').toLowerCase();
    if (stored === 'advertisement' || stored === 'page' || stored === 'none') return stored;
    return banner?.advertisementId ? 'advertisement' : 'none';
}

function syncBannerLinkFields() {
    const linkType = document.getElementById('banner-modal-link-type')?.value || 'advertisement';
    const adFields = document.getElementById('banner-modal-ad-fields');
    const pageFields = document.getElementById('banner-modal-page-fields');
    const hint = document.getElementById('banner-modal-link-hint');
    const adInput = document.getElementById('banner-modal-ad-id');

    if (adFields) adFields.classList.toggle('hidden', linkType !== 'advertisement');
    if (pageFields) pageFields.classList.toggle('hidden', linkType !== 'page');
    if (adInput) adInput.required = linkType === 'advertisement';

    if (hint) {
        hint.textContent = linkType === 'page'
            ? 'البانر يفتح صفحة عامة داخل التطبيق مثل كل الخدمات أو استكشف.'
            : linkType === 'none'
                ? 'البانر يظهر بدون أي إجراء عند الضغط، مناسب لإعلانات كوبا العامة.'
                : 'البانر يفتح صفحة الإعلان المختار.';
    }
}

// 3. Banners
async function loadBanners() {
    try {
        const res = await apiFetch('/api/v1/admin/banners');
        state.banners = res.data?.banners || [];
        renderBanners();
    } catch (err) {
        console.error('Error loading banners:', err);
    }
}

function filterBannersByPosition(pos) {
    state.bannerPositionFilter = pos || 'all';
    renderBanners();
}

function renderBanners() {
    const grid = document.getElementById('banners-grid');
    const badge = document.getElementById('badge-banners-count');

    const filteredBanners = state.bannerPositionFilter && state.bannerPositionFilter !== 'all'
        ? state.banners.filter(b => (b.position || 'top') === state.bannerPositionFilter)
        : state.banners;

    if (badge) badge.textContent = `${filteredBanners.length} ${t('bannersTitle')}`;

    if (!grid) return;

    if (filteredBanners.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لا توجد بانرات إعلانية تطابق الموضع المحدد. يمكنك إضافة بانر جديد بالضغط على زر "إضافة بانر".</div>`;
        return;
    }

    grid.innerHTML = filteredBanners.map(banner => {
        const bannerId = banner.id || banner._id;
        const adId = banner.advertisementId;
        const linkType = bannerLinkTypeOf(banner);
        const position = (banner.position || 'top').toLowerCase();
        const imgSrc = banner.image?.startsWith('http') ? banner.image : `/uploads/${banner.image}`;
        
        // Find linked advertisement details if loaded
        const linkedAd = state.advertisements.find(a => (a.id || a._id) === adId);
        const adTitle = linkedAd ? linkedAd.title : 'إعلان مرتبط في التطبيق';
        const pageLabel = BANNER_PAGE_LABELS[banner.targetPage] || banner.targetPage || '';
        const isActive = banner.active !== false;
        const adInactive = linkType === 'advertisement' && linkedAd ? linkedAd.active === false : false;
        const linkSummary = linkType === 'page'
            ? { title: 'الصفحة المفتوحة', value: pageLabel || 'صفحة داخل التطبيق', meta: banner.targetPage || '' }
            : linkType === 'none'
                ? { title: 'إجراء الضغط', value: 'عرض بدون ضغط', meta: 'إعلان كوبا العام' }
                : { title: 'الإعلان المفتوح (advertisementId)', value: adTitle, meta: adId };

        const regionName = typeof banner.region === 'object' && banner.region ? banner.region.name : null;

        const positionBadges = {
            top: {
                badgeClass: 'bg-indigo-600 text-white',
                icon: 'fa-arrow-up',
                label: 'أعلى (Top)',
                textClass: 'text-indigo-600',
            },
            center: {
                badgeClass: 'bg-amber-600 text-white',
                icon: 'fa-arrows-alt-v',
                label: 'منتصف (Center)',
                textClass: 'text-amber-600',
            },
            bottom: {
                badgeClass: 'bg-purple-600 text-white',
                icon: 'fa-arrow-down',
                label: 'أسفل (Bottom)',
                textClass: 'text-purple-600',
            },
        };
        const posInfo = positionBadges[position] || positionBadges.top;

        return `
            <div class="card p-3 bg-white border border-slate-200 hover:border-[#2D4F2E] transition flex flex-col justify-between${isActive && !adInactive ? '' : ' opacity-80'}">
                <div>
                    <div class="h-40 w-full rounded-lg overflow-hidden bg-slate-100 mb-3 relative">
                        <img src="${imgSrc}" alt="Banner" class="w-full h-full object-cover${isActive && !adInactive ? '' : ' grayscale'}" onerror="this.src='https://placehold.co/600x300?text=Banner+Image'">
                        <span class="absolute top-2 start-2 badge ${posInfo.badgeClass} text-[10px] shadow">
                            <i class="fas ${posInfo.icon} me-1"></i> ${posInfo.label}
                        </span>
                        ${regionName ? `<span class="absolute top-2 end-2 badge bg-emerald-700 text-white text-[10px] shadow"><i class="fas fa-map-marker-alt me-1"></i> ${regionName}</span>` : `<span class="absolute top-2 end-2 badge bg-slate-800 text-white text-[10px] shadow">عام للكل</span>`}
                    </div>

                    <div class="space-y-1.5 text-xs">
                        <div class="flex items-center justify-between">
                            <span class="text-slate-400 text-[11px]">معرف البانر (ID):</span>
                            <span class="font-mono text-[11px] text-slate-700 font-bold truncate max-w-[150px]">${bannerId}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-slate-400 text-[11px]">موضع العرض:</span>
                            <span class="font-bold text-[11px] ${posInfo.textClass}">
                                <i class="fas ${posInfo.icon} me-1"></i>${posInfo.label}
                            </span>
                        </div>
                        <div class="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100">
                            <div>
                                <span class="text-slate-500 font-medium block text-[11px]">${linkSummary.title}:</span>
                                <span class="font-bold text-[#2D4F2E] text-xs">${linkSummary.value}</span>
                            </div>
                            <span class="font-mono text-[10px] text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200 truncate max-w-[110px]">${linkSummary.meta}</span>
                        </div>
                        <label class="ad-card-status-row" title="تفعيل أو إيقاف البانر">
                            <span class="ad-card-status-label">${isActive ? 'نشط' : 'معطل'}${adInactive ? ' · الإعلان معطل' : ''}</span>
                            <span class="switch">
                                <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleBannerActive('${bannerId}', this)">
                                <span class="slider"></span>
                            </span>
                        </label>
                    </div>
                </div>

                <div class="flex items-center justify-end gap-1.5 pt-3 mt-3 border-t border-slate-100">
                    <button onclick="openEditBannerModal('${bannerId}')" class="btn-secondary text-xs">
                        <i class="fas fa-edit"></i> ${t('edit')}
                    </button>
                    <button onclick="deleteBanner('${bannerId}')" class="btn-danger text-xs">
                        <i class="fas fa-trash-alt"></i> ${t('delete')}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function toggleBannerActive(bannerId, input) {
    const banner = state.banners.find((item) => String(item.id || item._id) === String(bannerId));
    if (!banner || !input) return;

    const newActive = Boolean(input.checked);
    const previous = banner.active !== false;
    if (newActive === previous) return;

    input.disabled = true;
    banner.active = newActive;

    try {
        await apiFetch(`/api/v1/admin/banners/${bannerId}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        showToast(newActive ? 'تم تفعيل البانر، أصبح معروضاً للعملاء' : 'تم إيقاف البانر، لن يظهر في قوائم التطبيق', 'success');
        renderBanners();
    } catch (err) {
        banner.active = previous;
        input.checked = previous;
    } finally {
        input.disabled = false;
    }
}

function openAddBannerModal() {
    state.editingBannerId = null;
    document.getElementById('banner-modal-title').textContent = t('addBanner');
    document.getElementById('banner-form').reset();
    document.getElementById('banner-modal-preview').innerHTML = '';
    const bannerActiveInput = document.getElementById('banner-modal-active');
    if (bannerActiveInput) bannerActiveInput.checked = true;
    const posSelect = document.getElementById('banner-modal-position');
    if (posSelect) posSelect.value = 'top';
    const linkTypeSelect = document.getElementById('banner-modal-link-type');
    if (linkTypeSelect) linkTypeSelect.value = 'advertisement';
    const pageSelect = document.getElementById('banner-modal-target-page');
    if (pageSelect) pageSelect.value = 'all_services';
    populateBannerAdSelect();
    populateLocationSelects();
    syncBannerLinkFields();
    document.getElementById('banner-modal').classList.add('active');
}

function openEditBannerModal(bannerId) {
    const banner = state.banners.find(b => (b.id || b._id) === bannerId);
    if (!banner) return;

    state.editingBannerId = bannerId;
    document.getElementById('banner-modal-title').textContent = `${t('edit')}: بانر (${bannerId.slice(-6)})`;
    
    populateBannerAdSelect();
    populateLocationSelects();
    const linkType = bannerLinkTypeOf(banner);
    const linkTypeSelect = document.getElementById('banner-modal-link-type');
    if (linkTypeSelect) linkTypeSelect.value = linkType;
    const pageSelect = document.getElementById('banner-modal-target-page');
    if (pageSelect) pageSelect.value = banner.targetPage || 'all_services';
    const select = document.getElementById('banner-modal-ad-select');
    const input = document.getElementById('banner-modal-ad-id');
    const adId = banner.advertisementId || '';
    if (select) select.value = adId;
    if (input) input.value = adId;
    syncBannerLinkFields();

    const posSelect = document.getElementById('banner-modal-position');
    if (posSelect) posSelect.value = banner.position || 'top';

    const citySelect = document.getElementById('banner-modal-city-select');
    if (citySelect) {
        const cityId = typeof banner.city === 'object' && banner.city ? (banner.city.id || banner.city._id) : (banner.city || '');
        citySelect.value = cityId || '';
        onBannerModalCityChange();
    }

    const regSelect = document.getElementById('banner-modal-region-select');
    if (regSelect) {
        const regId = typeof banner.region === 'object' && banner.region ? (banner.region.id || banner.region._id) : (banner.region || '');
        regSelect.value = regId || '';
    }

    const urlInput = document.getElementById('banner-modal-image-url');
    if (banner.image?.startsWith('http')) {
        urlInput.value = banner.image;
    } else {
        urlInput.value = '';
    }

    const preview = document.getElementById('banner-modal-preview');
    const imgSrc = banner.image?.startsWith('http') ? banner.image : `/uploads/${banner.image}`;
    preview.innerHTML = banner.image ? `<img src="${imgSrc}" class="h-24 w-auto rounded border border-slate-300 object-cover mt-2">` : '';

    const bannerActiveInput = document.getElementById('banner-modal-active');
    if (bannerActiveInput) bannerActiveInput.checked = banner.active !== false;

    document.getElementById('banner-modal').classList.add('active');
}

async function handleBannerFormSubmit(e) {
    e.preventDefault();
    const linkType = document.getElementById('banner-modal-link-type')?.value || 'advertisement';
    const advertisementId = document.getElementById('banner-modal-ad-id').value.trim();
    const targetPage = document.getElementById('banner-modal-target-page')?.value || '';
    const city = document.getElementById('banner-modal-city-select')?.value.trim() || '';
    const region = document.getElementById('banner-modal-region-select')?.value.trim() || '';
    const position = document.getElementById('banner-modal-position')?.value || 'top';
    const imageFile = document.getElementById('banner-modal-image-file').files[0];
    const imageUrl = document.getElementById('banner-modal-image-url').value.trim();
    const active = document.getElementById('banner-modal-active')?.checked !== false;

    if (linkType === 'advertisement' && !advertisementId) {
        showToast('يرجى تحديد أو إدخال معرّف الإعلان المرتبط بالبانر (advertisementId)', 'error');
        return;
    }
    if (linkType === 'page' && !targetPage) {
        showToast('يرجى اختيار الصفحة داخل التطبيق التي يفتحها البانر', 'error');
        return;
    }

    const linkPayload = {
        linkType,
        advertisementId: linkType === 'advertisement' ? advertisementId : '',
        targetPage: linkType === 'page' ? targetPage : '',
        position,
        city: city || null,
        region: region || null,
        active,
    };

    let payload;

    if (imageFile) {
        payload = new FormData();
        payload.append('linkType', linkPayload.linkType);
        payload.append('advertisementId', linkPayload.advertisementId);
        payload.append('targetPage', linkPayload.targetPage);
        payload.append('position', position);
        payload.append('active', active);
        if (city) payload.append('city', city);
        if (region) payload.append('region', region);
        payload.append('image', imageFile);
    } else if (imageUrl) {
        payload = JSON.stringify({ ...linkPayload, image: imageUrl });
    } else if (state.editingBannerId) {
        payload = JSON.stringify(linkPayload);
    } else {
        showToast('يرجى اختيار ملف صورة للبانر أو إدخال رابط الصورة المباشر', 'error');
        return;
    }

    try {
        if (state.editingBannerId) {
            await apiFetch(`/api/v1/admin/banners/${state.editingBannerId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث البانر الإعلاني بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/banners', {
                method: 'POST',
                body: payload,
            });
            showToast('تم إنشاء البانر الإعلاني بنجاح', 'success');
        }

        closeModal('banner-modal');
        loadBanners();
    } catch (err) {}
}

async function loadFlashSaleTab() {
    try {
        const [flashRes, adsRes] = await Promise.all([
            apiFetch('/api/v1/admin/flashsale?limit=0'),
            apiFetch('/api/v1/admin/advertisements?limit=0'),
            state.cities?.length ? Promise.resolve() : loadCitiesAndRegions(),
        ]);
        state.flashsale = flashRes.data?.flashsale || [];
        state.advertisements = adsRes.data?.advertisements || state.advertisements;
        populateLocationSelects();
        renderFlashSale(flashRes.total);
    } catch (err) {
        console.error('Error loading flash sale:', err);
    }
}

function prefillFlashSalePlaceFromAd() {
    const adId = document.getElementById('flashsale-ad-select')?.value;
    const ad = state.advertisements.find((item) => String(item.id || item._id) === String(adId));
    const citySelect = document.getElementById('flashsale-city-select');
    const regionSelect = document.getElementById('flashsale-region-select');
    if (!citySelect || !regionSelect) return;
    citySelect.value = ad ? placeIdOf(ad.city) : '';
    onFlashSaleCityChange();
    regionSelect.value = ad ? placeIdOf(ad.region) : '';
}

function populateFlashSaleSelect() {
    const select = document.getElementById('flashsale-ad-select');
    if (!select) return;
    const selectedIds = new Set(state.flashsale.map((deal) => deal.id));
    const available = state.advertisements.filter((ad) => !selectedIds.has(ad.id || ad._id));
    select.innerHTML = '<option value="">اختر إعلاناً من الإعلانات الموجودة</option>' + available.map((ad) => {
        const id = ad.id || ad._id;
        const pricing = ad.pricing || {};
        const base = Number(pricing.basePrice || ad.price || 0);
        const finalPrice = Number(pricing.finalPrice || ad.price || 0);
        const percent = base > finalPrice && base > 0 ? Math.round(((base - finalPrice) / base) * 100) : 0;
        const discountLabel = percent > 0 ? ` — خصم ${percent}%` : '';
        return `<option value="${id}">${ad.title || 'إعلان'}${discountLabel}</option>`;
    }).join('');
}

async function addFlashSaleAd() {
    const select = document.getElementById('flashsale-ad-select');
    const adId = select?.value;
    if (!adId) {
        showToast('اختر إعلاناً من القائمة أولاً', 'error');
        return;
    }

    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify({
                isFlashSale: true,
                flashSaleCity: document.getElementById('flashsale-city-select')?.value || null,
                flashSaleRegion: document.getElementById('flashsale-region-select')?.value || null,
            }),
        });
        showToast('تمت إضافة الإعلان لعروض الفلاش', 'success');
        loadFlashSaleTab();
    } catch (err) {}
}

async function removeFlashSaleAd(adId) {
    if (!confirm('إزالة هذا الإعلان من عروض الفلاش؟ الإعلان نفسه يفضل موجوداً.')) return;

    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify({ isFlashSale: false }),
        });
        showToast('تمت إزالة الإعلان من عروض الفلاش', 'success');
        loadFlashSaleTab();
    } catch (err) {}
}

function renderFlashSale(total) {
    const grid = document.getElementById('flashsale-grid');
    const badge = document.getElementById('badge-flashsale-count');
    const count = Number.isFinite(Number(total)) ? Number(total) : state.flashsale.length;
    if (badge) badge.textContent = `${count} عرض`;
    populateFlashSaleSelect();
    if (!grid) return;

    if (state.flashsale.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لم تختر عروض فلاش بعد. اختر إعلاناً من القائمة أعلاه ليظهر في الصفحة الرئيسية.</div>`;
        return;
    }

    const unitLabels = {
        per_night: '/ ليلة',
        per_hour: '/ ساعة',
        per_day: '/ يوم',
        per_trip: '/ رحلة',
        per_ticket: '/ تذكرة',
        fixed: 'سعر ثابت',
    };

    grid.innerHTML = state.flashsale.map((deal) => {
        const images = Array.isArray(deal.images) ? deal.images.slice(0, 3) : [];
        const cols = images.length <= 1 ? 1 : images.length;
        const cityName = deal.city && typeof deal.city === 'object' ? deal.city.name : '';
        const regionName = deal.region && typeof deal.region === 'object' ? deal.region.name : '';
        const targetCityId = placeIdOf(deal.flashSaleCity);
        const targetRegionId = placeIdOf(deal.flashSaleRegion);
        const targetLabel = placeLabel(deal.flashSaleCity, deal.flashSaleRegion);
        const cityOptions = `<option value="">-- عام لكل المدن --</option>` + state.cities.map((c) => {
            const id = c.id || c._id;
            return `<option value="${id}" ${String(id) === String(targetCityId) ? 'selected' : ''}>${c.name}</option>`;
        }).join('');
        const regionOptions = `<option value="">-- كل المناطق --</option>` + state.regions
            .filter((r) => !targetCityId || String(r.city?._id || r.city?.id || r.city) === String(targetCityId))
            .map((r) => {
                const id = r.id || r._id;
                return `<option value="${id}" ${String(id) === String(targetRegionId) ? 'selected' : ''}>${r.name}</option>`;
            }).join('');
        const unit = unitLabels[deal.pricingUnit] || '';
        const hasDiscount = Number(deal.discountPercent) > 0 && Number(deal.priceBefore) > Number(deal.priceAfter);
        const thumbs = images.length
            ? `<div class="grid gap-1 h-36" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">${images.map((src) => `
                <img src="${src}" alt="${deal.title || ''}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/400x250?text=No+Image'">
            `).join('')}</div>`
            : `<img src="https://placehold.co/400x250?text=No+Image" alt="" class="w-full h-36 object-cover">`;

        return `
            <div class="card p-3 bg-white border border-slate-200 hover:border-rose-300 transition flex flex-col justify-between">
                <div>
                    <div class="rounded-lg overflow-hidden bg-slate-100 mb-3 relative">
                        ${thumbs}
                        ${hasDiscount ? `<span class="absolute top-2 start-2 badge bg-rose-600 text-white text-[10px] shadow"><i class="fas fa-bolt me-1"></i> خصم ${deal.discountPercent}%</span>` : `<span class="absolute top-2 start-2 badge bg-rose-600 text-white text-[10px] shadow"><i class="fas fa-bolt me-1"></i> فلاش</span>`}
                    </div>
                    <div class="font-bold text-slate-900 line-clamp-1 text-sm mb-2">${deal.title || ''}</div>
                    <div>
                        ${hasDiscount ? `<div class="text-[11px] text-slate-400 line-through">${dashboardMoney(deal.priceBefore || 0)}</div>` : ''}
                        <div class="font-black text-[#2D4F2E] text-base">${dashboardMoney(deal.priceAfter || 0)} <span class="text-[10px] text-slate-400 font-medium">${unit}</span></div>
                    </div>
                    ${(cityName || regionName || deal.location) ? `
                        <div class="mt-2 text-[11px] text-slate-500 truncate">
                            <i class="fas fa-map-marker-alt text-rose-500 me-1"></i>
                            ${[cityName, regionName, deal.location].filter(Boolean).join(' · ')}
                        </div>
                    ` : ''}
                    <div class="mt-2 text-[11px] text-slate-600">يظهر في: ${targetLabel}</div>
                    <div class="kuba-form-grid kuba-form-grid-2 mt-2">
                        <select class="form-select text-xs" onchange="updateFlashSalePlace('${deal.id}', this.value, '')">${cityOptions}</select>
                        <select class="form-select text-xs" onchange="updateFlashSalePlace('${deal.id}', '${targetCityId}', this.value)">${regionOptions}</select>
                    </div>
                </div>
                <div class="flex items-center justify-end gap-1.5 pt-3 mt-3 border-t border-slate-100">
                    <button onclick="openFlashSaleAd('${deal.id}')" class="btn-secondary text-xs">
                        <i class="fas fa-edit"></i> ${t('edit')}
                    </button>
                    <button onclick="removeFlashSaleAd('${deal.id}')" class="btn-danger text-xs">
                        <i class="fas fa-times"></i> إزالة
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function updateFlashSalePlace(adId, cityId, regionId) {
    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify({
                flashSaleCity: cityId || null,
                flashSaleRegion: regionId || null,
            }),
        });
        showToast('تم تحديث مكان ظهور عرض الفلاش', 'success');
        loadFlashSaleTab();
    } catch (err) {}
}

async function openFlashSaleAd(adId) {
    let ad = state.advertisements.find((item) => (item.id || item._id) === adId);
    if (!ad) {
        try {
            const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`);
            ad = res.data?.advertisement;
            if (ad) state.advertisements.push(ad);
        } catch (err) {
            return;
        }
    }
    if (!ad) {
        showToast('تعذر فتح الإعلان', 'error');
        return;
    }
    openEditAdvertisementModal(adId);
}

async function deleteBanner(bannerId) {
    if (!confirm(t('confirmDeleteBanner'))) return;

    try {
        await apiFetch(`/api/v1/admin/banners/${bannerId}`, { method: 'DELETE' });
        showToast('تم حذف البانر بنجاح', 'success');
        loadBanners();
    } catch (err) {}
}

// ─── CITIES & REGIONS MANAGEMENT ───────────────────────────────────────────────

function placeId(value) {
    if (!value) return '';
    if (typeof value === 'object') return String(value.id || value._id || '');
    return String(value);
}

function countryNameOfCity(city) {
    if (!city) return '';
    if (city.country && typeof city.country === 'object') {
        return city.country.name || city.country.nameAr || '';
    }
    const country = (state.countries || []).find((item) => placeId(item) === placeId(city.country));
    return country ? (country.name || country.nameAr || '') : '';
}

function citySelectLabel(city) {
    const country = countryNameOfCity(city);
    return country ? `${country} — ${city.name}` : (city.name || '');
}

function citiesForCountry(countryId) {
    if (!countryId) return state.cities || [];
    return (state.cities || []).filter((city) => placeId(city.country) === String(countryId));
}

async function loadCitiesAndRegions() {
    try {
        const [countriesRes, citiesRes, regionsRes] = await Promise.all([
            apiFetch('/api/v1/admin/countries'),
            apiFetch('/api/v1/admin/cities'),
            apiFetch('/api/v1/admin/regions')
        ]);
        state.countries = countriesRes.data?.countries || [];
        state.cities = citiesRes.data?.cities || [];
        state.regions = regionsRes.data?.regions || [];

        renderCountries();
        renderCities();
        renderRegions();
        populateLocationSelects();
        switchLocationSubTab(state.locationSubTab || 'countries');
    } catch (err) {
        console.error('Error loading countries, cities and regions:', err);
    }
}

async function loadRegions() {
    return loadCitiesAndRegions();
}

function switchLocationSubTab(subTab) {
    state.locationSubTab = subTab || 'countries';
    const tabs = [
        { id: 'countries', btn: 'tab-btn-countries', panel: 'subtab-countries-panel' },
        { id: 'cities', btn: 'tab-btn-cities', panel: 'subtab-cities-panel' },
        { id: 'regions', btn: 'tab-btn-regions', panel: 'subtab-regions-panel' },
    ];
    const activeTab = tabs.some((tab) => tab.id === state.locationSubTab) ? state.locationSubTab : 'countries';

    tabs.forEach((tab) => {
        const btn = document.getElementById(tab.btn);
        const panel = document.getElementById(tab.panel);
        const isActive = tab.id === activeTab;
        if (btn) {
            btn.className = isActive
                ? 'location-subtab-btn active px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 bg-[#2D4F2E] text-white shadow-sm cursor-pointer'
                : 'location-subtab-btn px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer';
        }
        if (panel) panel.classList.toggle('hidden', !isActive);
    });
}

function filterCitiesByCountry(countryId) {
    state.selectedCountryFilter = countryId || '';
    const select = document.getElementById('cities-filter-country-select');
    if (select) select.value = countryId || '';
    switchLocationSubTab('cities');
    renderCities();
}

function onCityFilterCountryChanged() {
    state.selectedCountryFilter = document.getElementById('cities-filter-country-select')?.value || '';
    renderCities();
}

function filterRegionsByCity(cityId) {
    state.selectedCityFilter = cityId || '';
    const city = (state.cities || []).find((item) => placeId(item) === String(cityId || ''));
    if (city) state.selectedCountryFilter = placeId(city.country) || state.selectedCountryFilter;
    const countrySelect = document.getElementById('regions-filter-country-select');
    const select = document.getElementById('regions-filter-city-select');
    if (countrySelect && state.selectedCountryFilter) countrySelect.value = state.selectedCountryFilter;
    populateLocationSelects();
    if (select) select.value = cityId || '';
    switchLocationSubTab('regions');
    renderRegions();
}

function onRegionFilterCountryChanged() {
    state.selectedCountryFilter = document.getElementById('regions-filter-country-select')?.value || '';
    state.selectedCityFilter = '';
    populateLocationSelects();
    renderRegions();
}

function onRegionFilterCityChanged() {
    state.selectedCityFilter = document.getElementById('regions-filter-city-select')?.value || '';
    renderRegions();
}

function onRegionModalCountryChange() {
    const countryId = document.getElementById('region-modal-country')?.value || '';
    const citySelect = document.getElementById('region-modal-city');
    if (!citySelect) return;
    const cities = citiesForCountry(countryId);
    citySelect.innerHTML = '<option value="">-- اختر المدينة التابعة لها --</option>' + cities.map((city) => {
        const id = city.id || city._id;
        return `<option value="${id}">${city.name}</option>`;
    }).join('');
}

// Client-side Ray-Casting algorithm for Point-in-Polygon detection
function isPointInsidePolygon(point, polygonPoints) {
    if (!point || !Array.isArray(polygonPoints) || polygonPoints.length < 3) return false;
    const lat = Number(point.latitude !== undefined ? point.latitude : point.lat);
    const lng = Number(point.longitude !== undefined ? point.longitude : point.lng);
    if (isNaN(lat) || isNaN(lng)) return false;

    let inside = false;
    const n = polygonPoints.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
        const p1 = polygonPoints[i];
        const p2 = polygonPoints[j];
        const lat1 = Number(p1.latitude !== undefined ? p1.latitude : p1.lat);
        const lng1 = Number(p1.longitude !== undefined ? p1.longitude : p1.lng);
        const lat2 = Number(p2.latitude !== undefined ? p2.latitude : p2.lat);
        const lng2 = Number(p2.longitude !== undefined ? p2.longitude : p2.lng);
        if (isNaN(lat1) || isNaN(lng1) || isNaN(lat2) || isNaN(lng2)) continue;

        const intersect = ((lng1 > lng) !== (lng2 > lng)) &&
            (lat < ((lat2 - lat1) * (lng - lng1)) / (lng2 - lng1 || 0.0000000001) + lat1);
        if (intersect) inside = !inside;
    }
    return inside;
}

function findRegionForPointClient(lat, lng, regions) {
    if (!regions || !Array.isArray(regions)) return null;
    for (const r of regions) {
        if (r.active !== false && Array.isArray(r.points) && r.points.length >= 3) {
            if (isPointInsidePolygon({ latitude: lat, longitude: lng }, r.points)) {
                return r;
            }
        }
    }
    return null;
}

function findCityForPointClient(lat, lng, cities) {
    if (!cities || !Array.isArray(cities)) return null;
    for (const c of cities) {
        if (c.active !== false && Array.isArray(c.points) && c.points.length >= 3) {
            if (isPointInsidePolygon({ latitude: lat, longitude: lng }, c.points)) {
                return c;
            }
        }
    }
    return null;
}

// ─── COUNTRY ZONE MAP (POLYGONS / GEOFENCES) ──────────────────────────────────
let countryZoneMap = null;
let countryZonePoints = [];
let countryZoneMarkers = [];
let countryZonePolygon = null;
let countryZoneColor = '#2D4F2E';
const COUNTRY_MAP_CENTER = [26.820553, 30.802498];

function createCountryVertexIcon(index) {
    return L.divIcon({
        className: 'kuba-vertex-icon',
        html: `
            <div style="background-color: ${countryZoneColor}; color: white; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid #ffffff; box-shadow: 0 2px 6px rgba(0,0,0,0.35); cursor: grab;">
                ${index}
            </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
    });
}

function initCountryZoneMap() {
    if (typeof L === 'undefined') {
        setMapLoading('country-zone-map', true);
        ensureLeaflet().then(() => initCountryZoneMap()).catch(() => setMapLoading('country-zone-map', false));
        return;
    }
    const container = document.getElementById('country-zone-map');
    if (!container) return;

    if (!countryZoneMap) {
        countryZoneMap = L.map('country-zone-map', {
            center: COUNTRY_MAP_CENTER,
            zoom: 6,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(countryZoneMap);

        countryZoneMap.on('click', (e) => {
            addCountryZonePoint(e.latlng.lat, e.latlng.lng);
        });
    }

    setMapLoading('country-zone-map', false);
    setTimeout(() => {
        if (countryZoneMap) countryZoneMap.invalidateSize();
    }, 80);
}

function addCountryZonePoint(lat, lng) {
    const numLat = Number(Number(lat).toFixed(6));
    const numLng = Number(Number(lng).toFixed(6));
    countryZonePoints.push({ latitude: numLat, longitude: numLng });

    const marker = L.marker([numLat, numLng], {
        draggable: true,
        icon: createCountryVertexIcon(countryZonePoints.length)
    }).addTo(countryZoneMap);

    const pointIndex = countryZonePoints.length - 1;
    marker.on('drag', (ev) => {
        const pos = ev.target.getLatLng();
        countryZonePoints[pointIndex] = {
            latitude: Number(pos.lat.toFixed(6)),
            longitude: Number(pos.lng.toFixed(6))
        };
        redrawCountryZonePolygon();
    });

    countryZoneMarkers.push(marker);
    redrawCountryZonePolygon();
}

function redrawCountryZonePolygon() {
    if (!countryZoneMap) return;

    if (countryZonePolygon) {
        countryZoneMap.removeLayer(countryZonePolygon);
        countryZonePolygon = null;
    }

    countryZoneMarkers.forEach((m, idx) => {
        m.setIcon(createCountryVertexIcon(idx + 1));
    });

    if (countryZonePoints.length >= 3) {
        countryZonePolygon = L.polygon(countryZonePoints.map((p) => [p.latitude, p.longitude]), {
            color: countryZoneColor,
            weight: 3,
            fillColor: countryZoneColor,
            fillOpacity: 0.25,
        }).addTo(countryZoneMap);
    } else if (countryZonePoints.length === 2) {
        countryZonePolygon = L.polyline(countryZonePoints.map((p) => [p.latitude, p.longitude]), {
            color: countryZoneColor,
            weight: 2,
            dashArray: '5, 5'
        }).addTo(countryZoneMap);
    }

    const input = document.getElementById('country-modal-points');
    if (input) input.value = JSON.stringify(countryZonePoints);

    const badge = document.getElementById('country-zone-points-count');
    const text = document.getElementById('country-zone-status-text');
    if (badge) {
        badge.textContent = `${countryZonePoints.length} نقاط`;
        badge.className = countryZonePoints.length >= 3
            ? 'badge badge-success text-[10px]'
            : 'badge bg-slate-200 text-slate-700 text-[10px]';
    }
    if (text) {
        if (countryZonePoints.length === 0) {
            text.textContent = 'انقر على الخريطة لإضافة أول نقطة لحدود الدولة';
        } else if (countryZonePoints.length < 3) {
            text.textContent = `تم وضع ${countryZonePoints.length} نقطة (أضف ${3 - countryZonePoints.length} نقطة إضافية لتشكيل حدود مغلقة)`;
        } else {
            text.textContent = `تم تشكيل حدود الدولة بنجاح (${countryZonePoints.length} نقاط) ✅`;
        }
    }
}

function undoLastCountryZonePoint() {
    if (countryZonePoints.length === 0) return;
    countryZonePoints.pop();
    const marker = countryZoneMarkers.pop();
    if (marker && countryZoneMap) countryZoneMap.removeLayer(marker);
    redrawCountryZonePolygon();
}

function clearCountryZone() {
    countryZonePoints = [];
    if (countryZoneMarkers && countryZoneMap) {
        countryZoneMarkers.forEach((m) => countryZoneMap.removeLayer(m));
    }
    countryZoneMarkers = [];
    if (countryZonePolygon && countryZoneMap) {
        countryZoneMap.removeLayer(countryZonePolygon);
        countryZonePolygon = null;
    }
    redrawCountryZonePolygon();
}

function updateCountryZoneColor() {
    const colorInput = document.getElementById('country-modal-color');
    if (colorInput) {
        countryZoneColor = colorInput.value || '#2D4F2E';
        redrawCountryZonePolygon();
    }
}

function locateMeOnCountryMap() {
    if (!navigator.geolocation) {
        showToast('تحديد الموقع غير مدعوم', 'error');
        return;
    }
    showToast('جاري تحديد موقعك...', 'info');
    navigator.geolocation.getCurrentPosition((pos) => {
        if (countryZoneMap) {
            countryZoneMap.setView([pos.coords.latitude, pos.coords.longitude], 6);
            showToast('تم التوجه إلى موقعك على الخريطة', 'success');
        }
    }, () => {
        showToast('تعذر الحصول على الموقع الجغرافي', 'error');
    });
}

function promptQuickCountryCircleZone() {
    const inputRadius = prompt('أدخل نصف قطر الدائرة بالكيلومتر (مثال: 200):', '200');
    if (!inputRadius) return;
    const radiusKm = parseFloat(inputRadius);
    if (isNaN(radiusKm) || radiusKm <= 0) {
        showToast('يرجى إدخال نصف قطر صحيح', 'error');
        return;
    }

    initCountryZoneMap();
    if (!countryZoneMap) return;

    const center = countryZoneMap.getCenter();
    clearCountryZone();
    const numPoints = 24;
    const earthRadius = 6371;
    for (let i = 0; i < numPoints; i++) {
        const angle = (i * 360 / numPoints) * (Math.PI / 180);
        const dLat = (radiusKm / earthRadius) * (180 / Math.PI);
        const dLng = (radiusKm / (earthRadius * Math.cos(center.lat * Math.PI / 180))) * (180 / Math.PI);
        addCountryZonePoint(center.lat + dLat * Math.cos(angle), center.lng + dLng * Math.sin(angle));
    }
    if (countryZonePolygon) countryZoneMap.fitBounds(countryZonePolygon.getBounds());
    showToast(`تم رسم دائرة بنصف قطر ${radiusKm} كم بنجاح (${numPoints} نقطة)`, 'success');
}

function goToCountryCoordinates() {
    const latInput = document.getElementById('country-nav-latitude');
    const lngInput = document.getElementById('country-nav-longitude');
    if (!latInput || !lngInput) return;
    const parsed = parseCoordsString(`${latInput.value.trim()}, ${lngInput.value.trim()}`)
        || parseCoordsString(latInput.value.trim())
        || parseCoordsString(lngInput.value.trim());
    if (!parsed) {
        showToast('يرجى إدخال خط عرض وطول صحيحين', 'error');
        return;
    }
    latInput.value = parsed.lat;
    lngInput.value = parsed.lng;
    initCountryZoneMap();
    if (countryZoneMap) {
        countryZoneMap.setView([parsed.lat, parsed.lng], 6);
        addMapPulseEffect(countryZoneMap, parsed.lat, parsed.lng);
    }
    showToast(`📍 تم الانتقال لموقع الإحداثيات: ${parsed.lat}, ${parsed.lng}`, 'success');
}

function addCountryPointFromInputs() {
    const latInput = document.getElementById('country-nav-latitude');
    const lngInput = document.getElementById('country-nav-longitude');
    if (!latInput || !lngInput) return;
    const parsed = parseCoordsString(`${latInput.value.trim()}, ${lngInput.value.trim()}`)
        || parseCoordsString(latInput.value.trim())
        || parseCoordsString(lngInput.value.trim());
    if (!parsed) {
        showToast('يرجى إدخال خط عرض وطول صحيحين لإضافة النقطة', 'error');
        return;
    }
    initCountryZoneMap();
    addCountryZonePoint(parsed.lat, parsed.lng);
    if (countryZoneMap) countryZoneMap.setView([parsed.lat, parsed.lng], countryZoneMap.getZoom());
    showToast(`✅ تمت إضافة النقطة (${parsed.lat}, ${parsed.lng}) إلى حدود الدولة`, 'success');
}

function handleCountryCoordPaste(e) {
    const text = (e.clipboardData || window.clipboardData)?.getData('text');
    if (!text) return;
    const parsed = parseCoordsString(text);
    if (!parsed) return;
    e.preventDefault();
    const latInput = document.getElementById('country-nav-latitude');
    const lngInput = document.getElementById('country-nav-longitude');
    if (latInput) latInput.value = parsed.lat;
    if (lngInput) lngInput.value = parsed.lng;
    initCountryZoneMap();
    if (countryZoneMap) {
        countryZoneMap.setView([parsed.lat, parsed.lng], 6);
        addMapPulseEffect(countryZoneMap, parsed.lat, parsed.lng);
    }
    showToast(`📍 تم لصق الإحداثيات والانتقال للموقع: ${parsed.lat}, ${parsed.lng}`, 'success');
}

function focusCountryMap(points, center) {
    initCountryZoneMap();
    if (!countryZoneMap) return;
    countryZoneMap.invalidateSize();
    if (Array.isArray(points) && points.length > 0) {
        points.forEach((p) => addCountryZonePoint(p.latitude, p.longitude));
        if (countryZonePolygon) countryZoneMap.fitBounds(countryZonePolygon.getBounds(), { padding: [25, 25] });
    } else if (center && center.latitude) {
        countryZoneMap.setView([center.latitude, center.longitude], 6);
    } else {
        countryZoneMap.setView(COUNTRY_MAP_CENTER, 6);
    }
}

// ─── CITIES ZONE MAP (POLYGONS / GEOFENCES) ───────────────────────────────────
let cityZoneMap = null;
let cityZonePoints = []; // [{ latitude, longitude }]
let cityZoneMarkers = [];
let cityZonePolygon = null;
let cityZoneColor = '#2D4F2E';

function createCityVertexIcon(index) {
    return L.divIcon({
        className: 'kuba-vertex-icon',
        html: `
            <div style="background-color: ${cityZoneColor}; color: white; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid #ffffff; box-shadow: 0 2px 6px rgba(0,0,0,0.35); cursor: grab;">
                ${index}
            </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
    });
}

function initCityZoneMap() {
    if (typeof L === 'undefined') {
        setMapLoading('city-zone-map', true);
        ensureLeaflet().then(() => initCityZoneMap()).catch(() => setMapLoading('city-zone-map', false));
        return;
    }
    const container = document.getElementById('city-zone-map');
    if (!container) return;

    if (!cityZoneMap) {
        cityZoneMap = L.map('city-zone-map', {
            center: [27.041086, 33.891272],
            zoom: 11,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(cityZoneMap);

        cityZoneMap.on('click', (e) => {
            addCityZonePoint(e.latlng.lat, e.latlng.lng);
        });
    }

    setMapLoading('city-zone-map', false);
    setTimeout(() => {
        if (cityZoneMap) cityZoneMap.invalidateSize();
    }, 80);
}

function addCityZonePoint(lat, lng) {
    const numLat = Number(Number(lat).toFixed(6));
    const numLng = Number(Number(lng).toFixed(6));

    cityZonePoints.push({ latitude: numLat, longitude: numLng });
    const idx = cityZonePoints.length;

    const marker = L.marker([numLat, numLng], {
        draggable: true,
        icon: createCityVertexIcon(idx)
    }).addTo(cityZoneMap);

    const pointIndex = cityZonePoints.length - 1;
    marker.on('drag', (ev) => {
        const pos = ev.target.getLatLng();
        cityZonePoints[pointIndex] = {
            latitude: Number(pos.lat.toFixed(6)),
            longitude: Number(pos.lng.toFixed(6))
        };
        redrawCityZonePolygon();
    });

    cityZoneMarkers.push(marker);
    redrawCityZonePolygon();
}

function redrawCityZonePolygon() {
    if (!cityZoneMap) return;

    if (cityZonePolygon) {
        cityZoneMap.removeLayer(cityZonePolygon);
        cityZonePolygon = null;
    }

    cityZoneMarkers.forEach((m, idx) => {
        m.setIcon(createCityVertexIcon(idx + 1));
    });

    if (cityZonePoints.length >= 3) {
        const latLngs = cityZonePoints.map(p => [p.latitude, p.longitude]);
        cityZonePolygon = L.polygon(latLngs, {
            color: cityZoneColor,
            weight: 3,
            fillColor: cityZoneColor,
            fillOpacity: 0.35,
        }).addTo(cityZoneMap);
    } else if (cityZonePoints.length === 2) {
        const latLngs = cityZonePoints.map(p => [p.latitude, p.longitude]);
        cityZonePolygon = L.polyline(latLngs, {
            color: cityZoneColor,
            weight: 2,
            dashArray: '5, 5'
        }).addTo(cityZoneMap);
    }

    const input = document.getElementById('city-modal-points');
    if (input) input.value = JSON.stringify(cityZonePoints);

    const badge = document.getElementById('city-zone-points-count');
    const text = document.getElementById('city-zone-status-text');

    if (badge) {
        badge.textContent = `${cityZonePoints.length} نقاط`;
        if (cityZonePoints.length >= 3) {
            badge.className = 'badge badge-success text-[10px]';
        } else {
            badge.className = 'badge bg-slate-200 text-slate-700 text-[10px]';
        }
    }

    if (text) {
        if (cityZonePoints.length === 0) {
            text.textContent = 'انقر على الخريطة لإضافة أول نقطة';
        } else if (cityZonePoints.length < 3) {
            text.textContent = `تم وضع ${cityZonePoints.length} نقطة (أضف ${3 - cityZonePoints.length} نقطة إضافية لتشكيل نطاق مغلق)`;
        } else {
            text.textContent = `تم تشكيل نطاق المدينة بنجاح (${cityZonePoints.length} نقاط) ✅`;
        }
    }
}

function undoLastCityZonePoint() {
    if (cityZonePoints.length === 0) return;
    cityZonePoints.pop();
    const marker = cityZoneMarkers.pop();
    if (marker && cityZoneMap) {
        cityZoneMap.removeLayer(marker);
    }
    redrawCityZonePolygon();
}

function clearCityZone() {
    cityZonePoints = [];
    if (cityZoneMarkers && cityZoneMap) {
        cityZoneMarkers.forEach(m => cityZoneMap.removeLayer(m));
    }
    cityZoneMarkers = [];
    if (cityZonePolygon && cityZoneMap) {
        cityZoneMap.removeLayer(cityZonePolygon);
        cityZonePolygon = null;
    }
    redrawCityZonePolygon();
}

function updateCityZoneColor() {
    const colorInput = document.getElementById('city-modal-color');
    if (colorInput) {
        cityZoneColor = colorInput.value || '#2D4F2E';
        redrawCityZonePolygon();
    }
}

function locateMeOnCityMap() {
    if (!navigator.geolocation) {
        showToast('تحديد الموقع غير مدعوم', 'error');
        return;
    }
    showToast('جاري تحديد موقعك...', 'info');
    navigator.geolocation.getCurrentPosition((pos) => {
        if (cityZoneMap) {
            cityZoneMap.setView([pos.coords.latitude, pos.coords.longitude], 12);
            showToast('تم التوجه إلى موقعك على الخريطة', 'success');
        }
    }, () => {
        showToast('تعذر الحصول على الموقع الجغرافي', 'error');
    });
}

function promptQuickCityCircleZone() {
    const inputRadius = prompt('أدخل نصف قطر الدائرة بالكيلومتر (مثال: 15):', '15');
    if (!inputRadius) return;
    const radiusKm = parseFloat(inputRadius);
    if (isNaN(radiusKm) || radiusKm <= 0) {
        showToast('يرجى إدخال نصف قطر صحيح', 'error');
        return;
    }

    initCityZoneMap();
    if (!cityZoneMap) return;

    const center = cityZoneMap.getCenter();
    const centerLat = center.lat;
    const centerLng = center.lng;

    clearCityZone();

    const numPoints = 16;
    const earthRadius = 6371;

    for (let i = 0; i < numPoints; i++) {
        const angle = (i * 360 / numPoints) * (Math.PI / 180);
        const dLat = (radiusKm / earthRadius) * (180 / Math.PI);
        const dLng = (radiusKm / (earthRadius * Math.cos(centerLat * Math.PI / 180))) * (180 / Math.PI);
        const lat = centerLat + dLat * Math.cos(angle);
        const lng = centerLng + dLng * Math.sin(angle);
        addCityZonePoint(lat, lng);
    }

    if (cityZonePolygon) {
        cityZoneMap.fitBounds(cityZonePolygon.getBounds());
    }
    showToast(`تم رسم دائرة بنصف قطر ${radiusKm} كم بنجاح (${numPoints} نقطة)`, 'success');
}

function goToCityCoordinates() {
    const latInput = document.getElementById('city-nav-latitude');
    const lngInput = document.getElementById('city-nav-longitude');
    if (!latInput || !lngInput) return;

    let latVal = latInput.value.trim();
    let lngVal = lngInput.value.trim();

    const parsed = parseCoordsString(`${latVal}, ${lngVal}`)
        || parseCoordsString(latVal)
        || parseCoordsString(lngVal);
    if (parsed) {
        latInput.value = parsed.lat;
        lngInput.value = parsed.lng;
        initCityZoneMap();
        if (cityZoneMap) {
            cityZoneMap.setView([parsed.lat, parsed.lng], 16);
            addMapPulseEffect(cityZoneMap, parsed.lat, parsed.lng);
        }
        showToast(`📍 تم الانتقال لموقع الإحداثيات: ${parsed.lat}, ${parsed.lng}`, 'success');
    } else {
        showToast('يرجى إدخال خط عرض وطول صحيحين', 'error');
    }
}

function addCityPointFromInputs() {
    const latInput = document.getElementById('city-nav-latitude');
    const lngInput = document.getElementById('city-nav-longitude');
    if (!latInput || !lngInput) return;

    let latVal = latInput.value.trim();
    let lngVal = lngInput.value.trim();

    const parsed = parseCoordsString(`${latVal}, ${lngVal}`) || parseCoordsString(latVal) || parseCoordsString(lngVal);
    if (parsed) {
        initCityZoneMap();
        addCityZonePoint(parsed.lat, parsed.lng);
        if (cityZoneMap) {
            cityZoneMap.setView([parsed.lat, parsed.lng], cityZoneMap.getZoom());
        }
        showToast(`✅ تمت إضافة النقطة (${parsed.lat}, ${parsed.lng}) إلى نطاق المدينة`, 'success');
    } else {
        showToast('يرجى إدخال خط عرض وطول صحيحين لإضافة النقطة', 'error');
    }
}

// ─── REGION ZONE MAP (POLYGONS / GEOFENCES) ────────────────────────────────────
let regionZoneMap = null;
let regionZonePoints = []; // [{ latitude, longitude }]
let regionZoneMarkers = [];
let regionZonePolygon = null;
let regionZoneColor = '#2D4F2E';

let regionPreviewMapInstance = null;
let regionPreviewPolygon = null;
let regionPreviewMarkers = [];

function createVertexIcon(index) {
    return L.divIcon({
        className: 'kuba-vertex-icon',
        html: `
            <div style="background-color: ${regionZoneColor}; color: white; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid #ffffff; box-shadow: 0 2px 6px rgba(0,0,0,0.35); cursor: grab;">
                ${index}
            </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
    });
}

function initRegionZoneMap() {
    if (typeof L === 'undefined') {
        setMapLoading('region-zone-map', true);
        ensureLeaflet().then(() => initRegionZoneMap()).catch(() => setMapLoading('region-zone-map', false));
        return;
    }
    const container = document.getElementById('region-zone-map');
    if (!container) return;

    if (!regionZoneMap) {
        regionZoneMap = L.map('region-zone-map', {
            center: [27.041086, 33.891272],
            zoom: 12,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(regionZoneMap);

        regionZoneMap.on('click', (e) => {
            addRegionZonePoint(e.latlng.lat, e.latlng.lng);
        });
    }

    setMapLoading('region-zone-map', false);
    setTimeout(() => {
        if (regionZoneMap) regionZoneMap.invalidateSize();
    }, 80);
}

function addRegionZonePoint(lat, lng) {
    const numLat = Number(Number(lat).toFixed(6));
    const numLng = Number(Number(lng).toFixed(6));

    regionZonePoints.push({ latitude: numLat, longitude: numLng });
    const idx = regionZonePoints.length;

    const marker = L.marker([numLat, numLng], {
        draggable: true,
        icon: createVertexIcon(idx)
    }).addTo(regionZoneMap);

    const pointIndex = regionZonePoints.length - 1;
    marker.on('drag', (ev) => {
        const pos = ev.target.getLatLng();
        regionZonePoints[pointIndex] = {
            latitude: Number(pos.lat.toFixed(6)),
            longitude: Number(pos.lng.toFixed(6))
        };
        redrawRegionZonePolygon();
    });

    regionZoneMarkers.push(marker);
    redrawRegionZonePolygon();
}

function redrawRegionZonePolygon() {
    if (!regionZoneMap) return;

    if (regionZonePolygon) {
        regionZoneMap.removeLayer(regionZonePolygon);
        regionZonePolygon = null;
    }

    regionZoneMarkers.forEach((m, idx) => {
        m.setIcon(createVertexIcon(idx + 1));
    });

    if (regionZonePoints.length >= 3) {
        const latLngs = regionZonePoints.map(p => [p.latitude, p.longitude]);
        regionZonePolygon = L.polygon(latLngs, {
            color: regionZoneColor,
            weight: 3,
            fillColor: regionZoneColor,
            fillOpacity: 0.35,
        }).addTo(regionZoneMap);
    } else if (regionZonePoints.length === 2) {
        const latLngs = regionZonePoints.map(p => [p.latitude, p.longitude]);
        regionZonePolygon = L.polyline(latLngs, {
            color: regionZoneColor,
            weight: 2,
            dashArray: '5, 5'
        }).addTo(regionZoneMap);
    }

    const input = document.getElementById('region-modal-points');
    if (input) input.value = JSON.stringify(regionZonePoints);

    const badge = document.getElementById('region-zone-points-count');
    const text = document.getElementById('region-zone-status-text');

    if (badge) {
        badge.textContent = `${regionZonePoints.length} نقاط`;
        if (regionZonePoints.length >= 3) {
            badge.className = 'badge badge-success text-[10px]';
        } else {
            badge.className = 'badge bg-slate-200 text-slate-700 text-[10px]';
        }
    }

    if (text) {
        if (regionZonePoints.length === 0) {
            text.textContent = 'انقر على الخريطة لإضافة أول نقطة';
        } else if (regionZonePoints.length < 3) {
            text.textContent = `تم وضع ${regionZonePoints.length} نقطة (أضف ${3 - regionZonePoints.length} نقطة إضافية لتشكيل نطاق مغلق)`;
        } else {
            text.textContent = `تم تشكيل نطاق المنطقة بنجاح (${regionZonePoints.length} نقاط) ✅`;
        }
    }
}

function undoLastRegionZonePoint() {
    if (regionZonePoints.length === 0) return;
    regionZonePoints.pop();
    const marker = regionZoneMarkers.pop();
    if (marker && regionZoneMap) {
        regionZoneMap.removeLayer(marker);
    }
    redrawRegionZonePolygon();
}

function clearRegionZone() {
    regionZonePoints = [];
    if (regionZoneMarkers && regionZoneMap) {
        regionZoneMarkers.forEach(m => regionZoneMap.removeLayer(m));
    }
    regionZoneMarkers = [];
    if (regionZonePolygon && regionZoneMap) {
        regionZoneMap.removeLayer(regionZonePolygon);
        regionZonePolygon = null;
    }
    redrawRegionZonePolygon();
}

function updateRegionZoneColor() {
    const colorInput = document.getElementById('region-modal-color');
    if (colorInput) {
        regionZoneColor = colorInput.value || '#2D4F2E';
        redrawRegionZonePolygon();
    }
}

function locateMeOnRegionMap() {
    if (!navigator.geolocation) {
        showToast('تحديد الموقع غير مدعوم', 'error');
        return;
    }
    showToast('جاري تحديد موقعك...', 'info');
    navigator.geolocation.getCurrentPosition((pos) => {
        if (regionZoneMap) {
            regionZoneMap.setView([pos.coords.latitude, pos.coords.longitude], 12);
            showToast('تم التوجه إلى موقعك على الخريطة', 'success');
        }
    }, () => {
        showToast('تعذر الحصول على الموقع الجغرافي', 'error');
    });
}

function promptQuickCircleZone() {
    const inputRadius = prompt('أدخل نصف قطر الدائرة بالكيلومتر (مثال: 15):', '15');
    if (!inputRadius) return;
    const radiusKm = parseFloat(inputRadius);
    if (isNaN(radiusKm) || radiusKm <= 0) {
        showToast('يرجى إدخال نصف قطر صحيح', 'error');
        return;
    }

    initRegionZoneMap();
    if (!regionZoneMap) return;

    const center = regionZoneMap.getCenter();
    const centerLat = center.lat;
    const centerLng = center.lng;

    clearRegionZone();

    const numPoints = 16;
    const earthRadius = 6371;

    for (let i = 0; i < numPoints; i++) {
        const angle = (i * 360 / numPoints) * (Math.PI / 180);
        const dLat = (radiusKm / earthRadius) * (180 / Math.PI);
        const dLng = (radiusKm / (earthRadius * Math.cos(centerLat * Math.PI / 180))) * (180 / Math.PI);
        const lat = centerLat + dLat * Math.cos(angle);
        const lng = centerLng + dLng * Math.sin(angle);
        addRegionZonePoint(lat, lng);
    }

    if (regionZonePolygon) {
        regionZoneMap.fitBounds(regionZonePolygon.getBounds());
    }
    showToast(`تم رسم دائرة بنصف قطر ${radiusKm} كم بنجاح (${numPoints} نقطة)`, 'success');
}

async function openZonePreviewModal(type, id) {
    const isCountry = type === 'country';
    const isCity = type === 'city';
    const item = isCountry
        ? (state.countries || []).find((c) => placeId(c) === String(id))
        : isCity
            ? state.cities.find(c => (c.id || c._id) === id)
            : state.regions.find(r => (r.id || r._id) === id);

    if (!item) return;

    const titlePrefix = isCountry ? 'حدود دولة' : (isCity ? 'نطاق مدينة' : 'نطاق منطقة');
    document.getElementById('region-zone-preview-title').textContent = `${titlePrefix}: ${item.name}`;
    document.getElementById('region-zone-preview-modal').classList.add('active');

    setTimeout(async () => {
        if (typeof L === 'undefined') {
            try { await ensureLeaflet(); } catch (_) { return; }
        }
        const container = document.getElementById('region-zone-preview-map');
        if (!container) return;

        if (!regionPreviewMapInstance) {
            regionPreviewMapInstance = L.map('region-zone-preview-map', {
                center: [27.041086, 33.891272],
                zoom: 12,
                scrollWheelZoom: true,
            });

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenStreetMap contributors',
            }).addTo(regionPreviewMapInstance);
        }

        regionPreviewMapInstance.invalidateSize();

        if (regionPreviewPolygon) {
            regionPreviewMapInstance.removeLayer(regionPreviewPolygon);
            regionPreviewPolygon = null;
        }
        regionPreviewMarkers.forEach(m => regionPreviewMapInstance.removeLayer(m));
        regionPreviewMarkers = [];

        const points = item.points || [];
        if (points.length >= 3) {
            const latLngs = points.map(p => [p.latitude, p.longitude]);
            regionPreviewPolygon = L.polygon(latLngs, {
                color: item.color || '#2D4F2E',
                weight: 3,
                fillColor: item.color || '#2D4F2E',
                fillOpacity: 0.25,
            }).addTo(regionPreviewMapInstance);

            regionPreviewMapInstance.fitBounds(regionPreviewPolygon.getBounds(), { padding: [25, 25] });
        } else if (item.center && item.center.latitude) {
            regionPreviewMapInstance.setView([item.center.latitude, item.center.longitude], isCountry ? 6 : 12);
        } else if (isCountry) {
            regionPreviewMapInstance.setView(COUNTRY_MAP_CENTER, 6);
        }

        if (isCountry) {
            const childCities = (state.cities || []).filter((city) => placeId(city.country) === String(id));
            childCities.forEach((city) => {
                if (Array.isArray(city.points) && city.points.length >= 3) {
                    const cityPoly = L.polygon(city.points.map((p) => [p.latitude, p.longitude]), {
                        color: city.color || '#C5A880',
                        weight: 2,
                        dashArray: '3, 3',
                        fillColor: city.color || '#C5A880',
                        fillOpacity: 0.35,
                    }).addTo(regionPreviewMapInstance);
                    cityPoly.bindTooltip(`<b>مدينة: ${city.name}</b>`, { sticky: true });
                    regionPreviewMarkers.push(cityPoly);
                }
            });
        }

        // If previewing a city, also display sub-regions boundaries inside it
        if (isCity) {
            const subRegions = state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === id);
            subRegions.forEach(sr => {
                if (Array.isArray(sr.points) && sr.points.length >= 3) {
                    const srLatLngs = sr.points.map(p => [p.latitude, p.longitude]);
                    const srPoly = L.polygon(srLatLngs, {
                        color: sr.color || '#C5A880',
                        weight: 2,
                        dashArray: '3, 3',
                        fillColor: sr.color || '#C5A880',
                        fillOpacity: 0.35,
                    }).addTo(regionPreviewMapInstance);
                    srPoly.bindTooltip(`<b>منطقة: ${sr.name}</b>`, { sticky: true });
                    regionPreviewMarkers.push(srPoly);
                }
            });
        }

        try {
            const endpoint = isCountry
                ? '/api/v1/admin/advertisements?limit=0'
                : isCity
                    ? `/api/v1/admin/advertisements?city=${id}`
                    : `/api/v1/admin/advertisements?region=${id}`;
            const res = await apiFetch(endpoint, { silent: true });
            let ads = res?.data?.advertisements || [];
            if (isCountry) {
                const cityIds = new Set((state.cities || []).filter((city) => placeId(city.country) === String(id)).map((city) => placeId(city)));
                ads = ads.filter((ad) => cityIds.has(placeId(ad.city)));
            }
            document.getElementById('region-zone-preview-ads-count').textContent = `${ads.length} إعلان مرتبط بالنطاق`;

            ads.forEach(ad => {
                if (ad.latitude && ad.longitude) {
                    const pin = L.marker([ad.latitude, ad.longitude], {
                        icon: getAdMarkerIcon() || undefined
                    }).addTo(regionPreviewMapInstance);
                    pin.bindPopup(`<b>${ad.title}</b><br>${ad.location || ''}<br>${dashboardMoney(ad.price || 0)}`);
                    regionPreviewMarkers.push(pin);
                }
            });
        } catch (_) {}
    }, 250);
}

function openRegionZonePreviewModal(regionId) {
    return openZonePreviewModal('region', regionId);
}

function renderCountries() {
    const grid = document.getElementById('countries-grid');
    const badge = document.getElementById('badge-countries-count');
    const countries = state.countries || [];
    if (badge) badge.textContent = `${countries.length} دولة`;
    if (!grid) return;

    if (countries.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لا توجد دول مضافة حالياً. اضغط "إضافة دولة جديدة" لإضافة أول دولة.</div>`;
        return;
    }

    grid.innerHTML = countries.map((country) => {
        const countryId = country.id || country._id;
        const imgSrc = country.image?.startsWith('http') ? country.image : (country.image ? `/uploads/${country.image}` : '');
        const isActive = country.active !== false;
        const cityCount = (state.cities || []).filter((city) => placeId(city.country) === String(countryId)).length;
        const regionCount = (state.regions || []).filter((region) => {
            const city = (state.cities || []).find((item) => placeId(item) === placeId(region.city));
            return city && placeId(city.country) === String(countryId);
        }).length;

        return `
            <div class="card p-3 bg-white border border-slate-200 hover:border-[#2D4F2E] transition group relative flex flex-col justify-between">
                <div>
                    <div class="h-28 w-full rounded-lg overflow-hidden bg-slate-100 mb-2 relative flex items-center justify-center">
                        ${imgSrc
                            ? `<img src="${imgSrc}" alt="${country.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.replaceWith(Object.assign(document.createElement('i'), { className: 'fas fa-flag text-slate-300 text-2xl' }))">`
                            : `<i class="fas fa-flag text-slate-300 text-2xl"></i>`}
                        <span class="absolute top-2 start-2 badge ${isActive ? 'badge-success' : 'badge-danger'} text-[10px] shadow">
                            ${isActive ? 'نشطة' : 'معطلة'}
                        </span>
                    </div>
                    <div class="font-bold text-slate-900 text-sm mb-1 flex items-center justify-between">
                        <span class="flex items-center gap-1">
                            <i class="fas fa-globe text-[#2D4F2E] text-xs"></i>
                            <span>${country.name}</span>
                        </span>
                        <span class="text-[10px] text-slate-400 font-mono">${country.code || ''} #${country.order || 0}</span>
                    </div>
                    <div class="text-[11px] text-slate-500">${cityCount} مدينة · ${regionCount} منطقة</div>
                    <div class="mt-1 flex items-center justify-between">
                        ${Array.isArray(country.points) && country.points.length >= 3
                            ? `<button type="button" onclick="openZonePreviewModal('country', '${countryId}')" class="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full hover:bg-emerald-100 transition flex items-center gap-1 cursor-pointer"><i class="fas fa-draw-polygon text-emerald-600"></i><span>حدود محددة (${country.points.length} نقاط)</span></button>`
                            : `<span class="text-[10px] bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full">بدون حدود</span>`}
                        <span class="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block shadow-sm" style="background-color: ${country.color || '#2D4F2E'}" title="لون الحدود"></span>
                    </div>
                    <div class="text-[10px] text-slate-400 font-mono truncate mt-1" title="ID: ${countryId}">ID: ${countryId}</div>
                </div>
                <div class="space-y-2 pt-3 mt-2 border-t border-slate-100">
                    <button type="button" onclick="filterCitiesByCountry('${countryId}')" class="w-full text-xs py-1.5 px-2 bg-[#eaf1ea] hover:bg-[#d8e7d8] text-[#2D4F2E] rounded-lg transition font-medium flex items-center justify-center gap-1.5 cursor-pointer">
                        <i class="fas fa-city"></i>
                        <span>عرض مدن الدولة (${cityCount})</span>
                    </button>
                    <div class="flex items-center justify-end gap-1.5">
                        <button type="button" onclick="openAddCityModal('${countryId}')" class="icon-btn" title="إضافة مدينة داخل هذه الدولة">
                            <i class="fas fa-plus"></i>
                        </button>
                        ${Array.isArray(country.points) && country.points.length >= 3 ? `
                            <button onclick="openZonePreviewModal('country', '${countryId}')" class="icon-btn" title="عرض حدود الدولة على الخريطة">
                                <i class="fas fa-map-marked-alt"></i>
                            </button>
                        ` : ''}
                        <button onclick="openEditCountryModal('${countryId}')" class="icon-btn" title="${t('edit')}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteCountry('${countryId}')" class="icon-btn danger" title="${t('delete')}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderCities() {
    const grid = document.getElementById('cities-grid');
    const badge = document.getElementById('badge-cities-count');
    const filterCountryId = document.getElementById('cities-filter-country-select')?.value || state.selectedCountryFilter || '';
    const visibleCities = filterCountryId
        ? (state.cities || []).filter((city) => placeId(city.country) === String(filterCountryId))
        : (state.cities || []);
    if (badge) badge.textContent = `${visibleCities.length} مدينة`;

    if (!grid) return;

    if (visibleCities.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لا توجد مدن مضافة${filterCountryId ? ' لهذه الدولة' : ''}. يمكنك إضافة مدينة جديدة بالضغط على زر "إضافة مدينة".</div>`;
        return;
    }

    grid.innerHTML = visibleCities.map(city => {
        const cityId = city.id || city._id;
        const imgSrc = city.image?.startsWith('http') ? city.image : (city.image ? `/uploads/${city.image}` : 'https://placehold.co/400x250?text=City+Image');
        const isActive = city.active !== false;
        const hasZone = Array.isArray(city.points) && city.points.length >= 3;
        const countryName = countryNameOfCity(city);

        // Sub-regions count
        const subRegions = state.regions.filter(r => {
            const rCityId = r.city ? (r.city._id || r.city.id || r.city) : null;
            return rCityId === cityId;
        });

        const zoneBadge = hasZone ? `
            <button type="button" onclick="openZonePreviewModal('city', '${cityId}')" class="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full hover:bg-emerald-100 transition flex items-center gap-1 cursor-pointer" title="عرض نطاق المدينة">
                <i class="fas fa-draw-polygon text-emerald-600"></i>
                <span>Zone محددة (${city.points.length} نقاط)</span>
            </button>
        ` : `
            <span class="text-[10px] bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full">بدون نطاق</span>
        `;

        return `
            <div class="card p-3 bg-white border border-slate-200 hover:border-[#2D4F2E] transition group relative flex flex-col justify-between">
                <div>
                    <div class="h-32 w-full rounded-lg overflow-hidden bg-slate-100 mb-2 relative">
                        <img src="${imgSrc}" alt="${city.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.src='https://placehold.co/400x250?text=City+Image'">
                        <span class="absolute top-2 start-2 badge ${isActive ? 'badge-success' : 'badge-danger'} text-[10px] shadow">
                            ${isActive ? 'نشطة' : 'معطلة'}
                        </span>
                        <span class="absolute bottom-2 start-2 bg-slate-900/80 backdrop-blur text-white text-[10px] px-2 py-0.5 rounded-md font-bold shadow flex items-center gap-1">
                            <i class="fas fa-map-location-dot text-amber-400"></i>
                            <span>${subRegions.length} مناطق تابعة</span>
                        </span>
                    </div>
                    <div class="font-bold text-slate-900 text-sm mb-1 flex items-center justify-between">
                        <span class="flex items-center gap-1">
                            <i class="fas fa-city text-[#2D4F2E] text-xs"></i>
                            <span>${city.name}</span>
                        </span>
                        <span class="text-[10px] text-slate-400 font-mono">#${city.order || 0}</span>
                    </div>
                    <div class="text-[11px] text-slate-500 mb-1">${countryName || 'بدون دولة'}</div>
                    <div class="mt-1 flex items-center justify-between">
                        ${zoneBadge}
                        <span class="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block shadow-sm" style="background-color: ${city.color || '#2D4F2E'}" title="لون النطاق"></span>
                    </div>
                    <div class="text-[10px] text-slate-400 font-mono truncate mt-1" title="ID: ${cityId}">ID: ${cityId}</div>
                </div>

                <div class="space-y-2 pt-3 mt-2 border-t border-slate-100">
                    <button type="button" onclick="filterRegionsByCity('${cityId}')" class="w-full text-xs py-1.5 px-2 bg-[#eaf1ea] hover:bg-[#d8e7d8] text-[#2D4F2E] rounded-lg transition font-medium flex items-center justify-center gap-1.5 cursor-pointer" title="عرض المناطق التابعة لمدينة ${city.name}">
                        <i class="fas fa-map-location-dot"></i>
                        <span>عرض مناطق المدينة (${subRegions.length})</span>
                    </button>
                    <div class="flex items-center justify-end gap-1.5">
                        <button type="button" onclick="openAddRegionModal('${cityId}')" class="icon-btn" title="إضافة منطقة داخل هذه المدينة">
                            <i class="fas fa-plus"></i>
                        </button>
                        ${hasZone ? `
                            <button onclick="openZonePreviewModal('city', '${cityId}')" class="icon-btn" title="عرض النطاق على الخريطة">
                                <i class="fas fa-map-marked-alt"></i>
                            </button>
                        ` : ''}
                        <button onclick="openEditCityModal('${cityId}')" class="icon-btn" title="${t('edit')}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteCity('${cityId}')" class="icon-btn danger" title="${t('delete')}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderRegions() {
    const grid = document.getElementById('regions-grid');
    const badge = document.getElementById('badge-regions-count');

    const filterCountryId = document.getElementById('regions-filter-country-select')?.value || state.selectedCountryFilter || '';
    const filterCityId = document.getElementById('regions-filter-city-select')?.value || state.selectedCityFilter || '';

    const filteredRegions = (state.regions || []).filter((r) => {
        const parentCityId = placeId(r.city);
        if (filterCityId && parentCityId !== filterCityId) return false;
        if (filterCountryId) {
            const parentCity = (state.cities || []).find((city) => placeId(city) === parentCityId);
            if (!parentCity || placeId(parentCity.country) !== String(filterCountryId)) return false;
        }
        return true;
    });

    if (badge) badge.textContent = `${filteredRegions.length} منطقة`;

    if (!grid) return;

    if (filteredRegions.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لا توجد مناطق مضافة${filterCityId ? ' لهذه المدينة' : ''}. اضغط على "إضافة منطقة جديدة" لإضافة أول منطقة.</div>`;
        return;
    }

    grid.innerHTML = filteredRegions.map(region => {
        const regId = region.id || region._id;
        const isActive = region.active !== false;
        const hasZone = Array.isArray(region.points) && region.points.length >= 3;

        // Parent city lookup
        const parentCityId = region.city ? (region.city._id || region.city.id || region.city) : null;
        const parentCity = parentCityId ? state.cities.find(c => (c.id || c._id) === parentCityId) : null;
        const parentCityName = parentCity ? parentCity.name : (region.city?.name || 'بدون مدينة');
        const parentCountryName = parentCity ? countryNameOfCity(parentCity) : (region.city?.country?.name || '');
        const regionImgSrc = resolveRegionImageSrc(region.image);

        const zoneBadge = hasZone ? `
            <button type="button" onclick="openZonePreviewModal('region', '${regId}')" class="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full hover:bg-emerald-100 transition flex items-center gap-1 cursor-pointer" title="عرض نطاق المنطقة والإعلانات الواقعة داخله">
                <i class="fas fa-draw-polygon text-emerald-600"></i>
                <span>Zone محددة (${region.points.length} نقاط)</span>
            </button>
        ` : `
            <span class="text-[10px] bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full">بدون نطاق</span>
        `;

        return `
            <div class="card p-4 bg-white border border-slate-200 hover:border-[#2D4F2E] hover:shadow-sm transition group relative flex flex-col justify-between rounded-xl">
                <div>
                    <div class="h-28 w-full rounded-lg overflow-hidden bg-slate-100 mb-3 flex items-center justify-center">
                        ${regionImgSrc
                            ? `<img src="${regionImgSrc}" alt="${region.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.replaceWith(Object.assign(document.createElement('i'), { className: 'fas fa-image text-slate-300 text-2xl' }))">`
                            : `<i class="fas fa-image text-slate-300 text-2xl" title="لا توجد صورة"></i>`}
                    </div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#2D4F2E]/10 text-[#2D4F2E] border border-[#2D4F2E]/20">
                            <i class="fas fa-city text-[#2D4F2E]"></i>
                            <span>${parentCountryName ? `${parentCountryName} — ${parentCityName}` : parentCityName}</span>
                        </span>
                        <span class="badge ${isActive ? 'badge-success' : 'badge-danger'} text-[10px]">
                            ${isActive ? 'نشطة' : 'معطلة'}
                        </span>
                    </div>
                    <div class="font-bold text-slate-900 text-sm mb-1.5 flex items-center justify-between">
                        <span>${region.name}</span>
                        <span class="text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded">#${region.order || 0}</span>
                    </div>
                    <div class="mt-2 flex items-center justify-between gap-2">
                        ${zoneBadge}
                        <div class="flex items-center gap-1.5">
                            <span class="text-[10px] text-slate-400">اللون:</span>
                            <span class="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block shadow-sm" style="background-color: ${region.color || '#2D4F2E'}" title="لون النطاق"></span>
                        </div>
                    </div>
                    <div class="text-[10px] text-slate-400 font-mono truncate mt-2.5 pt-2 border-t border-slate-100" title="ID: ${regId}">ID: ${regId}</div>
                </div>
                <div class="flex items-center justify-end gap-1.5 pt-3 mt-2 border-t border-slate-100">
                    ${hasZone ? `
                        <button onclick="openZonePreviewModal('region', '${regId}')" class="icon-btn" title="عرض النطاق على الخريطة">
                            <i class="fas fa-map-marked-alt"></i>
                        </button>
                    ` : ''}
                    <button onclick="openEditRegionModal('${regId}')" class="icon-btn" title="${t('edit')}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteRegion('${regId}')" class="icon-btn danger" title="${t('delete')}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ─── CITY MODAL (ADD / EDIT) ──────────────────────────────────────────────────
function fillCountrySelect(selectId, selectedId, placeholder) {
    const select = document.getElementById(selectId);
    if (!select) return;
    const current = selectedId || select.value || '';
    select.innerHTML = `<option value="">${placeholder || '-- اختر الدولة --'}</option>` + (state.countries || []).map((country) => {
        const id = country.id || country._id;
        return `<option value="${id}">${country.name}${country.code ? ` (${country.code})` : ''}</option>`;
    }).join('');
    if (current) select.value = current;
}

function openAddCountryModal() {
    exitMapFullscreen();
    state.editingCountryId = null;
    document.getElementById('country-modal-title').textContent = 'إضافة دولة جديدة';
    document.getElementById('country-form').reset();
    document.getElementById('country-modal-active').checked = true;
    document.getElementById('country-modal-order').value = (state.countries || []).length;
    document.getElementById('country-modal-preview').innerHTML = '';
    document.getElementById('country-modal-color').value = '#2D4F2E';
    countryZoneColor = '#2D4F2E';
    clearCountryZone();
    setTimeout(() => focusCountryMap(), 250);
    document.getElementById('country-modal').classList.add('active');
}

async function openEditCountryModal(countryId) {
    exitMapFullscreen();
    const country = (state.countries || []).find((item) => placeId(item) === String(countryId));
    if (!country) return;
    const pair = await fetchLangPair('/api/v1/admin/countries', (res) => findRecord(res.data?.countries, countryId));
    state.editingCountryId = countryId;
    document.getElementById('country-modal-title').textContent = `تعديل الدولة: ${pair.ar.name || pair.en.name || country.name}`;
    document.getElementById('country-modal-name').value = pair.en.name || '';
    document.getElementById('country-modal-name-ar').value = pair.ar.name || '';
    document.getElementById('country-modal-code').value = country.code || '';
    document.getElementById('country-modal-order').value = country.order || 0;
    document.getElementById('country-modal-active').checked = country.active !== false;
    const urlInput = document.getElementById('country-modal-image-url');
    urlInput.value = country.image?.startsWith('http') ? country.image : '';
    const preview = document.getElementById('country-modal-preview');
    const imgSrc = country.image?.startsWith('http') ? country.image : (country.image ? `/uploads/${country.image}` : '');
    preview.innerHTML = imgSrc ? `<img src="${imgSrc}" class="h-20 w-auto rounded border border-slate-300 object-cover mt-2">` : '';
    countryZoneColor = country.color || '#2D4F2E';
    document.getElementById('country-modal-color').value = countryZoneColor;
    clearCountryZone();
    setTimeout(() => focusCountryMap(country.points, country.center), 250);
    document.getElementById('country-modal').classList.add('active');
}

async function handleCountryFormSubmit(e) {
    e.preventDefault();
    const nameAr = document.getElementById('country-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('country-modal-name').value, { required: true });
    if (name == null) return;
    const code = document.getElementById('country-modal-code').value.trim();
    const order = document.getElementById('country-modal-order').value || 0;
    const active = document.getElementById('country-modal-active').checked;
    const imageFile = document.getElementById('country-modal-image-file').files[0];
    const imageUrl = document.getElementById('country-modal-image-url').value.trim();
    const pointsStr = document.getElementById('country-modal-points').value || '[]';
    const color = document.getElementById('country-modal-color').value || '#2D4F2E';

    let payload;
    if (imageFile) {
        payload = new FormData();
        payload.append('name', name);
        payload.append('nameAr', nameAr);
        payload.append('code', code);
        payload.append('order', order);
        payload.append('active', active);
        payload.append('points', pointsStr);
        payload.append('color', color);
        payload.append('image', imageFile);
    } else {
        payload = JSON.stringify({
            name,
            nameAr,
            code,
            order,
            active,
            points: JSON.parse(pointsStr),
            color,
            ...(imageUrl ? { image: imageUrl } : {}),
        });
    }

    try {
        if (state.editingCountryId) {
            await apiFetch(`/api/v1/admin/countries/${state.editingCountryId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث الدولة وحدودها بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/countries', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة الدولة وحدودها بنجاح', 'success');
        }
        closeModal('country-modal');
        loadCitiesAndRegions();
    } catch (err) {}
}

async function deleteCountry(countryId) {
    const country = (state.countries || []).find((item) => placeId(item) === String(countryId));
    const childCities = (state.cities || []).filter((city) => placeId(city.country) === String(countryId));
    let msg = `هل أنت متأكد من حذف دولة "${country?.name || ''}"؟`;
    if (childCities.length > 0) {
        msg += `\nلا يمكن الحذف قبل نقل أو حذف ${childCities.length} مدينة تابعة لهذه الدولة.`;
        alert(msg);
        return;
    }
    if (!confirm(msg)) return;

    try {
        await apiFetch(`/api/v1/admin/countries/${countryId}`, { method: 'DELETE' });
        showToast('تم حذف الدولة بنجاح', 'success');
        loadCitiesAndRegions();
    } catch (err) {}
}

function openAddCityModal(preselectedCountryId) {
    exitMapFullscreen();
    const navLat = document.getElementById('city-nav-latitude');
    const navLng = document.getElementById('city-nav-longitude');
    if (navLat) navLat.value = '';
    if (navLng) navLng.value = '';
    state.editingCityId = null;
    document.getElementById('city-modal-title').textContent = 'إضافة مدينة جديدة';
    document.getElementById('city-form').reset();
    document.getElementById('city-modal-active').checked = true;
    document.getElementById('city-modal-order').value = state.cities.length;
    document.getElementById('city-modal-preview').innerHTML = '';
    document.getElementById('city-modal-color').value = '#2D4F2E';
    cityZoneColor = '#2D4F2E';
    fillCountrySelect('city-modal-country', preselectedCountryId || state.selectedCountryFilter || (state.countries[0] ? placeId(state.countries[0]) : ''));

    clearCityZone();
    setTimeout(() => {
        initCityZoneMap();
        if (cityZoneMap) {
            cityZoneMap.invalidateSize();
            cityZoneMap.setView([27.041086, 33.891272], 10);
        }
    }, 250);

    document.getElementById('city-modal').classList.add('active');
}

async function openEditCityModal(cityId) {
    exitMapFullscreen();
    const navLat = document.getElementById('city-nav-latitude');
    const navLng = document.getElementById('city-nav-longitude');
    if (navLat) navLat.value = '';
    if (navLng) navLng.value = '';
    const city = state.cities.find(c => (c.id || c._id) === cityId);
    if (!city) return;

    const pair = await fetchLangPair('/api/v1/admin/cities', (res) => findRecord(res.data?.cities, cityId));
    state.editingCityId = cityId;
    document.getElementById('city-modal-title').textContent = `تعديل المدينة: ${pair.ar.name || pair.en.name || city.name}`;
    document.getElementById('city-modal-name').value = pair.en.name || '';
    document.getElementById('city-modal-name-ar').value = pair.ar.name || '';
    document.getElementById('city-modal-order').value = city.order || 0;
    document.getElementById('city-modal-active').checked = city.active !== false;
    fillCountrySelect('city-modal-country', placeId(city.country));

    cityZoneColor = city.color || '#2D4F2E';
    document.getElementById('city-modal-color').value = cityZoneColor;

    clearCityZone();

    const urlInput = document.getElementById('city-modal-image-url');
    if (city.image?.startsWith('http')) {
        urlInput.value = city.image;
    } else {
        urlInput.value = '';
    }

    const preview = document.getElementById('city-modal-preview');
    const imgSrc = city.image?.startsWith('http') ? city.image : (city.image ? `/uploads/${city.image}` : '');
    preview.innerHTML = imgSrc ? `<img src="${imgSrc}" class="h-20 w-auto rounded border border-slate-300 object-cover mt-2">` : '';

    setTimeout(() => {
        initCityZoneMap();
        if (cityZoneMap) {
            cityZoneMap.invalidateSize();
            if (Array.isArray(city.points) && city.points.length > 0) {
                city.points.forEach(p => {
                    addCityZonePoint(p.latitude, p.longitude);
                });
                if (cityZonePolygon) {
                    cityZoneMap.fitBounds(cityZonePolygon.getBounds(), { padding: [25, 25] });
                }
            } else if (city.center && city.center.latitude) {
                cityZoneMap.setView([city.center.latitude, city.center.longitude], 12);
            } else {
                cityZoneMap.setView([27.041086, 33.891272], 10);
            }
        }
    }, 250);

    document.getElementById('city-modal').classList.add('active');
}

async function handleCityFormSubmit(e) {
    e.preventDefault();
    const nameAr = document.getElementById('city-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('city-modal-name').value, { required: true });
    if (name == null) return;
    const country = document.getElementById('city-modal-country')?.value || '';
    if (!country) {
        showToast('يرجى اختيار الدولة التابعة لها هذه المدينة', 'error');
        return;
    }
    const order = document.getElementById('city-modal-order').value || 0;
    const active = document.getElementById('city-modal-active').checked;
    const pointsStr = document.getElementById('city-modal-points').value || '[]';
    const color = document.getElementById('city-modal-color').value || '#2D4F2E';
    const imageFile = document.getElementById('city-modal-image-file').files[0];
    const imageUrl = document.getElementById('city-modal-image-url').value.trim();

    let payload;

    if (imageFile) {
        payload = new FormData();
        payload.append('name', name);
        payload.append('nameAr', nameAr);
        payload.append('country', country);
        payload.append('order', order);
        payload.append('active', active);
        payload.append('points', pointsStr);
        payload.append('color', color);
        payload.append('image', imageFile);
    } else {
        const bodyObj = {
            name,
            nameAr,
            country,
            order,
            active,
            points: JSON.parse(pointsStr),
            color,
        };
        if (imageUrl) bodyObj.image = imageUrl;
        payload = JSON.stringify(bodyObj);
    }

    try {
        if (state.editingCityId) {
            await apiFetch(`/api/v1/admin/cities/${state.editingCityId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث المدينة ونطاقها بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/cities', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة المدينة ونطاقها بنجاح', 'success');
        }

        closeModal('city-modal');
        loadCitiesAndRegions();
    } catch (err) {}
}

async function deleteCity(cityId) {
    const city = state.cities.find(c => (c.id || c._id) === cityId);
    const childRegions = state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === cityId);
    let msg = `هل أنت متأكد من حذف مدينة "${city?.name || ''}"؟`;
    if (childRegions.length > 0) {
        msg += `\nتنبيه: يوجد ${childRegions.length} منطقة تابعة لهذه المدينة!`;
    }
    if (!confirm(msg)) return;

    try {
        await apiFetch(`/api/v1/admin/cities/${cityId}`, { method: 'DELETE' });
        showToast('تم حذف المدينة بنجاح', 'success');
        loadCitiesAndRegions();
    } catch (err) {}
}

// ─── REGION (AREA) MODAL (ADD / EDIT) ─────────────────────────────────────────
function openAddRegionModal(preselectedCityId) {
    exitMapFullscreen();
    const navLat = document.getElementById('region-nav-latitude');
    const navLng = document.getElementById('region-nav-longitude');
    if (navLat) navLat.value = '';
    if (navLng) navLng.value = '';
    state.editingRegionId = null;
    document.getElementById('region-modal-title').textContent = t('addRegion');
    document.getElementById('region-form').reset();
    document.getElementById('region-modal-active').checked = true;
    document.getElementById('region-modal-order').value = state.regions.length;
    document.getElementById('region-modal-color').value = '#2D4F2E';
    regionZoneColor = '#2D4F2E';
    setRegionModalImage('');

    populateLocationSelects();

    const targetCityId = preselectedCityId || state.selectedCityFilter || (state.cities[0] ? (state.cities[0].id || state.cities[0]._id) : '');
    const targetCity = (state.cities || []).find((city) => placeId(city) === String(targetCityId || ''));
    const targetCountryId = placeId(targetCity?.country) || state.selectedCountryFilter || (state.countries[0] ? placeId(state.countries[0]) : '');
    fillCountrySelect('region-modal-country', targetCountryId);
    onRegionModalCountryChange();
    const citySelect = document.getElementById('region-modal-city');
    if (citySelect && targetCityId) {
        citySelect.value = targetCityId;
    }

    clearRegionZone();
    setTimeout(() => {
        initRegionZoneMap();
        if (regionZoneMap) {
            regionZoneMap.invalidateSize();
            // Center on target city if possible
            const parentCity = state.cities.find(c => (c.id || c._id) === targetCityId);
            if (parentCity && parentCity.center && parentCity.center.latitude) {
                regionZoneMap.setView([parentCity.center.latitude, parentCity.center.longitude], 13);
            } else {
                regionZoneMap.setView([27.041086, 33.891272], 12);
            }
        }
    }, 250);

    document.getElementById('region-modal').classList.add('active');
}

async function openEditRegionModal(regionId) {
    exitMapFullscreen();
    const navLat = document.getElementById('region-nav-latitude');
    const navLng = document.getElementById('region-nav-longitude');
    if (navLat) navLat.value = '';
    if (navLng) navLng.value = '';
    const region = state.regions.find(r => (r.id || r._id) === regionId);
    if (!region) return;

    const pair = await fetchLangPair('/api/v1/admin/regions', (res) => findRecord(res.data?.regions, regionId));
    state.editingRegionId = regionId;
    document.getElementById('region-modal-title').textContent = `${t('edit')}: ${pair.ar.name || pair.en.name || region.name}`;
    document.getElementById('region-modal-name').value = pair.en.name || '';
    document.getElementById('region-modal-name-ar').value = pair.ar.name || '';
    document.getElementById('region-modal-order').value = region.order || 0;
    document.getElementById('region-modal-active').checked = region.active !== false;

    populateLocationSelects();
    const parentCityId = region.city ? (region.city._id || region.city.id || region.city) : '';
    const parentCity = (state.cities || []).find((city) => placeId(city) === String(parentCityId || ''));
    fillCountrySelect('region-modal-country', placeId(parentCity?.country) || placeId(region.city?.country));
    onRegionModalCountryChange();
    const citySelect = document.getElementById('region-modal-city');
    if (citySelect) citySelect.value = parentCityId || '';

    regionZoneColor = region.color || '#2D4F2E';
    document.getElementById('region-modal-color').value = regionZoneColor;
    setRegionModalImage(region.image || '');

    clearRegionZone();

    setTimeout(() => {
        initRegionZoneMap();
        if (regionZoneMap) {
            regionZoneMap.invalidateSize();
            if (Array.isArray(region.points) && region.points.length > 0) {
                region.points.forEach(p => {
                    addRegionZonePoint(p.latitude, p.longitude);
                });
                if (regionZonePolygon) {
                    regionZoneMap.fitBounds(regionZonePolygon.getBounds(), { padding: [25, 25] });
                }
            } else {
                const parentCity = state.cities.find(c => (c.id || c._id) === parentCityId);
                if (parentCity && parentCity.center && parentCity.center.latitude) {
                    regionZoneMap.setView([parentCity.center.latitude, parentCity.center.longitude], 13);
                } else {
                    regionZoneMap.setView([27.041086, 33.891272], 12);
                }
            }
        }
    }, 250);

    document.getElementById('region-modal').classList.add('active');
}

async function handleRegionFormSubmit(e) {
    e.preventDefault();
    const city = document.getElementById('region-modal-city').value || null;
    const nameAr = document.getElementById('region-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('region-modal-name').value, { required: true });
    if (name == null) return;
    const order = document.getElementById('region-modal-order').value || 0;
    const active = document.getElementById('region-modal-active').checked;
    const pointsStr = document.getElementById('region-modal-points').value || '[]';
    const color = document.getElementById('region-modal-color').value || '#2D4F2E';
    const imageFile = document.getElementById('region-modal-image-file').files[0];
    const imageUrl = document.getElementById('region-modal-image-url').value.trim();
    const currentImage = document.getElementById('region-modal-image-current').value.trim();

    if (!city) {
        showToast('يرجى اختيار المدينة التابعة لها هذه المنطقة', 'error');
        return;
    }

    let payload;

    if (imageFile) {
        payload = new FormData();
        payload.append('city', city);
        payload.append('name', name);
        payload.append('nameAr', nameAr);
        payload.append('order', order);
        payload.append('active', active);
        payload.append('points', pointsStr);
        payload.append('color', color);
        payload.append('image', imageFile);
    } else {
        const bodyObj = {
            city,
            name,
            nameAr,
            order,
            active,
            points: JSON.parse(pointsStr),
            color,
        };
        const image = imageUrl || currentImage;
        if (image || state.editingRegionId) bodyObj.image = image;
        payload = JSON.stringify(bodyObj);
    }

    try {
        if (state.editingRegionId) {
            await apiFetch(`/api/v1/admin/regions/${state.editingRegionId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث المنطقة ونطاقها بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/regions', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة المنطقة ونطاقها بنجاح', 'success');
        }

        closeModal('region-modal');
        loadCitiesAndRegions();
    } catch (err) {}
}

function resolveRegionImageSrc(image) {
    if (!image) return '';
    if (/^(https?:|blob:|data:|\/)/.test(image)) return image;
    return `/uploads/${image}`;
}

function renderRegionImagePreview(src) {
    const preview = document.getElementById('region-modal-preview');
    if (!preview) return;
    preview.innerHTML = src ? `
        <div class="relative inline-block mt-2">
            <img src="${src}" class="h-20 w-auto rounded border border-slate-300 object-cover" onerror="this.closest('div').remove()">
            <button type="button" onclick="removeRegionModalImage()" class="absolute -top-2 -end-2 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center shadow cursor-pointer" title="إزالة الصورة">
                <i class="fas fa-times"></i>
            </button>
        </div>
    ` : '';
}

function setRegionModalImage(image) {
    const fileInput = document.getElementById('region-modal-image-file');
    const urlInput = document.getElementById('region-modal-image-url');
    const currentInput = document.getElementById('region-modal-image-current');
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
    if (currentInput) currentInput.value = image || '';
    renderRegionImagePreview(resolveRegionImageSrc(image));
}

function previewRegionImageFile(input) {
    const file = input?.files?.[0];
    if (!file) {
        const urlVal = document.getElementById('region-modal-image-url')?.value.trim();
        const current = document.getElementById('region-modal-image-current')?.value;
        renderRegionImagePreview(resolveRegionImageSrc(urlVal || current));
        return;
    }
    renderRegionImagePreview(URL.createObjectURL(file));
}

function previewRegionImageUrl(value) {
    const fileInput = document.getElementById('region-modal-image-file');
    if (fileInput?.files?.length) return;
    const current = document.getElementById('region-modal-image-current')?.value;
    renderRegionImagePreview(resolveRegionImageSrc(value.trim() || current));
}

function removeRegionModalImage() {
    setRegionModalImage('');
}

async function deleteRegion(regionId) {
    if (!confirm(t('confirmDeleteRegion'))) return;

    try {
        await apiFetch(`/api/v1/admin/regions/${regionId}`, { method: 'DELETE' });
        showToast('تم حذف المنطقة بنجاح', 'success');
        loadCitiesAndRegions();
    } catch (err) {}
}

// ─── LOCATION SELECTS POPULATION & CASCADING ──────────────────────────────────
function populateLocationSelects() {
    fillCountrySelect('cities-filter-country-select', state.selectedCountryFilter, 'كل الدول');
    fillCountrySelect('regions-filter-country-select', state.selectedCountryFilter, 'كل الدول');
    fillCountrySelect('city-modal-country', document.getElementById('city-modal-country')?.value, '-- اختر الدولة --');
    fillCountrySelect('region-modal-country', document.getElementById('region-modal-country')?.value, '-- اختر الدولة --');

    const regionFilterCountry = document.getElementById('regions-filter-country-select')?.value || state.selectedCountryFilter || '';
    const regionFilterCities = citiesForCountry(regionFilterCountry);

    // 1. Regions filter by city
    const regionFilterCity = document.getElementById('regions-filter-city-select');
    if (regionFilterCity) {
        const curVal = regionFilterCity.value || state.selectedCityFilter || '';
        regionFilterCity.innerHTML = '<option value="">كل المدن</option>' + regionFilterCities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${citySelectLabel(c)}</option>`;
        }).join('');
        if (curVal) regionFilterCity.value = curVal;
    }

    // 2. Region Modal parent city
    const regionModalCity = document.getElementById('region-modal-city');
    if (regionModalCity) {
        const curVal = regionModalCity.value;
        const modalCountryId = document.getElementById('region-modal-country')?.value || '';
        const modalCities = citiesForCountry(modalCountryId);
        regionModalCity.innerHTML = '<option value="">-- اختر المدينة التابعة لها --</option>' + modalCities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${c.name}</option>`;
        }).join('');
        if (curVal) regionModalCity.value = curVal;
    }

    // 3. Ad Filter City
    const adFilterCity = document.getElementById('ad-filter-city');
    if (adFilterCity) {
        const curVal = adFilterCity.value;
        adFilterCity.innerHTML = '<option value="">كل المدن</option>' + state.cities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${citySelectLabel(c)}</option>`;
        }).join('');
        if (curVal) adFilterCity.value = curVal;
    }

    // 4. Ad Filter Region (cascaded from adFilterCity)
    const adFilterRegion = document.getElementById('ad-filter-region');
    if (adFilterRegion) {
        const curCityId = adFilterCity?.value || '';
        const curVal = adFilterRegion.value;
        const filtered = curCityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === curCityId)
            : state.regions;
        adFilterRegion.innerHTML = '<option value="">كل المناطق</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (curVal && filtered.some(r => (r.id || r._id) === curVal)) {
            adFilterRegion.value = curVal;
        }
    }

    // 5. Ad Modal City
    const adModalCity = document.getElementById('ad-modal-city');
    if (adModalCity) {
        const curVal = adModalCity.value;
        adModalCity.innerHTML = '<option value="">-- اختر المدينة --</option>' + state.cities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${citySelectLabel(c)}</option>`;
        }).join('');
        if (curVal) adModalCity.value = curVal;
    }

    // 6. Ad Modal Region (cascaded)
    const adModalRegion = document.getElementById('ad-modal-region');
    if (adModalRegion) {
        const curCityId = adModalCity?.value || '';
        const curVal = adModalRegion.value;
        const filtered = curCityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === curCityId)
            : state.regions;
        adModalRegion.innerHTML = '<option value="">-- اختر المنطقة --</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (curVal && filtered.some(r => (r.id || r._id) === curVal)) {
            adModalRegion.value = curVal;
        }
    }

    // 7. Banner Modal City
    const bannerModalCity = document.getElementById('banner-modal-city-select');
    if (bannerModalCity) {
        const curVal = bannerModalCity.value;
        bannerModalCity.innerHTML = '<option value="">-- عام (يظهر لجميع المدن) --</option>' + state.cities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${citySelectLabel(c)}</option>`;
        }).join('');
        if (curVal) bannerModalCity.value = curVal;
    }

    // 8. Banner Modal Region (cascaded)
    const bannerModalRegion = document.getElementById('banner-modal-region-select');
    if (bannerModalRegion) {
        const curCityId = bannerModalCity?.value || '';
        const curVal = bannerModalRegion.value;
        const filtered = curCityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === curCityId)
            : state.regions;
        bannerModalRegion.innerHTML = '<option value="">-- عام (يظهر لجميع المناطق) --</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (curVal && filtered.some(r => (r.id || r._id) === curVal)) {
            bannerModalRegion.value = curVal;
        }
    }

    fillPlaceSelects('section-modal-city-select', 'section-modal-region-select');
    fillPlaceSelects('flashsale-city-select', 'flashsale-region-select');
}

function fillPlaceSelects(citySelectId, regionSelectId) {
    const citySelect = document.getElementById(citySelectId);
    const regionSelect = document.getElementById(regionSelectId);
    if (citySelect) {
        const curVal = citySelect.value;
        citySelect.innerHTML = '<option value="">-- عام لكل المدن --</option>' + state.cities.map((c) => {
            const id = c.id || c._id;
            return `<option value="${id}">${citySelectLabel(c)}</option>`;
        }).join('');
        if (curVal) citySelect.value = curVal;
    }
    if (regionSelect) {
        const curCityId = citySelect?.value || '';
        const curVal = regionSelect.value;
        const filtered = curCityId
            ? state.regions.filter((r) => (r.city?._id || r.city?.id || r.city) === curCityId)
            : state.regions;
        regionSelect.innerHTML = '<option value="">-- كل المناطق --</option>' + filtered.map((r) => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (curVal && filtered.some((r) => (r.id || r._id) === curVal)) {
            regionSelect.value = curVal;
        }
    }
}

function onSectionModalCityChange() {
    fillPlaceSelects('section-modal-city-select', 'section-modal-region-select');
    const regionSelect = document.getElementById('section-modal-region-select');
    if (regionSelect) regionSelect.value = '';
}

function onFlashSaleCityChange() {
    fillPlaceSelects('flashsale-city-select', 'flashsale-region-select');
    const regionSelect = document.getElementById('flashsale-region-select');
    if (regionSelect) regionSelect.value = '';
}

function placeIdOf(value) {
    if (!value) return '';
    if (typeof value === 'object') return String(value.id || value._id || '');
    return String(value);
}

function placeLabel(city, region) {
    const cityName = city && typeof city === 'object' ? (city.name || city.nameAr || '') : '';
    const regionName = region && typeof region === 'object' ? (region.name || region.nameAr || '') : '';
    if (!cityName && !regionName) return 'عام لكل المدن';
    return [cityName, regionName].filter(Boolean).join(' · ');
}

function populateRegionSelects() {
    return populateLocationSelects();
}

function onAdFilterCityChange() {
    const cityId = document.getElementById('ad-filter-city')?.value || '';
    const regionSelect = document.getElementById('ad-filter-region');
    if (regionSelect) {
        const filtered = cityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === cityId)
            : state.regions;
        regionSelect.innerHTML = '<option value="">كل المناطق</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        regionSelect.value = '';
    }
    loadAdvertisementsTab();
}

function onAdModalCityChange() {
    const cityId = document.getElementById('ad-modal-city')?.value || '';
    const regionSelect = document.getElementById('ad-modal-region');
    if (regionSelect) {
        const currentVal = regionSelect.value;
        const filtered = cityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === cityId)
            : state.regions;
        regionSelect.innerHTML = '<option value="">-- اختر المنطقة --</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (currentVal && filtered.some(r => (r.id || r._id) === currentVal)) {
            regionSelect.value = currentVal;
        } else {
            regionSelect.value = '';
        }
    }
    if (cityId && adMapInstance && !adMapMarker) {
        const city = state.cities.find(c => (c.id || c._id) === cityId);
        if (city && city.center && city.center.latitude) {
            adMapInstance.setView([city.center.latitude, city.center.longitude], 12);
        }
    }
}

function onBannerModalCityChange() {
    const cityId = document.getElementById('banner-modal-city-select')?.value || '';
    const regionSelect = document.getElementById('banner-modal-region-select');
    if (regionSelect) {
        const currentVal = regionSelect.value;
        const filtered = cityId 
            ? state.regions.filter(r => (r.city?._id || r.city?.id || r.city) === cityId)
            : state.regions;
        regionSelect.innerHTML = '<option value="">-- عام (يظهر لجميع المناطق) --</option>' + filtered.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}">${r.name}</option>`;
        }).join('');
        if (currentVal && filtered.some(r => (r.id || r._id) === currentVal)) {
            regionSelect.value = currentVal;
        } else {
            regionSelect.value = '';
        }
    }
}

// ─── ADVERTISEMENTS MANAGEMENT ───────────────────────────────────────────────

// ─── UNIT TYPES MANAGEMENT ───────────────────────────────────────────────────

async function loadUnitTypes() {
    try {
        const res = await apiFetch('/api/v1/admin/unit-types');
        state.unitTypes = res.data?.unitTypes || [];
        renderUnitTypes();
        populateAdUnitTypeSelect();
    } catch (err) {
        console.error('Error loading unit types:', err);
    }
}

function renderUnitTypes() {
    const grid = document.getElementById('unit-types-grid');
    const badge = document.getElementById('badge-unit-types-count');
    if (badge) badge.textContent = `${state.unitTypes.length} نوع وحدة`;

    if (!grid) return;

    if (state.unitTypes.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-400 text-xs">لا توجد أنواع وحدات مسجلة حالياً. اضغط "إضافة نوع وحدة جديد" لإنشاء الأول.</div>`;
        return;
    }

    grid.innerHTML = state.unitTypes.map(ut => {
        const utId = ut.id || ut._id;
        const isSelected = state.selectedUnitTypeId === utId;
        const pricingUnitsLabels = (ut.pricingUnits || ['per_night']).map(u => {
            return {
                per_night: 'ليلة',
                per_hour: 'ساعة',
                per_day: 'يوم',
                per_trip: 'رحلة',
                per_ticket: 'تذكرة',
                fixed: 'ثابت',
            }[u] || u;
        }).join('، ');

        const catsLabels = (ut.categories || []).map(c => c.name || c).join(', ') || 'كل الأقسام';

                const attrCount = (ut.attributesCount !== undefined) ? `${ut.attributesCount} خاصية` : (ut.attributes?.length !== undefined ? `${ut.attributes.length} خاصية` : 'عرض');

                return `
            <div class="card p-4 bg-white border ${isSelected ? 'border-[#2D4F2E] ring-2 ring-[#2D4F2E]/20 shadow-md' : 'border-slate-200'} hover:border-[#2D4F2E] transition flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs text-slate-400 font-semibold">(${ut.name})</span>
                        <span class="badge ${ut.active ? 'badge-success' : 'badge-danger'} text-[10px]">
                            ${ut.active ? 'نشط' : 'معطل'}
                        </span>
                    </div>

                    <div class="space-y-1.5 text-xs mb-3">
                        <div class="font-bold text-slate-900 text-base">
                            ${fieldText(ut)}
                        </div>
                        ${ut.description ? `<p class="text-slate-500 line-clamp-2 text-[11px]">${ut.description}</p>` : ''}
                        
                        <div class="pt-2 border-t border-slate-100 space-y-1">
                            <div class="text-[11px] text-slate-600">
                                <span class="text-slate-400">التسعير:</span> <span class="font-medium text-[#2D4F2E]">${pricingUnitsLabels}</span>
                            </div>
                            <div class="text-[11px] text-slate-600 truncate" title="${catsLabels}">
                                <span class="text-slate-400">الأقسام:</span> <span class="font-medium text-slate-700">${catsLabels}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="space-y-2 pt-3 border-t border-slate-100">
                    <button onclick="selectUnitTypeForAttributes('${utId}')" class="gold-btn w-full text-xs py-2 flex items-center justify-center gap-1.5 font-bold shadow-xs">
                        <i class="fas fa-sliders-h"></i>
                        <span>إدارة الخصائص</span>
                        <span class="px-2 py-0.5 rounded-full text-[11px] bg-black/20 text-white font-mono font-bold">${attrCount}</span>
                    </button>
                    <div class="flex items-center justify-end gap-1.5">
                        <button onclick="openEditUnitTypeModal('${utId}')" class="btn-secondary text-xs">
                            <i class="fas fa-edit"></i> تعديل
                        </button>
                        <button onclick="deleteUnitType('${utId}')" class="btn-danger text-xs">
                            <i class="fas fa-trash-alt"></i> حذف
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function openAddUnitTypeModal() {
    state.editingUnitTypeId = null;
    document.getElementById('unit-type-modal-title').textContent = 'إضافة نوع وحدة جديد';
    document.getElementById('unit-type-form').reset();
    document.getElementById('unit-type-modal-active').checked = true;

    // Populate categories multi-select
    const catSelect = document.getElementById('unit-type-modal-categories');
    if (catSelect) {
        catSelect.innerHTML = state.categories.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}">${categoryOptionLabel(c)}</option>`;
        }).join('');
    }

    document.getElementById('unit-type-modal').classList.add('active');
}

async function openEditUnitTypeModal(utId) {
    const ut = state.unitTypes.find(u => (u.id || u._id) === utId);
    if (!ut) return;
    const pair = await fetchLangPair(`/api/v1/admin/unit-types/${utId}`, (res) => res.data?.unitType);
    const en = pair.en.id || pair.en._id ? pair.en : ut;
    const ar = pair.ar.id || pair.ar._id ? pair.ar : {};

    state.editingUnitTypeId = utId;
    document.getElementById('unit-type-modal-title').textContent = `تعديل نوع الوحدة: ${ar.name || en.name || ut.name}`;
    document.getElementById('unit-type-modal-name').value = en.name || '';
    document.getElementById('unit-type-modal-name-ar').value = ar.name || '';
    document.getElementById('unit-type-modal-description').value = en.description || '';
    document.getElementById('unit-type-modal-description-ar').value = ar.description || '';
    document.getElementById('unit-type-modal-order').value = ut.order || 0;
    document.getElementById('unit-type-modal-default-unit').value = ut.defaultPricingUnit || 'per_night';
    document.getElementById('unit-type-modal-active').checked = ut.active !== false;

    // Populate and select categories
    const catSelect = document.getElementById('unit-type-modal-categories');
    if (catSelect) {
        const assignedCats = (ut.categories || []).map(c => c._id || c.id || c);
        catSelect.innerHTML = state.categories.map(c => {
            const id = c.id || c._id;
            const selected = assignedCats.includes(id) ? 'selected' : '';
            return `<option value="${id}" ${selected}>${categoryOptionLabel(c)}</option>`;
        }).join('');
    }

    // Set pricing units checkboxes
    const units = ut.pricingUnits || ['per_night'];
    document.querySelectorAll('input[name="unit-type-pricing-unit"]').forEach(chk => {
        chk.checked = units.includes(chk.value);
    });

    document.getElementById('unit-type-modal').classList.add('active');
}

async function handleUnitTypeFormSubmit(e) {
    e.preventDefault();
    const nameAr = document.getElementById('unit-type-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('unit-type-modal-name').value, { required: true });
    if (name == null) return;
    const descriptionAr = document.getElementById('unit-type-modal-description-ar').value.trim();
    const description = englishContent(document.getElementById('unit-type-modal-description').value);
    if (description == null) return;
    const order = document.getElementById('unit-type-modal-order').value || 0;
    const defaultPricingUnit = document.getElementById('unit-type-modal-default-unit').value;
    const active = document.getElementById('unit-type-modal-active').checked;

    // Categories multi-select
    const catSelect = document.getElementById('unit-type-modal-categories');
    const categories = Array.from(catSelect?.selectedOptions || []).map(opt => opt.value);

    // Pricing units
    const pricingUnits = Array.from(document.querySelectorAll('input[name="unit-type-pricing-unit"]:checked')).map(chk => chk.value);

    const payload = {
        name,
        nameAr,
        description,
        descriptionAr,
        categories,
        pricingUnits: pricingUnits.length > 0 ? pricingUnits : ['per_night'],
        defaultPricingUnit,
        order: Number(order),
        active,
    };

    try {
        if (state.editingUnitTypeId) {
            await apiFetch(`/api/v1/admin/unit-types/${state.editingUnitTypeId}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
            });
            showToast('تم تحديث نوع الوحدة بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/unit-types', {
                method: 'POST',
                body: JSON.stringify(payload),
            });
            showToast('تمت إضافة نوع الوحدة بنجاح', 'success');
        }

        closeModal('unit-type-modal');
        loadUnitTypes();
    } catch (err) {}
}

async function deleteUnitType(utId) {
    if (!confirm('هل أنت متأكد من رغبتك في حذف نوع الوحدة هذا وكافة خصائصه المرتبطة؟')) return;

    try {
        await apiFetch(`/api/v1/admin/unit-types/${utId}`, { method: 'DELETE' });
        showToast('تم حذف نوع الوحدة بنجاح', 'success');
        if (state.selectedUnitTypeId === utId) {
            hideAttributesSection();
        }
        loadUnitTypes();
    } catch (err) {}
}

// ─── UNIT TYPE ATTRIBUTES MANAGEMENT ─────────────────────────────────────────

let attributesSearchQuery = '';
let attributesTypeFilter = '';
let attributesViewMode = 'table';

async function selectUnitTypeForAttributes(utId) {
    state.selectedUnitTypeId = utId;
    attributesSearchQuery = '';
    attributesTypeFilter = '';

    const ut = state.unitTypes.find(u => (u.id || u._id) === utId);

    // Reset inputs
    const searchInput = document.getElementById('attrs-modal-search');
    if (searchInput) searchInput.value = '';
    const typeFilterEl = document.getElementById('attrs-modal-type-filter');
    if (typeFilterEl) typeFilterEl.value = '';

    // Update modal header
    updateAttributesModalHeader(ut);

    // Open the popup modal
    const modal = document.getElementById('unit-type-attributes-modal');
    if (modal) modal.classList.add('active');

    // Show loading state
    const list = document.getElementById('attributes-list');
    if (list) {
        list.innerHTML = `
            <div class="py-16 text-center text-slate-500">
                <i class="fas fa-circle-notch fa-spin text-3xl text-[#2D4F2E] mb-3"></i>
                <p class="text-sm font-semibold text-slate-700">جاري تحميل خصائص نوع الوحدة...</p>
                <p class="text-xs text-slate-400 mt-1">يرجى الانتظار لحظات</p>
            </div>
        `;
    }

    renderUnitTypes();
    await loadUnitTypeAttributes(utId);
}

function updateAttributesModalHeader(ut) {
    if (!ut) return;
    const nameEl = document.getElementById('attrs-modal-unit-name');
    const enNameEl = document.getElementById('attrs-modal-unit-en-name');
    const statusBadge = document.getElementById('attrs-modal-status-badge');
    const metaEl = document.getElementById('attrs-modal-unit-meta');

    if (nameEl) nameEl.textContent = state.lang === 'ar' ? `إدارة خصائص: ${fieldText(ut)}` : `Fields: ${fieldText(ut)}`;
    if (enNameEl) {
        enNameEl.textContent = ut.name || '';
        enNameEl.style.display = ut.name ? 'inline-block' : 'none';
    }
    if (statusBadge) {
        statusBadge.className = `badge ${ut.active !== false ? 'badge-success' : 'badge-danger'} text-xs`;
        statusBadge.textContent = ut.active !== false ? 'نشط' : 'معطل';
    }
    if (metaEl) {
        const pricingUnitsLabels = (ut.pricingUnits || ['per_night']).map(u => {
            return {
                per_night: 'ليلة',
                per_hour: 'ساعة',
                per_day: 'يوم',
                per_trip: 'رحلة',
                per_ticket: 'تذكرة',
                fixed: 'ثابت',
            }[u] || u;
        }).join('، ');

        const catsLabels = (ut.categories || []).map(c => c.name || c).join(', ') || 'كل الأقسام';

        metaEl.innerHTML = `
            <span class="inline-flex items-center gap-1.5"><i class="fas fa-money-bill-wave text-[#2D4F2E]"></i> وحدات التسعير: <strong class="text-slate-700">${pricingUnitsLabels}</strong></span>
            <span class="text-slate-300">•</span>
            <span class="inline-flex items-center gap-1.5"><i class="fas fa-folder text-slate-400"></i> الأقسام: <strong class="text-slate-700">${catsLabels}</strong></span>
        `;
    }
}

async function loadUnitTypeAttributes(utId) {
    const ut = state.unitTypes.find(u => (u.id || u._id) === utId);
    if (ut) updateAttributesModalHeader(ut);

    try {
        const res = await apiFetch(`/api/v1/admin/unit-types/${utId}/attributes`);
        state.unitTypeAttributes = res.data?.attributes || [];
        renderAttributesList();
    } catch (err) {
        console.error('Error loading attributes:', err);
        const list = document.getElementById('attributes-list');
        if (list) {
            list.innerHTML = `
                <div class="py-16 text-center text-red-500">
                    <i class="fas fa-exclamation-circle text-3xl mb-2"></i>
                    <p class="text-sm font-bold">تعذر تحميل خصائص نوع الوحدة</p>
                    <p class="text-xs text-slate-400 mt-1">تأكد من الاتصال بالخادم ثم حاول مرة أخرى</p>
                    <button onclick="loadUnitTypeAttributes('${utId}')" class="btn-secondary text-xs mt-3">
                        <i class="fas fa-sync-alt me-1"></i> إعادة المحاولة
                    </button>
                </div>
            `;
        }
    }
}

function hideAttributesSection() {
    state.selectedUnitTypeId = null;
    closeModal('unit-type-attributes-modal');
    renderUnitTypes();
}

function filterAttributesList() {
    attributesSearchQuery = document.getElementById('attrs-modal-search')?.value || '';
    attributesTypeFilter = document.getElementById('attrs-modal-type-filter')?.value || '';
    renderAttributesList();
}

function resetAttributesFilter() {
    attributesSearchQuery = '';
    attributesTypeFilter = '';
    const s = document.getElementById('attrs-modal-search');
    if (s) s.value = '';
    const t = document.getElementById('attrs-modal-type-filter');
    if (t) t.value = '';
    renderAttributesList();
}

function setAttributesViewMode(mode) {
    attributesViewMode = mode;
    const btnTable = document.getElementById('btn-attrs-view-table');
    const btnCards = document.getElementById('btn-attrs-view-cards');

    if (mode === 'table') {
        btnTable?.classList.add('bg-[#2D4F2E]', 'text-white');
        btnTable?.classList.remove('text-slate-600');
        btnCards?.classList.remove('bg-[#2D4F2E]', 'text-white');
        btnCards?.classList.add('text-slate-600');
    } else {
        btnCards?.classList.add('bg-[#2D4F2E]', 'text-white');
        btnCards?.classList.remove('text-slate-600');
        btnTable?.classList.remove('bg-[#2D4F2E]', 'text-white');
        btnTable?.classList.add('text-slate-600');
    }

    renderAttributesList();
}

function toggleAttributesModalFullscreen() {
    const container = document.getElementById('unit-type-attributes-modal-container');
    const btn = document.getElementById('btn-toggle-attrs-fullscreen');
    if (!container) return;

    const isFullscreen = container.classList.contains('modal-fullscreen');
    if (isFullscreen) {
        container.classList.remove('modal-fullscreen');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-expand-arrows-alt"></i>';
            btn.title = 'تكبير كصفحة كاملة';
        }
    } else {
        container.classList.add('modal-fullscreen');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-compress-arrows-alt"></i>';
            btn.title = 'تصغير النافذة';
        }
    }
}

function renderAttributesList() {
    const list = document.getElementById('attributes-list');
    const totalCountEl = document.getElementById('attrs-modal-total-count');
    const reqCountEl = document.getElementById('attrs-modal-required-count');
    const filterCountEl = document.getElementById('attrs-modal-filters-count');
    const footerInfoEl = document.getElementById('attrs-modal-footer-info');

    const total = (state.unitTypeAttributes || []).length;
    const requiredTotal = (state.unitTypeAttributes || []).filter(a => a.required).length;
    const filtersTotal = (state.unitTypeAttributes || []).filter(a => a.showInFilters).length;

    if (totalCountEl) totalCountEl.textContent = total;
    if (reqCountEl) reqCountEl.textContent = requiredTotal;
    if (filterCountEl) filterCountEl.textContent = filtersTotal;

    if (!list) return;

    if (total === 0) {
        list.innerHTML = `
            <div class="py-16 px-4 text-center max-w-md mx-auto bg-white rounded-2xl border border-dashed border-slate-300 shadow-xs my-4">
                <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#eaf1ea] text-[#2D4F2E] flex items-center justify-center text-2xl shadow-sm border border-[#2D4F2E]/20">
                    <i class="fas fa-sliders-h"></i>
                </div>
                <h4 class="text-base font-bold text-slate-800 mb-1.5">لا توجد خصائص مضافة لهذا النوع حتى الآن</h4>
                <p class="text-xs text-slate-500 mb-6 leading-relaxed">
                    الخصائص تتيح لك تخصيص المعلومات التي يجب على المعلن إدخالها عند إضافة وحدة من هذا النوع (مثل: عدد الغرف، السعة، وجود طاقم، إلخ) لتظهر للمستأجرين بشكل منظم وجميل.
                </p>
                <button type="button" onclick="openAddAttributeModal()" class="gold-btn text-xs py-2.5 px-6 inline-flex items-center gap-2 font-bold shadow-md">
                    <i class="fas fa-plus-circle"></i>
                    <span>إضافة أول خاصية الآن</span>
                </button>
            </div>
        `;
        if (footerInfoEl) footerInfoEl.textContent = 'لا توجد خصائص مسجلة بعد';
        return;
    }

    // Filter attributes
    const q = (attributesSearchQuery || '').toLowerCase().trim();
    const typeFilter = attributesTypeFilter || '';

    let items = (state.unitTypeAttributes || []).slice();
    if (typeFilter) {
        items = items.filter(a => a.dataType === typeFilter);
    }
    if (q) {
        items = items.filter(a => {
            const name = (a.name || '').toLowerCase();
            const nameAr = (a.nameAr || '').toLowerCase();
            const key = (a.key || '').toLowerCase();
            const options = (a.options || []).join(' ').toLowerCase();
            return name.includes(q) || nameAr.includes(q) || key.includes(q) || options.includes(q);
        });
    }

    if (footerInfoEl) {
        footerInfoEl.innerHTML = `يتم عرض <strong class="text-slate-800 font-bold">${items.length}</strong> من إجمالي <strong class="text-slate-800 font-bold">${total}</strong> خاصية`;
    }

    if (items.length === 0) {
        list.innerHTML = `
            <div class="py-14 px-4 text-center bg-white rounded-2xl border border-slate-200 shadow-xs my-4">
                <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-xl">
                    <i class="fas fa-search"></i>
                </div>
                <h4 class="text-sm font-bold text-slate-700 mb-1">لا توجد نتائج مطابقة</h4>
                <p class="text-xs text-slate-400 mb-4">لم نجد أي خاصية تطابق عبارة البحث "${attributesSearchQuery}" أو الفلتر المحدد</p>
                <button type="button" onclick="resetAttributesFilter()" class="btn-secondary text-xs py-1.5 px-4 font-semibold">
                    <i class="fas fa-redo me-1"></i> مسح خيارات البحث
                </button>
            </div>
        `;
        return;
    }

    const dataTypeLabels = {
        string: { label: 'نص (String)', icon: 'fa-font', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
        number: { label: 'رقم (Number)', icon: 'fa-hashtag', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
        boolean: { label: 'نعم / لا (Boolean)', icon: 'fa-toggle-on', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
        single_select: { label: 'قائمة اختيار مفرد', icon: 'fa-list-ul', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
        multi_select: { label: 'قائمة اختيار متعدد', icon: 'fa-check-double', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
        date: { label: 'تاريخ (Date)', icon: 'fa-calendar-alt', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    };

    if (attributesViewMode === 'cards') {
        list.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${items.map(attr => {
                    const attrId = attr.id || attr._id;
                    const typeCfg = dataTypeLabels[attr.dataType] || { label: attr.dataType, icon: 'fa-cube', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };
                    const hasOptions = (attr.dataType === 'single_select' || attr.dataType === 'multi_select') && attr.options && attr.options.length > 0;

                    return `
                        <div class="bg-white rounded-xl border border-slate-200 hover:border-[#2D4F2E] shadow-xs hover:shadow-md transition p-4 flex flex-col justify-between">
                            <div>
                                <div class="flex items-start justify-between gap-2 mb-3">
                                    <div class="flex items-center gap-2">
                                        <span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                                            #${attr.order || 0}
                                        </span>
                                        <div>
                                            <h4 class="font-extrabold text-slate-900 text-sm">${fieldText(attr)}</h4>
                                            ${attr.nameAr && attr.name ? `<p class="text-[11px] text-slate-400 font-medium">${attr.name}</p>` : ''}
                                        </div>
                                    </div>
                                    ${attr.required 
                                        ? '<span class="badge badge-danger text-[10px] py-0.5 px-2 font-bold">إجباري</span>' 
                                        : '<span class="badge text-[10px] py-0.5 px-2 bg-slate-100 text-slate-500 font-medium">اختياري</span>'
                                    }
                                </div>

                                <div class="space-y-2 mb-3 text-xs">
                                    <div class="flex items-center gap-1.5">
                                        <span class="text-[11px] text-slate-400">الكود البرمجي:</span>
                                        <code class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-50 text-[#2D4F2E] border border-slate-200 select-all font-semibold">
                                            ${attr.key}
                                        </code>
                                    </div>

                                    <div class="flex items-center gap-2 flex-wrap">
                                        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${typeCfg.bg} ${typeCfg.text} border ${typeCfg.border}">
                                            <i class="fas ${typeCfg.icon}"></i>
                                            <span>${typeCfg.label}</span>
                                        </span>
                                        ${attr.unit ? `<span class="inline-flex items-center text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-medium">الوحدة: <strong>${attr.unit}</strong></span>` : ''}
                                    </div>

                                    ${attr.defaultValue !== null && attr.defaultValue !== undefined && attr.defaultValue !== '' ? `
                                        <div class="text-[11px] text-slate-500">
                                            <span class="text-slate-400">القيمة الافتراضية:</span>
                                            <span class="font-mono text-slate-700 font-medium">${attr.defaultValue}</span>
                                        </div>
                                    ` : ''}

                                    ${hasOptions ? `
                                        <div class="pt-2 border-t border-slate-100">
                                            <span class="text-[11px] text-slate-400 block mb-1">الخيارات المتاحة (${attr.options.length}):</span>
                                            <div class="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                                                ${attr.options.map(opt => `<span class="px-2 py-0.5 text-[11px] bg-purple-50 text-purple-800 rounded border border-purple-200 font-medium">${opt}</span>`).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>

                            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                <div class="flex items-center gap-1">
                                    ${attr.showInFilters ? '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-sky-50 text-sky-700 border border-sky-200 font-semibold" title="يظهر كفلتر تصفية"><i class="fas fa-filter text-[9px]"></i> فلاتر</span>' : ''}
                                    ${attr.showInDetails !== false ? '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold" title="يظهر في صفحة التفاصيل"><i class="fas fa-eye text-[9px]"></i> تفاصيل</span>' : ''}
                                </div>
                                <div class="flex items-center gap-1.5">
                                    <button onclick="openEditAttributeModal('${attrId}')" class="btn-secondary text-xs py-1 px-2.5 text-blue-700 hover:bg-blue-50 font-semibold">
                                        <i class="fas fa-edit me-1"></i> تعديل
                                    </button>
                                    <button onclick="deleteAttribute('${attrId}')" class="btn-secondary text-xs py-1 px-2 text-red-600 hover:bg-red-50" title="حذف">
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } else {
        // Table view (Default)
        list.innerHTML = `
            <div class="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-xs">
                <table class="w-full text-right border-collapse">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-slate-700 text-xs font-bold">
                            <th class="py-3 px-4 w-12 text-center">#</th>
                            <th class="py-3 px-4 min-w-[200px]">الخاصية (الاسم والمفتاح البرمجي)</th>
                            <th class="py-3 px-4 min-w-[160px]">نوع البيانات والوحدة</th>
                            <th class="py-3 px-4 min-w-[220px]">الخيارات والقيم المتاحة</th>
                            <th class="py-3 px-4 min-w-[160px]">شروط الظهور</th>
                            <th class="py-3 px-4 w-28 text-center">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-xs">
                        ${items.map(attr => {
                            const attrId = attr.id || attr._id;
                            const typeCfg = dataTypeLabels[attr.dataType] || { label: attr.dataType, icon: 'fa-cube', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' };
                            const hasOptions = (attr.dataType === 'single_select' || attr.dataType === 'multi_select') && attr.options && attr.options.length > 0;

                            let optionsContent = '';
                            if (hasOptions) {
                                const pills = attr.options.map(opt => `
                                    <span class="inline-block px-2 py-0.5 text-xs bg-purple-50 text-purple-800 rounded-md border border-purple-200 font-medium">
                                        ${opt}
                                    </span>
                                `).join('');
                                optionsContent = `<div class="flex flex-wrap gap-1 max-w-sm">${pills}</div>`;
                            } else if (attr.dataType === 'single_select' || attr.dataType === 'multi_select') {
                                optionsContent = '<span class="text-xs text-amber-600 font-medium"><i class="fas fa-exclamation-triangle me-1"></i> لم تحدد خيارات بعد</span>';
                            } else {
                                optionsContent = '<span class="text-slate-300 text-xs">—</span>';
                            }

                            return `
                                <tr class="hover:bg-slate-50/70 transition group">
                                    <td class="py-3.5 px-4 text-center">
                                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs group-hover:bg-[#eaf1ea] group-hover:text-[#2D4F2E] transition">
                                            ${attr.order || 0}
                                        </span>
                                    </td>
                                    <td class="py-3.5 px-4">
                                        <div class="space-y-1">
                                            <div class="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                                                <span>${fieldText(attr)}</span>
                                                ${attr.nameAr && attr.name ? `<span class="text-xs text-slate-400 font-medium">(${attr.name})</span>` : ''}
                                            </div>
                                            <div class="flex items-center gap-1.5">
                                                <span class="text-[10px] text-slate-400 font-medium">المفتاح:</span>
                                                <code class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 text-[#2D4F2E] border border-slate-200 select-all font-semibold">
                                                    ${attr.key}
                                                </code>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="py-3.5 px-4">
                                        <div class="space-y-1.5">
                                            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold ${typeCfg.bg} ${typeCfg.text} border ${typeCfg.border}">
                                                <i class="fas ${typeCfg.icon}"></i>
                                                <span>${typeCfg.label}</span>
                                            </span>
                                            ${attr.unit ? `
                                                <div class="text-[11px] text-slate-600 flex items-center gap-1">
                                                    <span class="text-slate-400">الوحدة:</span>
                                                    <strong class="text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded">${attr.unit}</strong>
                                                </div>
                                            ` : ''}
                                            ${attr.defaultValue !== null && attr.defaultValue !== undefined && attr.defaultValue !== '' ? `
                                                <div class="text-[11px] text-slate-500">
                                                    <span class="text-slate-400">افتراضي:</span>
                                                    <span class="font-mono text-slate-700 font-medium">${attr.defaultValue}</span>
                                                </div>
                                            ` : ''}
                                        </div>
                                    </td>
                                    <td class="py-3.5 px-4">
                                        ${optionsContent}
                                    </td>
                                    <td class="py-3.5 px-4">
                                        <div class="flex flex-wrap gap-1.5">
                                            ${attr.required 
                                                ? '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200"><i class="fas fa-asterisk text-[9px]"></i> إجباري</span>' 
                                                : '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-500">اختياري</span>'
                                            }
                                            ${attr.showInFilters 
                                                ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200" title="يظهر كفلتر تصفية في واجهة البحث"><i class="fas fa-filter text-[10px]"></i> فلتر بحث</span>' 
                                                : ''
                                            }
                                            ${attr.showInDetails !== false 
                                                ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200" title="يظهر في صفحة تفاصيل الإعلان"><i class="fas fa-eye text-[10px]"></i> في التفاصيل</span>' 
                                                : ''
                                            }
                                        </div>
                                    </td>
                                    <td class="py-3.5 px-4 text-center">
                                        <div class="flex items-center justify-center gap-1.5">
                                            <button onclick="openEditAttributeModal('${attrId}')" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition flex items-center gap-1" title="تعديل الخاصية">
                                                <i class="fas fa-edit"></i>
                                                <span>تعديل</span>
                                            </button>
                                            <button onclick="deleteAttribute('${attrId}')" class="p-1.5 rounded-lg text-xs font-semibold text-red-600 hover:text-white hover:bg-red-600 border border-red-200 transition" title="حذف الخاصية">
                                                <i class="fas fa-trash-alt"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }
}

function toggleAttributeOptionsInput() {
    const dt = document.getElementById('attr-modal-datatype')?.value;
    const container = document.getElementById('attr-options-container');
    if (!container) return;

    if (dt === 'single_select' || dt === 'multi_select') {
        container.classList.remove('hidden');
    } else {
        container.classList.add('hidden');
    }
}

function openAddAttributeModal() {
    if (!state.selectedUnitTypeId) {
        showToast('يرجى اختيار نوع الوحدة أولاً', 'warning');
        return;
    }

    state.editingAttributeId = null;
    document.getElementById('attribute-modal-title').textContent = 'إضافة خاصية جديدة';
    document.getElementById('attribute-form').reset();
    document.getElementById('attr-modal-unit-type-id').value = state.selectedUnitTypeId;
    document.getElementById('attr-modal-show-details').checked = true;
    document.getElementById('attr-modal-order').value = (state.unitTypeAttributes || []).length;
    toggleAttributeOptionsInput();

    document.getElementById('attribute-modal').classList.add('active');
}

async function openEditAttributeModal(attrId) {
    const attr = state.unitTypeAttributes.find(a => (a.id || a._id) === attrId);
    if (!attr) return;
    const pair = await fetchLangPair(
        `/api/v1/admin/unit-types/${state.selectedUnitTypeId}/attributes`,
        (res) => findRecord(res.data?.attributes, attrId)
    );
    const en = pair.en.key ? pair.en : attr;
    const ar = pair.ar.key ? pair.ar : {};

    state.editingAttributeId = attrId;
    document.getElementById('attribute-modal-title').textContent = `تعديل الخاصية: ${ar.name || en.name || attr.name}`;
    document.getElementById('attr-modal-name').value = en.name || '';
    document.getElementById('attr-modal-name-ar').value = ar.name || '';
    document.getElementById('attr-modal-key').value = en.key || attr.key || '';
    document.getElementById('attr-modal-datatype').value = en.dataType || attr.dataType || 'string';
    document.getElementById('attr-modal-options').value = (en.options || []).join(', ');
    document.getElementById('attr-modal-options-ar').value = (ar.options || []).join(', ');
    document.getElementById('attr-modal-unit').value = en.unit || '';
    document.getElementById('attr-modal-unit-ar').value = ar.unit || '';
    document.getElementById('attr-modal-order').value = attr.order || 0;
    document.getElementById('attr-modal-default').value = attr.defaultValue !== null ? attr.defaultValue : '';
    document.getElementById('attr-modal-required').checked = !!attr.required;
    document.getElementById('attr-modal-show-filters').checked = !!attr.showInFilters;
    document.getElementById('attr-modal-show-details').checked = attr.showInDetails !== false;

    toggleAttributeOptionsInput();
    document.getElementById('attribute-modal').classList.add('active');
}

async function handleAttributeFormSubmit(e) {
    e.preventDefault();
    const unitTypeId = state.selectedUnitTypeId;
    if (!unitTypeId) return;

    const nameAr = document.getElementById('attr-modal-name-ar').value.trim();
    const name = englishContent(document.getElementById('attr-modal-name').value, { required: true });
    if (name == null) return;
    const key = englishContent(document.getElementById('attr-modal-key').value, { required: true });
    if (key == null) return;
    const dataType = document.getElementById('attr-modal-datatype').value;
    const optionsStr = document.getElementById('attr-modal-options').value.trim();
    const optionsArStr = document.getElementById('attr-modal-options-ar').value.trim();
    const unitAr = document.getElementById('attr-modal-unit-ar').value.trim();
    const unit = englishContent(document.getElementById('attr-modal-unit').value);
    if (unit == null) return;
    const order = document.getElementById('attr-modal-order').value || 0;
    const defaultValue = document.getElementById('attr-modal-default').value.trim();
    const required = document.getElementById('attr-modal-required').checked;
    const showInFilters = document.getElementById('attr-modal-show-filters').checked;
    const showInDetails = document.getElementById('attr-modal-show-details').checked;

    const optionsAr = optionsArStr ? optionsArStr.split(',').map(s => s.trim()).filter(Boolean) : [];
    const options = englishList(optionsStr);
    if (options == null) return;

    const payload = {
        name,
        nameAr,
        key,
        dataType,
        options,
        optionsAr,
        unit,
        unitAr,
        order: Number(order),
        defaultValue: defaultValue || null,
        required,
        showInFilters,
        showInDetails,
    };

    try {
        if (state.editingAttributeId) {
            await apiFetch(`/api/v1/admin/unit-types/${unitTypeId}/attributes/${state.editingAttributeId}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
            });
            showToast('تم تحديث الخاصية بنجاح', 'success');
        } else {
            await apiFetch(`/api/v1/admin/unit-types/${unitTypeId}/attributes`, {
                method: 'POST',
                body: JSON.stringify(payload),
            });
            showToast('تمت إضافة الخاصية بنجاح', 'success');
        }

        closeModal('attribute-modal');
        await loadUnitTypeAttributes(unitTypeId);
        loadUnitTypes();
    } catch (err) {}
}

async function deleteAttribute(attrId) {
    if (!confirm('هل أنت متأكد من حذف هذه الخاصية؟')) return;

    try {
        await apiFetch(`/api/v1/admin/unit-types/${state.selectedUnitTypeId}/attributes/${attrId}`, {
            method: 'DELETE',
        });
        showToast('تم حذف الخاصية بنجاح', 'success');
        await loadUnitTypeAttributes(state.selectedUnitTypeId);
        loadUnitTypes();
    } catch (err) {}
}

// ─── ADVERTISEMENTS MANAGEMENT ───────────────────────────────────────────────

let advertisementsReloadTimer = null;

function scheduleAdvertisementsReload() {
    clearTimeout(advertisementsReloadTimer);
    advertisementsReloadTimer = setTimeout(() => loadAdvertisementsTab(), 280);
}

function selectedAdTypeFilter() {
    return document.getElementById('ad-filter-type')?.value || state.adTypeFilter || '';
}

function renderAdTypeTabs() {
    const wrap = document.getElementById('ad-type-tabs');
    if (!wrap) return;

    const selected = selectedAdTypeFilter();
    const allLabel = state.lang === 'en' ? 'All' : 'الكل';
    const tabs = [
        `<button type="button" class="ad-type-tab${selected ? '' : ' active'}" data-type="" role="tab" aria-selected="${selected ? 'false' : 'true'}" onclick="selectAdTypeTab('')">${allLabel}</button>`,
        ...state.unitTypes.map((ut) => {
            const id = String(ut.id || ut._id || '');
            const label = fieldText(ut) || ut.slug || id;
            const isActive = selected === id;
            return `<button type="button" class="ad-type-tab${isActive ? ' active' : ''}" data-type="${escapeHtmlText(id)}" role="tab" aria-selected="${isActive ? 'true' : 'false'}" onclick="selectAdTypeTab('${id}')">${escapeHtmlText(label)}</button>`;
        }),
    ];

    wrap.innerHTML = tabs.join('');
}

function selectAdTypeTab(typeId) {
    const next = String(typeId || '');
    state.adTypeFilter = next;
    const hidden = document.getElementById('ad-filter-type');
    if (hidden) hidden.value = next;
    renderAdTypeTabs();
    loadAdvertisementsTab();
}

async function loadAdvertisementsTab() {
    await ensureListingMeta();
    renderAdTypeTabs();

    try {
        const search = document.getElementById('ad-search-input')?.value.trim() || '';
        const city = document.getElementById('ad-filter-city')?.value || '';
        const region = document.getElementById('ad-filter-region')?.value || '';
        const type = selectedAdTypeFilter();
        const active = document.getElementById('ad-filter-active')?.value || '';

        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (city) params.append('city', city);
        if (region) params.append('region', region);
        if (type) {
            if (/^[a-f\d]{24}$/i.test(type)) params.append('unitType', type);
            else params.append('type', type);
        }
        if (active) params.append('active', active);

        const queryStr = params.toString() ? `?${params.toString()}` : '';
        const res = await apiFetch(`/api/v1/admin/advertisements${queryStr}`);
        state.advertisements = res.data?.advertisements || [];
        renderAdvertisementsGrid();
        populateBannerAdSelect();
    } catch (err) {
        console.error('Error loading advertisements:', err);
    }
}

const LISTING_GALLERY_MAX = 20;

function listingGalleryImages(ad) {
    if (!ad) return [];
    if (Array.isArray(ad.gallery)) return ad.gallery.filter(Boolean).slice(0, LISTING_GALLERY_MAX);
    const main = ad.image || '';
    const list = Array.isArray(ad.images) ? ad.images : [];
    return list.filter((img) => img && img !== main).slice(0, LISTING_GALLERY_MAX);
}

function adImageSrc(img) {
    if (!img) return '';
    if (String(img).startsWith('http') || String(img).startsWith('/uploads/')) return img;
    return `/uploads/${img}`;
}

function renderAdvertisementsGrid() {
    const grid = document.getElementById('advertisements-grid');
    if (!grid) return;

    const roomsFilter = document.getElementById('ad-filter-rooms')?.value || '';
    const visibleAds = (state.advertisements || []).filter((ad) => {
        if (roomsFilter === 'rooms') return listingUsesRooms(ad);
        if (roomsFilter === 'unit') return !listingUsesRooms(ad);
        return true;
    });

    if (state.advertisements.length === 0) {
        grid.innerHTML = `<div class="ads-grid-empty">لا توجد إعلانات أو وحدات مطابقة للبحث. اضغط "إضافة إعلان جديد" للبدء.</div>`;
        return;
    }
    if (!visibleAds.length) {
        grid.innerHTML = `<div class="ads-grid-empty">لا توجد إعلانات مطابقة لهذا الفلتر.</div>`;
        return;
    }

    grid.innerHTML = visibleAds.map(ad => {
        const adId = ad.id || ad._id;
        const imgSrc = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : 'https://placehold.co/400x250?text=No+Image');
        const isActive = ad.active !== false;
        const pricing = ad.pricing || {};
        const finalPrice = pricing.finalPrice || ad.price || 0;
        const pricingUnit = pricing.pricingUnit || 'per_night';
        const pricingUnitLabel = {
            per_night: '/ ليلة',
            per_hour: '/ ساعة',
            per_day: '/ يوم',
            per_trip: '/ رحلة',
            per_ticket: '/ تذكرة',
            fixed: 'سعر ثابت',
        }[pricingUnit] || '';
        const ut = ad.unitType;
        const typeName = ut ? (fieldText(ut)) : (ad.type || 'وحدة');
        const cityName = ad.city?.name || (state.cities.find(c => (c.id || c._id) === (ad.city?._id || ad.city))?.name || '');
        const regionName = ad.region?.name || (state.regions.find(r => (r.id || r._id) === (ad.region?._id || ad.region))?.name || '');
        const place = [cityName, regionName].filter(Boolean).join(' · ') || ad.location || 'بدون موقع';
        const ownerName = ad.owner ? (ad.owner.name || ad.owner.email || 'صاحب الإعلان') : 'بدون مالك';
        const statusLabel = isActive ? 'نشط' : 'معطل';
        const usesRooms = listingUsesRooms(ad);
        const kindClass = usesRooms ? 'is-rooms' : 'is-unit';
        const kindText = listingKindLabel(ad);
        const manageTab = usesRooms ? 'owner-rooms' : 'owner-spaces';
        const manageLabel = usesRooms ? 'الغرف' : 'المساحات';

        return `
            <article class="ad-card${isActive ? '' : ' is-inactive'}" data-ad-id="${escapeHtmlText(String(adId))}">
                <div class="ad-card-media">
                    <img src="${imgSrc}" alt="${escapeHtmlText(ad.title || '')}" loading="lazy" onerror="this.src='https://placehold.co/400x250?text=No+Image'">
                    <span class="listing-kind-badge ${kindClass}">${kindText}</span>
                </div>
                <div class="ad-card-body">
                    <div class="ad-card-title">${escapeHtmlText(ad.title || 'إعلان بدون عنوان')}</div>
                    <div class="ad-card-meta">${escapeHtmlText(typeName)} · ${escapeHtmlText(place)}</div>
                    <div class="ad-card-price">${dashboardMoney(finalPrice)} <span class="ad-card-meta">${pricingUnitLabel}</span></div>
                    <div class="ad-card-meta">${escapeHtmlText(ownerName)}</div>
                    <label class="ad-card-status-row" title="تفعيل أو إيقاف الإعلان">
                        <span class="ad-card-status-label">${statusLabel}</span>
                        <span class="switch">
                            <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleAdvertisementActive('${adId}', this)">
                            <span class="slider"></span>
                        </span>
                    </label>
                    <div class="ad-card-actions">
                        <button type="button" onclick="openAdWorkspace('${adId}')" class="gold-btn">إدارة</button>
                        ${ad.booking?.mode === 'ticket' ? `<a href="/dream-park?id=${adId}" target="_blank" rel="noopener" class="btn-secondary">معاينة الحجز</a>` : `<button type="button" onclick="openAdWorkspace('${adId}', '${manageTab}')" class="btn-secondary">${manageLabel}</button>`}
                        <button type="button" onclick="deleteAdvertisement('${adId}')" class="btn-danger">${t('delete')}</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

async function toggleAdvertisementActive(adId, input) {
    const ad = state.advertisements.find((item) => String(item.id || item._id) === String(adId));
    if (!ad || !input) return;

    const newActive = Boolean(input.checked);
    const previous = ad.active !== false;
    if (newActive === previous) return;

    input.disabled = true;
    ad.active = newActive;
    const card = input.closest('.ad-card');
    const label = card?.querySelector('.ad-card-status-label');
    if (card) card.classList.toggle('is-inactive', !newActive);
    if (label) label.textContent = newActive ? 'نشط' : 'معطل';

    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        showToast(newActive ? 'تم تفعيل الإعلان، أصبح معروضاً للعملاء' : 'تم إيقاف الإعلان، لن يظهر في نتائج البحث', 'success');

        const activeFilter = document.getElementById('ad-filter-active')?.value || '';
        if (activeFilter === 'true' || activeFilter === 'false') {
            await loadAdvertisementsTab();
            return;
        }
    } catch (err) {
        ad.active = previous;
        input.checked = previous;
        if (card) card.classList.toggle('is-inactive', !previous);
        if (label) label.textContent = previous ? 'نشط' : 'معطل';
    } finally {
        input.disabled = false;
    }
}

function populateAdCategorySelect() {
    const select = document.getElementById('ad-modal-category');
    if (!select) return;

    const currentVal = select.value;
    select.innerHTML = '<option value="">-- اختر التصنيف --</option>' + groupedCategoryOptionsHtml(currentVal);

    if (currentVal) select.value = currentVal;
}

function populateAdUnitTypeSelect() {
    const select = document.getElementById('ad-modal-unit-type');
    const filterSelect = document.getElementById('ad-filter-type');

    const optionsHtml = state.unitTypes.map(ut => {
        const id = ut.id || ut._id;
        return `<option value="${id}">${fieldText(ut)} (${ut.slug})</option>`;
    }).join('');

    if (select) {
        const currentVal = select.value;
        select.innerHTML = '<option value="">-- اختر نوع الوحدة --</option>' + optionsHtml;
        if (currentVal) select.value = currentVal;
    }

    if (filterSelect) {
        if (state.adTypeFilter && !filterSelect.value) filterSelect.value = state.adTypeFilter;
        else if (filterSelect.value) state.adTypeFilter = filterSelect.value;
    }

    renderAdTypeTabs();
}

async function onAdUnitTypeChanged(existingAttributes = {}) {
    const select = document.getElementById('ad-modal-unit-type');
    const wrapper = document.getElementById('ad-attributes-wrapper');
    const container = document.getElementById('ad-dynamic-attributes-container');
    const pricingUnitSelect = document.getElementById('ad-modal-pricing-unit');

    if (!select || !select.value) {
        if (wrapper) wrapper.classList.add('hidden');
        if (container) container.innerHTML = '';
        paintHtmlPreview('ad-modal-description', readHtmlEditor('ad-modal-description'));
        return;
    }

    const unitTypeId = select.value;
    const ut = state.unitTypes.find(u => (u.id || u._id) === unitTypeId);

    // Update pricing units dropdown based on unit type's allowed units
    if (ut && pricingUnitSelect) {
        const allowedUnits = ut.pricingUnits || ['per_night'];
        const unitLabels = {
            per_night: 'بالليلة (Per Night)',
            per_hour: 'بالساعة (Per Hour)',
            per_day: 'باليوم (Per Day)',
            per_trip: 'بالرحلة (Per Trip)',
            per_ticket: 'بالتذكرة (Per Ticket)',
            fixed: 'سعر ثابت (Fixed)',
        };
        pricingUnitSelect.innerHTML = allowedUnits.map(u => `<option value="${u}">${unitLabels[u] || u}</option>`).join('');
        if (ut.defaultPricingUnit && allowedUnits.includes(ut.defaultPricingUnit)) {
            pricingUnitSelect.value = ut.defaultPricingUnit;
        }
        syncListingMode('ad-modal');
    }

    // Fetch attributes of this unit type
    try {
        const res = await apiFetch(`/api/v1/admin/unit-types/${unitTypeId}/attributes`);
        const attrs = res.data?.attributes || [];

        if (attrs.length === 0) {
            if (wrapper) wrapper.classList.add('hidden');
            if (container) container.innerHTML = '';
            paintHtmlPreview('ad-modal-description', readHtmlEditor('ad-modal-description'));
            return;
        }

        if (wrapper) wrapper.classList.remove('hidden');

        // Render dynamic input controls for each attribute
        container.innerHTML = attrs.map(attr => {
            const key = attr.key;
            const currentVal = existingAttributes[key] !== undefined ? existingAttributes[key] : (attr.defaultValue || '');
            const isReq = attr.required;
            const label = `${fieldText(attr)} ${isReq ? '*' : ''} ${attr.unit ? `(${attr.unit})` : ''}`;

            let inputHtml = '';

            switch (attr.dataType) {
                case 'boolean': {
                    const isChecked = currentVal === true || currentVal === 'true' || currentVal === 1;
                    inputHtml = `
                        <div class="flex items-center pt-5">
                            <label class="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                                <input type="checkbox" name="attr_${key}" ${specFieldAttrs(attr)} ${isChecked ? 'checked' : ''} class="rounded text-[#2D4F2E] focus:ring-[#2D4F2E]">
                                <span>${label}</span>
                            </label>
                        </div>
                    `;
                    break;
                }

                case 'number': {
                    inputHtml = `
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${label}</label>
                            <input type="number" name="attr_${key}" ${specFieldAttrs(attr)} value="${currentVal}" ${isReq ? 'required' : ''} class="form-input text-xs" placeholder="مثال: 4">
                        </div>
                    `;
                    break;
                }

                case 'single_select': {
                    const opts = attr.options || [];
                    inputHtml = `
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${label}</label>
                            <select name="attr_${key}" ${specFieldAttrs(attr)} ${isReq ? 'required' : ''} class="form-select text-xs">
                                <option value="">-- اختر --</option>
                                ${opts.map(o => `<option value="${o}" ${o === currentVal ? 'selected' : ''}>${o}</option>`).join('')}
                            </select>
                        </div>
                    `;
                    break;
                }

                case 'multi_select': {
                    const opts = attr.options || [];
                    const selectedArr = Array.isArray(currentVal) ? currentVal : (currentVal ? String(currentVal).split(',') : []);
                    inputHtml = `
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${label} (متعدد)</label>
                            <div class="flex flex-wrap gap-2 bg-white p-2 rounded border border-slate-200">
                                ${opts.map(o => `
                                    <label class="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                                        <input type="checkbox" name="attr_${key}[]" value="${o}" ${specFieldAttrs(attr)} ${selectedArr.includes(o) ? 'checked' : ''} class="rounded text-[#2D4F2E]">
                                        <span>${o}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `;
                    break;
                }

                case 'date': {
                    const dateStr = currentVal ? new Date(currentVal).toISOString().split('T')[0] : '';
                    inputHtml = `
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${label}</label>
                            <input type="date" name="attr_${key}" ${specFieldAttrs(attr)} value="${dateStr}" ${isReq ? 'required' : ''} class="form-input text-xs">
                        </div>
                    `;
                    break;
                }

                case 'string':
                default: {
                    inputHtml = `
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${label}</label>
                            <input type="text" name="attr_${key}" ${specFieldAttrs(attr)} value="${currentVal}" ${isReq ? 'required' : ''} class="form-input text-xs" placeholder="${fieldText(attr)}">
                        </div>
                    `;
                    break;
                }
            }

            return inputHtml;
        }).join('');
        paintHtmlPreview('ad-modal-description', readHtmlEditor('ad-modal-description'));
    } catch (err) {
        console.error('Error fetching unit attributes:', err);
    }
}

function calculateAdFinalPrice() {
    const base = Number(document.getElementById('ad-modal-base-price')?.value) || 0;
    const discountType = document.getElementById('ad-modal-discount-type')?.value || 'none';
    const discountVal = Number(document.getElementById('ad-modal-discount-value')?.value) || 0;

    let final = base;
    if (discountType === 'percentage') {
        const pct = Math.min(100, Math.max(0, discountVal));
        final = Math.max(0, base - (base * pct) / 100);
    } else if (discountType === 'fixed') {
        final = Math.max(0, base - discountVal);
    }

    final = Math.round(final * 100) / 100;

    const finalInput = document.getElementById('ad-modal-final-price');
    if (finalInput) finalInput.value = final;

    const summaryBadge = document.getElementById('ad-pricing-summary-badge');
    if (summaryBadge) summaryBadge.textContent = `السعر النهائي: ${dashboardMoney(final)}`;
}

// ─── ADVERTISEMENT MAP PICKER ─────────────────────────────────────────────────
let adMapInstance = null;
let adMapMarker = null;

function getAdMarkerIcon() {
    if (typeof L === 'undefined') return null;
    return L.divIcon({
        className: 'kuba-map-marker-icon',
        html: `
            <div style="transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                <div style="background-color: #2D4F2E; color: white; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.35); border: 2px solid #ffffff;">
                    <i class="fas fa-location-dot" style="transform: rotate(45deg); font-size: 15px; color: #ffffff;"></i>
                </div>
                <div style="width: 10px; height: 4px; background: rgba(0,0,0,0.35); border-radius: 50%; margin-top: 1px; filter: blur(0.5px);"></div>
            </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
    });
}

let adMapRegionLayers = [];

function drawRegionZonesOnAdMap() {
    if (!adMapInstance) return;

    adMapRegionLayers.forEach(l => adMapInstance.removeLayer(l));
    adMapRegionLayers = [];

    // Draw City zones
    if (Array.isArray(state.cities)) {
        state.cities.forEach(c => {
            if (c.active !== false && Array.isArray(c.points) && c.points.length >= 3) {
                const latLngs = c.points.map(p => [p.latitude, p.longitude]);
                const poly = L.polygon(latLngs, {
                    color: c.color || '#2D4F2E',
                    weight: 3,
                    fillColor: c.color || '#2D4F2E',
                    fillOpacity: 0.12,
                }).addTo(adMapInstance);

                poly.bindTooltip(`<b>مدينة: ${c.name}</b>`, { sticky: true });
                adMapRegionLayers.push(poly);
            }
        });
    }

    // Draw Region zones
    if (Array.isArray(state.regions)) {
        state.regions.forEach(r => {
            if (r.active !== false && Array.isArray(r.points) && r.points.length >= 3) {
                const latLngs = r.points.map(p => [p.latitude, p.longitude]);
                const poly = L.polygon(latLngs, {
                    color: r.color || '#2D4F2E',
                    weight: 2,
                    dashArray: '4, 4',
                    fillColor: r.color || '#2D4F2E',
                    fillOpacity: 0.20,
                }).addTo(adMapInstance);

                poly.bindTooltip(`<b>منطقة: ${r.name}</b>`, { sticky: true });
                adMapRegionLayers.push(poly);
            }
        });
    }
}

function initAdMapPicker() {
    if (typeof L === 'undefined') {
        setMapLoading('ad-map-picker', true);
        ensureLeaflet().then(() => initAdMapPicker()).catch(() => setMapLoading('ad-map-picker', false));
        return;
    }
    const container = document.getElementById('ad-map-picker');
    if (!container) return;

    if (!adMapInstance) {
        adMapInstance = L.map('ad-map-picker', {
            center: [27.041086, 33.891272],
            zoom: 16,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 21,
            attribution: '&copy; Google Maps',
        }).addTo(adMapInstance);

        adMapInstance.on('click', (e) => {
            setAdMapCoordinates(e.latlng.lat, e.latlng.lng, false);
        });
    }

    setMapLoading('ad-map-picker', false);
    setTimeout(() => {
        if (adMapInstance) {
            adMapInstance.invalidateSize();
            drawRegionZonesOnAdMap();
        }
    }, 80);
}

function setAdMapCoordinates(lat, lng, panTo = true) {
    if (typeof L === 'undefined') return;
    initAdMapPicker();
    if (!adMapInstance) return;

    const numLat = Number(Number(lat).toFixed(6));
    const numLng = Number(Number(lng).toFixed(6));

    const latInput = document.getElementById('ad-modal-latitude');
    const lngInput = document.getElementById('ad-modal-longitude');
    if (latInput) latInput.value = numLat;
    if (lngInput) lngInput.value = numLng;

    const badge = document.getElementById('ad-map-coords-badge');
    const badgeText = document.getElementById('ad-map-coords-text');
    if (badge && badgeText) {
        badgeText.textContent = `${numLat}, ${numLng}`;
        badge.classList.remove('hidden');
    }

    // Auto-detect matching city zone if ad is placed inside a city zone!
    const matchedCity = findCityForPointClient(numLat, numLng, state.cities);
    const citySelect = document.getElementById('ad-modal-city');
    if (matchedCity && citySelect) {
        const cityId = matchedCity.id || matchedCity._id;
        if (citySelect.value !== cityId) {
            citySelect.value = cityId;
            onAdModalCityChange();
        }
    }

    // Auto-detect matching region zone if ad is placed inside a region zone!
    const matchedRegion = findRegionForPointClient(numLat, numLng, state.regions);
    const regionSelect = document.getElementById('ad-modal-region');
    if (matchedRegion && regionSelect) {
        const targetId = matchedRegion.id || matchedRegion._id;
        if (regionSelect.value !== targetId) {
            regionSelect.value = targetId;
            showToast(`📍 تم تحديد منطقة "${matchedRegion.name}" تلقائياً لوقوع الإعلان داخل نطاقها الجغرافي!`, 'info');
        }
    }

    const icon = getAdMarkerIcon();

    if (adMapMarker) {
        adMapMarker.setLatLng([numLat, numLng]);
    } else {
        adMapMarker = L.marker([numLat, numLng], {
            icon: icon,
            draggable: true,
        }).addTo(adMapInstance);

        adMapMarker.on('dragend', () => {
            const pos = adMapMarker.getLatLng();
            setAdMapCoordinates(pos.lat, pos.lng, false);
        });
    }

    if (panTo) {
        adMapInstance.setView([numLat, numLng], Math.max(adMapInstance.getZoom(), 17));
    }
}

function clearAdCoordinates() {
    const latInput = document.getElementById('ad-modal-latitude');
    const lngInput = document.getElementById('ad-modal-longitude');
    if (latInput) latInput.value = '';
    if (lngInput) lngInput.value = '';

    const badge = document.getElementById('ad-map-coords-badge');
    if (badge) badge.classList.add('hidden');

    if (adMapMarker && adMapInstance) {
        adMapInstance.removeLayer(adMapMarker);
        adMapMarker = null;
    }
}

function onAdCoordinateInput() {
    const latVal = document.getElementById('ad-modal-latitude')?.value;
    const lngVal = document.getElementById('ad-modal-longitude')?.value;

    if (!latVal && !lngVal) {
        clearAdCoordinates();
        return;
    }

    const lat = parseFloat(latVal);
    const lng = parseFloat(lngVal);

    if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        setAdMapCoordinates(lat, lng, true);
    }
}

function getCurrentLocationForAd() {
    if (!navigator.geolocation) {
        showToast('خاصية تحديد الموقع الجغرافي غير مدعومة في متصفحك', 'error');
        return;
    }
    showToast('جاري تحديد موقعك الجغرافي الحالي...', 'info');
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            setAdMapCoordinates(latitude, longitude, true);
            showToast('تم تحديد الموقع بنجاح على الخريطة', 'success');
        },
        (err) => {
            console.error('Geolocation error:', err);
            showToast('تعذر الحصول على الموقع الجغرافي. تأكد من تفعيل صلاحية الموقع للمتصفح.', 'error');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

let activeMapPulseCircle = null;
let currentFullscreenMapType = null;

function parseCoordsString(str) {
    if (!str || typeof str !== 'string') return null;
    const cleaned = str.trim().replace(/[^\d.,\s-]/g, ' ');
    const parts = cleaned.split(/[\s,]+/).filter(Boolean).map(Number);
    if (parts.length >= 2) {
        const lat = parts[0];
        const lng = parts[1];
        if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
            return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
        }
    }
    return null;
}

function handleAdCoordPaste(e) {
    const text = (e.clipboardData || window.clipboardData)?.getData('text');
    if (!text) return;
    const parsed = parseCoordsString(text);
    if (!parsed) return;
    e.preventDefault();
    const latInput = document.getElementById('ad-modal-latitude');
    const lngInput = document.getElementById('ad-modal-longitude');
    if (latInput) latInput.value = parsed.lat;
    if (lngInput) lngInput.value = parsed.lng;
    applyAdCoordinatesFromInputs();
}

function applyAdCoordinatesFromInputs() {
    const latInput = document.getElementById('ad-modal-latitude');
    const lngInput = document.getElementById('ad-modal-longitude');
    if (!latInput || !lngInput) return;

    let latVal = latInput.value.trim();
    let lngVal = lngInput.value.trim();

    const parsed = parseCoordsString(`${latVal}, ${lngVal}`) || parseCoordsString(latVal) || parseCoordsString(lngVal);
    if (parsed) {
        latInput.value = parsed.lat;
        lngInput.value = parsed.lng;
        initAdMapPicker();
        setAdMapCoordinates(parsed.lat, parsed.lng, true);
        if (adMapInstance) {
            adMapInstance.setView([parsed.lat, parsed.lng], 17);
            addMapPulseEffect(adMapInstance, parsed.lat, parsed.lng);
        }
        showToast(`📍 تم تثبيت المؤشر على الإحداثيات: ${parsed.lat}, ${parsed.lng}`, 'success');
        return;
    }

    showToast('يرجى إدخال خط عرض وطول صحيحين (مثال: 30.044420 و 31.235712)', 'error');
}

function handleRegionCoordPaste(e) {
    const text = (e.clipboardData || window.clipboardData)?.getData('text');
    if (!text) return;
    const parsed = parseCoordsString(text);
    if (parsed) {
        e.preventDefault();
        const latInput = document.getElementById('region-nav-latitude');
        const lngInput = document.getElementById('region-nav-longitude');
        if (latInput) latInput.value = parsed.lat;
        if (lngInput) lngInput.value = parsed.lng;
        initRegionZoneMap();
        if (regionZoneMap) {
            regionZoneMap.setView([parsed.lat, parsed.lng], 16);
            addMapPulseEffect(regionZoneMap, parsed.lat, parsed.lng);
        }
        showToast(`📍 تم لصق الإحداثيات والانتقال للموقع: ${parsed.lat}, ${parsed.lng}`, 'success');
    }
}

function handleCityCoordPaste(e) {
    const text = (e.clipboardData || window.clipboardData)?.getData('text');
    if (!text) return;
    const parsed = parseCoordsString(text);
    if (parsed) {
        e.preventDefault();
        const latInput = document.getElementById('city-nav-latitude');
        const lngInput = document.getElementById('city-nav-longitude');
        if (latInput) latInput.value = parsed.lat;
        if (lngInput) lngInput.value = parsed.lng;
        initCityZoneMap();
        if (cityZoneMap) {
            cityZoneMap.setView([parsed.lat, parsed.lng], 16);
            addMapPulseEffect(cityZoneMap, parsed.lat, parsed.lng);
        }
        showToast(`📍 تم لصق الإحداثيات والانتقال للموقع: ${parsed.lat}, ${parsed.lng}`, 'success');
    }
}

function goToRegionCoordinates() {
    const latInput = document.getElementById('region-nav-latitude');
    const lngInput = document.getElementById('region-nav-longitude');
    if (!latInput || !lngInput) return;

    let latVal = latInput.value.trim();
    let lngVal = lngInput.value.trim();

    const parsed = parseCoordsString(`${latVal}, ${lngVal}`)
        || parseCoordsString(latVal)
        || parseCoordsString(lngVal);
    if (parsed) {
        latInput.value = parsed.lat;
        lngInput.value = parsed.lng;
        initRegionZoneMap();
        if (regionZoneMap) {
            regionZoneMap.setView([parsed.lat, parsed.lng], 16);
            addMapPulseEffect(regionZoneMap, parsed.lat, parsed.lng);
        }
        showToast(`📍 تم الانتقال لموقع الإحداثيات: ${parsed.lat}, ${parsed.lng}`, 'success');
    } else {
        showToast('يرجى إدخال خط عرض وطول صحيحين', 'error');
    }
}

function addRegionPointFromInputs() {
    const latInput = document.getElementById('region-nav-latitude');
    const lngInput = document.getElementById('region-nav-longitude');
    if (!latInput || !lngInput) return;

    let latVal = latInput.value.trim();
    let lngVal = lngInput.value.trim();

    const parsed = parseCoordsString(`${latVal}, ${lngVal}`) || parseCoordsString(latVal) || parseCoordsString(lngVal);
    if (parsed) {
        initRegionZoneMap();
        addRegionZonePoint(parsed.lat, parsed.lng);
        if (regionZoneMap) {
            regionZoneMap.setView([parsed.lat, parsed.lng], regionZoneMap.getZoom());
        }
        showToast(`✅ تمت إضافة النقطة (${parsed.lat}, ${parsed.lng}) إلى نطاق المنطقة`, 'success');
    } else {
        showToast('يرجى إدخال خط عرض وطول صحيحين لإضافة النقطة', 'error');
    }
}

function addMapPulseEffect(map, lat, lng) {
    if (!map || typeof L === 'undefined') return;
    if (activeMapPulseCircle) {
        try { map.removeLayer(activeMapPulseCircle); } catch (_) {}
        activeMapPulseCircle = null;
    }

    activeMapPulseCircle = L.circle([lat, lng], {
        radius: 350,
        color: '#2D4F2E',
        fillColor: '#2D4F2E',
        fillOpacity: 0.25,
        weight: 2
    }).addTo(map);

    setTimeout(() => {
        if (activeMapPulseCircle) {
            try { map.removeLayer(activeMapPulseCircle); } catch (_) {}
            activeMapPulseCircle = null;
        }
    }, 3500);
}

let fullscreenMapPlaceholder = null;
let fullscreenMapParent = null;

function getMapUi(type) {
    if (type === 'ad') {
        return {
            boxId: 'ad-map-box',
            btnId: 'ad-map-fullscreen-btn',
            textId: 'ad-map-fullscreen-text',
            openBtnId: 'ad-map-open-full-btn',
            init: () => initAdMapPicker(),
            getMap: () => adMapInstance,
        };
    }
    if (type === 'country') {
        return {
            boxId: 'country-map-box',
            btnId: 'country-map-fullscreen-btn',
            textId: 'country-map-fullscreen-text',
            openBtnId: 'country-map-open-full-btn',
            init: () => initCountryZoneMap(),
            getMap: () => countryZoneMap,
        };
    }
    if (type === 'city') {
        return {
            boxId: 'city-map-box',
            btnId: 'city-map-fullscreen-btn',
            textId: 'city-map-fullscreen-text',
            openBtnId: 'city-map-open-full-btn',
            init: () => initCityZoneMap(),
            getMap: () => cityZoneMap,
        };
    }
    if (type === 'region') {
        return {
            boxId: 'region-map-box',
            btnId: 'region-map-fullscreen-btn',
            textId: 'region-map-fullscreen-text',
            openBtnId: 'region-map-open-full-btn',
            init: () => initRegionZoneMap(),
            getMap: () => regionZoneMap,
        };
    }
    if (type === 'owner') {
        return {
            boxId: 'owner-map-box',
            btnId: 'owner-map-fullscreen-btn',
            textId: 'owner-map-fullscreen-text',
            openBtnId: 'owner-map-open-full-btn',
            init: () => initOwnerMapPicker(),
            getMap: () => state.ownerMapInstance,
        };
    }
    return {
        boxId: 'preview-map-box',
        btnId: 'preview-map-fullscreen-btn',
        textId: 'preview-map-fullscreen-text',
        openBtnId: 'preview-map-open-full-btn',
        init: () => {},
        getMap: () => regionPreviewMapInstance,
    };
}

function setMapFullscreenLabels(type, isFullscreen) {
    const ui = getMapUi(type);
    const btn = document.getElementById(ui.btnId);
    const text = document.getElementById(ui.textId);
    const openBtn = document.getElementById(ui.openBtnId);
    const openText = openBtn?.querySelector('span');
    const openIcon = openBtn?.querySelector('i');

    if (btn) {
        const icon = btn.querySelector('i');
        if (isFullscreen) {
            btn.classList.add('bg-slate-800', 'text-white');
            btn.classList.remove('bg-white', 'text-slate-700');
            if (icon) icon.className = 'fas fa-compress';
        } else {
            btn.classList.remove('bg-slate-800');
            if (type === 'preview') btn.classList.add('bg-white', 'text-slate-700');
            else btn.classList.add('bg-[#2D4F2E]', 'text-white');
            if (icon) icon.className = 'fas fa-expand';
        }
    }
    if (text) text.textContent = isFullscreen ? 'تصغير الخريطة (Esc)' : 'ملء الشاشة';
    if (openText) openText.textContent = isFullscreen ? 'إغلاق الخريطة الكاملة' : 'فتح الخريطة كاملة';
    if (openIcon) openIcon.className = isFullscreen ? 'fas fa-compress' : 'fas fa-expand';
}

function resizeMapSoon(map) {
    setTimeout(() => { if (map) map.invalidateSize(); }, 80);
    setTimeout(() => { if (map) map.invalidateSize(); }, 250);
    setTimeout(() => { if (map) map.invalidateSize(); }, 450);
}

function refreshOwnerMapStatus() {
    const lat = document.getElementById('owner-form-latitude')?.value;
    const lng = document.getElementById('owner-form-longitude')?.value;
    const el = document.getElementById('owner-map-status-text');
    if (el) el.textContent = lat && lng ? `الموقع محدد: ${lat} ، ${lng}` : 'لم يتم تحديد موقع بعد';
}

function toggleMapFullscreen(type) {
    const ui = getMapUi(type);
    const box = document.getElementById(ui.boxId);
    if (!box) return;

    ui.init();
    const targetMap = ui.getMap();
    const isFullscreen = box.classList.contains('kuba-map-fullscreen');

    if (isFullscreen) {
        exitMapFullscreen();
        return;
    }

    if (currentFullscreenMapType) exitMapFullscreen();

    fullscreenMapParent = box.parentNode;
    fullscreenMapPlaceholder = document.createComment('kuba-map-fullscreen');
    fullscreenMapParent.insertBefore(fullscreenMapPlaceholder, box);
    document.body.appendChild(box);

    box.classList.add('kuba-map-fullscreen');
    currentFullscreenMapType = type;
    setMapFullscreenLabels(type, true);
    document.body.style.overflow = 'hidden';
    resizeMapSoon(targetMap);
    showToast('الخريطة مفتوحة على الشاشة كاملة. اضغط Esc أو زر الإغلاق للرجوع.', 'info');
}

function exitMapFullscreen() {
    if (!currentFullscreenMapType) return;
    const type = currentFullscreenMapType;
    const ui = getMapUi(type);
    const box = document.getElementById(ui.boxId);

    if (box) {
        box.classList.remove('kuba-map-fullscreen');
        if (fullscreenMapParent && fullscreenMapPlaceholder) {
            fullscreenMapParent.insertBefore(box, fullscreenMapPlaceholder);
            fullscreenMapPlaceholder.remove();
        }
    }

    fullscreenMapParent = null;
    fullscreenMapPlaceholder = null;
    setMapFullscreenLabels(type, false);
    document.body.style.overflow = '';
    currentFullscreenMapType = null;
    resizeMapSoon(ui.getMap());
}

function toggleMapHeight(type) {
    const mapId = type === 'ad' ? 'ad-map-picker' : (type === 'country' ? 'country-zone-map' : (type === 'city' ? 'city-zone-map' : 'region-zone-map'));
    const textId = type === 'ad' ? 'ad-map-height-text' : (type === 'country' ? 'country-map-height-text' : (type === 'city' ? 'city-map-height-text' : 'region-map-height-text'));
    const mapEl = document.getElementById(mapId);
    const text = document.getElementById(textId);
    if (!mapEl) return;

    let targetMap = type === 'ad' ? adMapInstance : (type === 'country' ? countryZoneMap : (type === 'city' ? cityZoneMap : regionZoneMap));

    const isTall = mapEl.classList.contains('kuba-map-tall');
    if (isTall) {
        mapEl.classList.remove('kuba-map-tall');
        if (text) text.textContent = 'توسيع';
    } else {
        mapEl.classList.add('kuba-map-tall');
        if (text) text.textContent = 'تقليص';
    }

    setTimeout(() => {
        if (targetMap) targetMap.invalidateSize();
    }, 120);
    setTimeout(() => {
        if (targetMap) targetMap.invalidateSize();
    }, 280);
}

function escapeHtmlText(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

const PAYMENT_METHOD_LABELS = {
    cash: 'عند الوصول',
    on_arrival: 'عند الوصول',
    card: 'بطاقة',
    wallet: 'محفظة',
    online: 'دفع أونلاين',
    instapay: 'InstaPay',
    fawry: 'Fawry',
    meeza: 'Meeza',
};

function paymentMethodLabel(bookingOrMethod) {
    const booking = bookingOrMethod && typeof bookingOrMethod === 'object' ? bookingOrMethod : null;
    const method = booking ? booking.paymentMethod : bookingOrMethod;
    const stored = booking?.confirmation?.payment?.methodLabel || booking?.paymentMethodLabel;
    if (stored) return stored;
    return PAYMENT_METHOD_LABELS[method] || method || 'عند الوصول';
}

async function loadPaymentMethods() {
    const list = document.getElementById('payment-methods-list');
    try {
        const res = await apiFetch('/api/v1/admin/payment-methods');
        state.paymentMethods = res.data?.paymentMethods || [];
        renderPaymentMethods();
    } catch (err) {
        if (list) list.innerHTML = `<div class="card p-6 text-center text-xs text-rose-500">${escapeHtmlText(err.message)}</div>`;
    }
}

function renderPaymentMethods() {
    const list = document.getElementById('payment-methods-list');
    if (!list) return;
    const methods = state.paymentMethods || [];
    if (!methods.length) {
        list.innerHTML = '<div class="card p-6 text-center text-xs text-slate-400">لسه مفيش طرق دفع.</div>';
        return;
    }

    list.innerHTML = methods.map((method) => {
        const id = method.id || method._id;
        const builtin = method.builtin || method.kind === 'on_arrival';
        const name = method.name || method.key;
        const note = method.subtitle ? `<div class="text-[11px] text-slate-500 mt-0.5">${escapeHtmlText(method.subtitle)}</div>` : '';
        const status = method.active
            ? '<span class="badge badge-brand text-[10px]">ظاهرة في التطبيق</span>'
            : '<span class="badge text-[10px] bg-slate-100 text-slate-500">مخفية</span>';
        const actions = builtin
            ? `<button type="button" onclick="editPaymentMethod('${id}')" class="btn-secondary text-xs">تعديل الاسم</button>`
            : `<button type="button" onclick="editPaymentMethod('${id}')" class="btn-secondary text-xs">تعديل</button>
               <button type="button" onclick="togglePaymentMethod('${id}', ${method.active ? 'false' : 'true'})" class="btn-secondary text-xs">${method.active ? 'إخفاء' : 'إظهار'}</button>
               <button type="button" onclick="deletePaymentMethod('${id}')" class="btn-danger text-xs">حذف</button>`;
        return `
            <div class="card p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <div class="flex items-center gap-2">
                        <h3 class="font-bold text-slate-900 text-sm">${escapeHtmlText(name)}</h3>
                        ${builtin ? '<span class="badge text-[10px] bg-amber-50 text-amber-700">أساسية</span>' : status}
                    </div>
                    ${note}
                    <div class="text-[10px] text-slate-400 mt-1">${builtin ? 'بتظهر دايمًا في التطبيق' : escapeHtmlText(method.key || '')}${method.requiresTerms ? ' · تتطلب موافقة على الشروط' : ''}</div>
                </div>
                <div class="flex items-center gap-2">${actions}</div>
            </div>`;
    }).join('');
}

function resetPaymentMethodForm() {
    document.getElementById('payment-method-form')?.reset();
    const idInput = document.getElementById('payment-method-id');
    const title = document.getElementById('payment-method-form-title');
    const terms = document.getElementById('payment-method-terms');
    if (idInput) idInput.value = '';
    if (title) title.textContent = 'إضافة منصة دفع';
    if (terms) terms.disabled = false;
}

async function editPaymentMethod(id) {
    const pair = await fetchLangPair('/api/v1/admin/payment-methods', (res) => findRecord(res.data?.paymentMethods, id));
    const method = pair.en?.id ? pair.en : (state.paymentMethods || []).find((item) => String(item.id || item._id) === String(id));
    if (!method) return;
    const builtin = method.builtin || method.kind === 'on_arrival';
    document.getElementById('payment-method-id').value = id;
    document.getElementById('payment-method-name').value = pair.en?.name || method.name || '';
    document.getElementById('payment-method-name-ar').value = pair.ar?.name || '';
    document.getElementById('payment-method-subtitle').value = pair.en?.subtitle || '';
    document.getElementById('payment-method-subtitle-ar').value = pair.ar?.subtitle || '';
    const terms = document.getElementById('payment-method-terms');
    terms.checked = Boolean(method.requiresTerms);
    terms.disabled = builtin;
    document.getElementById('payment-method-form-title').textContent = builtin ? 'تعديل الدفع عند الوصول' : 'تعديل منصة الدفع';
    document.getElementById('payment-method-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function savePaymentMethod(event) {
    event.preventDefault();
    const id = document.getElementById('payment-method-id').value;
    const name = englishContent(document.getElementById('payment-method-name').value, { required: true });
    if (name == null) return;
    const subtitle = englishContent(document.getElementById('payment-method-subtitle').value);
    if (subtitle == null) return;
    const body = {
        name,
        nameAr: document.getElementById('payment-method-name-ar').value.trim(),
        subtitle,
        subtitleAr: document.getElementById('payment-method-subtitle-ar').value.trim(),
        requiresTerms: document.getElementById('payment-method-terms').checked,
    };
    if (id) {
        await apiFetch(`/api/v1/admin/payment-methods/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
    } else {
        await apiFetch('/api/v1/admin/payment-methods', { method: 'POST', body: JSON.stringify(body) });
    }
    showToast('تم حفظ طريقة الدفع', 'success');
    resetPaymentMethodForm();
    loadPaymentMethods();
}

async function togglePaymentMethod(id, active) {
    await apiFetch(`/api/v1/admin/payment-methods/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ active }),
    });
    showToast(active ? 'المنصة ظهرت في التطبيق' : 'المنصة اتأخفت من التطبيق', 'success');
    loadPaymentMethods();
}

async function deletePaymentMethod(id) {
    if (!confirm('حذف منصة الدفع دي؟ مش هتظهر في التطبيق بعد كده.')) return;
    await apiFetch(`/api/v1/admin/payment-methods/${id}`, { method: 'DELETE' });
    showToast('تم حذف منصة الدفع', 'success');
    if (document.getElementById('payment-method-id')?.value === id) resetPaymentMethodForm();
    loadPaymentMethods();
}

function dashboardMoney(amount) {
    return formatDashboardMoney(amount);
}

function listingPricingUnitShort(ad) {
    const unit = ad?.pricing?.pricingUnit || ad?.booking?.pricingUnit || 'per_night';
    const labels = state.lang === 'en'
        ? { per_night: 'night', per_hour: 'hour', per_day: 'day', per_trip: 'trip', per_ticket: 'ticket', fixed: '' }
        : { per_night: 'ليلة', per_hour: 'ساعة', per_day: 'يوم', per_trip: 'رحلة', per_ticket: 'تذكرة', fixed: '' };
    return labels[unit] ?? labels.per_night;
}

function listingOverviewDate(value) {
    if (!value) return '';
    return new Date(value).toLocaleDateString(state.lang === 'en' ? 'en-US' : 'ar-EG', { month: 'short', day: 'numeric' });
}

function bookingMoney(amount) {
    const value = Number(amount) || 0;
    const sign = value < 0 ? '−' : '';
    return `${sign}${dashboardMoney(Math.abs(value))}`;
}

function formatClock(value) {
    if (!/^\d{2}:\d{2}$/.test(String(value || ''))) return '';
    const [hours, minutes] = String(value).split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
}

function bookingContactPhone(guest = {}, customer = {}) {
    const raw = String(guest.phone || customer.phone || '').trim();
    if (!raw) return '';
    if (raw.startsWith('+') || raw.startsWith('00')) return raw;
    const code = String(guest.phoneCountryCode || '').replace(/[^\d]/g, '');
    const digits = raw.replace(/[^\d]/g, '');
    return code ? `+${code}${digits}` : raw;
}

function bookingPlanItems(booking) {
    return Array.isArray(booking?.items) ? booking.items : [];
}

function isPlanBooking(booking) {
    return booking?.bookingType === 'plan' || bookingPlanItems(booking).length > 1;
}

const PLAN_TYPE_LABELS = {
    hotel: 'فندق',
    chalet: 'شاليه',
    yacht: 'يخت',
    golf_car: 'جولف كار',
    villa: 'فيلا',
    apartment: 'شقة',
    plan: 'خطة رحلة',
    general: 'نشاط',
};

function planItemTitle(item) {
    const ad = item?.advertisement && typeof item.advertisement === 'object' ? item.advertisement : {};
    const room = item?.room && typeof item.room === 'object' ? item.room : null;
    const snap = item?.staySnapshot || {};
    return fieldText(snap, 'title') || fieldText(room, 'title') || fieldText(ad, 'title') || (state.lang === 'ar' ? 'عنصر' : 'Item');
}

function planItemWhen(item) {
    const start = item?.startDate ? new Date(item.startDate) : null;
    const end = item?.endDate ? new Date(item.endDate) : null;
    if (!start || Number.isNaN(start.getTime())) return '—';
    const withTime = item.pricingUnit === 'per_hour' || item.bookingType === 'yacht' || item.bookingType === 'golf_car';
    const dateText = start.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
    if (!withTime) {
        const endText = end && !Number.isNaN(end.getTime())
            ? end.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })
            : '';
        return endText ? `${dateText} → ${endText}` : dateText;
    }
    const clock = (value) => value.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
    const endClock = end && !Number.isNaN(end.getTime()) ? clock(end) : '';
    return `${dateText} · ${clock(start)}${endClock ? ` – ${endClock}` : ''}`;
}

function bookingPlanItemsHtml(booking) {
    const items = bookingPlanItems(booking);
    if (!isPlanBooking(booking) || !items.length) return '';
    const rows = items.map((item) => {
        const typeAr = PLAN_TYPE_LABELS[item.bookingType] || item.bookingType || '';
        const type = state.lang === 'ar' ? typeAr : ({
            hotel: 'Hotel',
            chalet: 'Chalet',
            yacht: 'Yacht',
            golf_car: 'Golf cart',
            villa: 'Villa',
            apartment: 'Apartment',
            plan: 'Trip plan',
            general: 'Activity',
        }[item.bookingType] || item.bookingType || '');
        return `
            <div class="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <div class="min-w-0">
                    <div class="font-bold text-slate-900 text-xs">${escapeHtmlText(planItemTitle(item))}</div>
                    <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtmlText(type)} · ${escapeHtmlText(planItemWhen(item))}</div>
                </div>
                <div class="font-bold text-[#2D4F2E] text-xs shrink-0">${dashboardMoney(item.totalPrice || 0)}</div>
            </div>`;
    }).join('');
    return `
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fas fa-route text-[#2D4F2E]"></i>
                <span>عناصر خطة الرحلة</span>
            </div>
            <div class="space-y-2">${rows}</div>
        </div>`;
}

function bookingLinesHtml(quote) {
    if (!quote || !Array.isArray(quote.lines) || !quote.lines.length) return '';
    const rows = quote.lines.map((line) => `
        <div class="flex items-center justify-between gap-3 text-xs">
            <span class="text-slate-600">${escapeHtmlText(line.label || '')}</span>
            <span class="font-bold ${Number(line.amount) < 0 ? 'text-emerald-700' : 'text-slate-800'}">${bookingMoney(line.amount)}</span>
        </div>
    `).join('');
    return `${rows}
        <div class="flex items-center justify-between gap-3 text-sm pt-1 border-t border-slate-200">
            <span class="font-bold text-slate-900">الإجمالي</span>
            <span class="font-black text-[#2D4F2E]">${bookingMoney(quote.total)}</span>
        </div>`;
}

function addStayAddonRow(prefix, addon = {}) {
    const box = document.getElementById(`${prefix}-stay-addons`);
    if (!box) return;
    const row = document.createElement('div');
    row.className = 'stay-addon-row grid grid-cols-1 sm:grid-cols-12 gap-2';
    row.innerHTML = `
        <input data-addon="title" class="hidden" value="${escapeHtmlText(addon.title || '')}">
        <input data-addon="titleAr" class="form-input text-xs sm:col-span-4" placeholder="اسم الإضافة" value="${escapeHtmlText(addon.titleAr || addon.title || '')}">
        <input data-addon="description" class="hidden" value="${escapeHtmlText(addon.description || '')}">
        <input data-addon="descriptionAr" class="form-input text-xs sm:col-span-4" placeholder="وصف الإضافة" value="${escapeHtmlText(addon.descriptionAr || addon.description || '')}">
        <input data-addon="price" type="number" min="0" step="any" class="form-input text-xs sm:col-span-2" placeholder="السعر بالدولار" value="${addon.price ?? ''}">
        <select data-addon="category" class="form-select text-xs sm:col-span-2">
            <option value="meal" ${addon.category === 'meal' ? 'selected' : ''}>وجبة</option>
            <option value="extra" ${addon.category !== 'meal' ? 'selected' : ''}>إضافة</option>
        </select>
        <input type="hidden" data-addon="id" value="${escapeHtmlText(addon.id || addon._id || '')}">
        <button type="button" class="btn-secondary text-[11px] sm:col-span-2" onclick="this.closest('.stay-addon-row').remove()">حذف</button>
    `;
    box.appendChild(row);
}

function fillStayFields(prefix, stay = {}) {
    const setValue = (name, value) => {
        const el = document.getElementById(`${prefix}-${name}`);
        if (el) el.value = value ?? '';
    };
    setValue('cleaning-fee', stay.cleaningFee ?? '');
    setValue('service-percent', stay.serviceFeePercent ?? '');
    setValue('tax-percent', stay.taxPercent ?? '');
    setValue('tax-label', stay.taxLabel || '');
    setValue('tax-label-ar', stay.taxLabelAr || '');
    setValue('checkin', stay.checkInTime || '');
    setValue('checkout', stay.checkOutTime || '');
    setValue('cancel-days', stay.freeCancellationDays ?? '');
    const breakfast = document.getElementById(`${prefix}-breakfast`);
    if (breakfast) breakfast.checked = stay.breakfastIncluded === true;
    const box = document.getElementById(`${prefix}-stay-addons`);
    if (box) box.innerHTML = '';
    (stay.addOns || []).forEach((addon) => addStayAddonRow(prefix, addon));
}

function readStayFields(prefix) {
    const numberValue = (name) => {
        const el = document.getElementById(`${prefix}-${name}`);
        if (!el || el.value === '') return undefined;
        const value = Number(el.value);
        return Number.isFinite(value) ? value : undefined;
    };
    const textValue = (name) => document.getElementById(`${prefix}-${name}`)?.value?.trim() || '';
    const stay = {
        cleaningFee: numberValue('cleaning-fee') ?? 0,
        serviceFeePercent: numberValue('service-percent') ?? 0,
        taxPercent: numberValue('tax-percent') ?? 0,
        taxLabel: '',
        taxLabelAr: textValue('tax-label-ar'),
        breakfastIncluded: document.getElementById(`${prefix}-breakfast`)?.checked === true,
        addOns: [],
    };
    const taxLabel = englishContent(textValue('tax-label') || 'VAT');
    if (taxLabel == null) return null;
    stay.taxLabel = taxLabel;
    const cancelDays = numberValue('cancel-days');
    if (cancelDays !== undefined) stay.freeCancellationDays = cancelDays;
    if (textValue('checkin')) stay.checkInTime = textValue('checkin');
    if (textValue('checkout')) stay.checkOutTime = textValue('checkout');

    let invalid = false;
    document.querySelectorAll(`#${prefix}-stay-addons .stay-addon-row`).forEach((row) => {
        if (invalid) return;
        const titleAr = row.querySelector('[data-addon="titleAr"]')?.value.trim() || '';
        const descriptionAr = row.querySelector('[data-addon="descriptionAr"]')?.value.trim() || '';
        const title = englishContent(row.querySelector('[data-addon="title"]')?.value || '');
        const description = englishContent(row.querySelector('[data-addon="description"]')?.value || '');
        const price = Number(row.querySelector('[data-addon="price"]')?.value);
        if (title == null || description == null) {
            invalid = true;
            return;
        }
        if (!title && !titleAr && !description && !descriptionAr) return;
        if (!title || !Number.isFinite(price) || price < 0) {
            showToast(state.lang === 'ar' ? 'اكتب اسم الإضافة بالإنجليزي' : 'Enter the add-on name in English', 'error');
            invalid = true;
            return;
        }
        const addon = {
            title,
            titleAr,
            description,
            descriptionAr,
            price,
            category: row.querySelector('[data-addon="category"]')?.value === 'meal' ? 'meal' : 'extra',
            active: true,
        };
        const id = row.querySelector('[data-addon="id"]')?.value;
        if (id) addon.id = id;
        stay.addOns.push(addon);
    });

    if (invalid) return null;
    return stay;
}

function syncListingMode(prefix) {
    const unit = document.getElementById(`${prefix}-pricing-unit`)?.value || '';
    const ticketMode = unit === 'per_ticket';
    document.getElementById(`${prefix}-stay-fields`)?.classList.toggle('hidden', ticketMode);
    document.getElementById(`${prefix}-ticket-section`)?.classList.toggle('hidden', !ticketMode);
    const addonTitle = document.querySelector(`#${prefix}-stay-addons`)?.previousElementSibling?.querySelector('span');
    if (addonTitle) addonTitle.textContent = ticketMode ? 'إضافات داخل المدينة (دريم زوو، لعبة مدفوعة...)' : 'وجبات وإضافات اختيارية';
    const preview = document.getElementById('ad-modal-ticket-preview');
    if (preview && prefix === 'ad-modal') {
        const id = state.editingAdvertisementId;
        preview.classList.toggle('hidden', !ticketMode || !id);
        if (id) preview.href = `/dream-park?id=${id}`;
    }
}

function addTicketRow(prefix, ticket = {}) {
    const box = document.getElementById(`${prefix}-tickets`);
    if (!box) return;
    const row = document.createElement('div');
    row.className = 'ticket-row p-3 border border-slate-200 rounded-xl bg-white space-y-2';
    row.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label class="text-[11px] font-semibold text-slate-600">اسم التذكرة بالعربي
                <input type="text" data-ticket="titleAr" class="form-input text-xs mt-1" placeholder="تذكرة سيلفر" value="${escapeHtmlText(ticket.titleAr || '')}">
            </label>
            <label class="text-[11px] font-semibold text-slate-600">الاسم بالإنجليزي
                <input type="text" data-ticket="title" class="form-input text-xs mt-1" dir="ltr" placeholder="Silver Ticket" value="${escapeHtmlText(ticket.title || '')}">
            </label>
        </div>
        <label class="text-[11px] font-semibold text-slate-600 block">التذكرة تشمل إيه
            <input type="text" data-ticket="descriptionAr" class="form-input text-xs mt-1" placeholder="دخول + ألعاب مجانية بدون حد" value="${escapeHtmlText(ticket.descriptionAr || ticket.description || '')}">
        </label>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label class="text-[11px] font-semibold text-slate-600">السعر بالدولار
                <input type="number" data-ticket="basePrice" min="0" step="any" class="form-input text-xs mt-1" value="${ticket.basePrice ?? ticket.finalPrice ?? ''}">
            </label>
            <label class="text-[11px] font-semibold text-slate-600">خصم %
                <input type="number" data-ticket="discountValue" min="0" step="any" class="form-input text-xs mt-1" value="${ticket.discountType === 'percentage' ? (ticket.discountValue || '') : ''}">
            </label>
            <label class="text-[11px] font-semibold text-slate-600">النوع
                <select data-ticket="audience" class="form-select text-xs mt-1">
                    <option value="adult" ${ticket.audience === 'adult' || !ticket.audience ? 'selected' : ''}>فرد</option>
                    <option value="child" ${ticket.audience === 'child' ? 'selected' : ''}>طفل</option>
                    <option value="family" ${ticket.audience === 'family' ? 'selected' : ''}>عائلي</option>
                    <option value="vip" ${ticket.audience === 'vip' ? 'selected' : ''}>جولدن / VIP</option>
                    <option value="group" ${ticket.audience === 'group' ? 'selected' : ''}>مجموعة</option>
                </select>
            </label>
            <button type="button" class="btn-danger text-[11px] self-end" onclick="this.closest('.ticket-row').remove()">حذف</button>
        </div>
        <input type="hidden" data-ticket="id" value="${escapeHtmlText(ticket.id || ticket._id || '')}">
    `;
    box.appendChild(row);
}

function fillTicketFields(prefix, tickets = []) {
    const box = document.getElementById(`${prefix}-tickets`);
    if (box) box.innerHTML = '';
    (Array.isArray(tickets) ? tickets : []).forEach((ticket) => addTicketRow(prefix, ticket));
}

function readTicketFields(prefix) {
    const tickets = [];
    let invalid = false;
    document.querySelectorAll(`#${prefix}-tickets .ticket-row`).forEach((row, index) => {
        if (invalid) return;
        const titleAr = row.querySelector('[data-ticket="titleAr"]')?.value.trim() || '';
        const title = englishContent(row.querySelector('[data-ticket="title"]')?.value || '');
        const descriptionAr = row.querySelector('[data-ticket="descriptionAr"]')?.value.trim() || '';
        const basePrice = Number(row.querySelector('[data-ticket="basePrice"]')?.value);
        const discountValue = Number(row.querySelector('[data-ticket="discountValue"]')?.value || 0);
        if (title == null) {
            invalid = true;
            return;
        }
        if (!title && !titleAr) return;
        if (!title || !Number.isFinite(basePrice) || basePrice < 0) {
            showToast(state.lang === 'ar' ? 'اكتب اسم التذكرة بالإنجليزي وسعرها' : 'Enter the ticket name in English and its price', 'error');
            invalid = true;
            return;
        }
        const ticket = {
            title,
            titleAr,
            description: descriptionAr,
            descriptionAr,
            audience: row.querySelector('[data-ticket="audience"]')?.value || 'adult',
            basePrice,
            discountType: discountValue > 0 ? 'percentage' : 'none',
            discountValue: discountValue > 0 ? discountValue : 0,
            active: true,
            order: index + 1,
        };
        const id = row.querySelector('[data-ticket="id"]')?.value;
        if (id) ticket.id = id;
        tickets.push(ticket);
    });
    if (invalid) return null;
    return tickets;
}

function bookingPoliciesHtml(policy) {
    if (!policy) return '';
    const text = typeof policy === 'string'
        ? policy
        : (policy.content || policy.contentAr || policy.contentEn || '');
    if (!text) return '';
    const title = typeof policy === 'object' ? (policy.title || policy.titleAr || policy.titleEn || 'سياسة الإلغاء والاسترجاع') : 'سياسة الإلغاء والاسترجاع';
    return `
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fas fa-file-contract text-[#2D4F2E]"></i>
                <span>${escapeHtmlText(title)}</span>
            </div>
            <div class="text-xs whitespace-pre-line">${escapeHtmlText(text)}</div>
        </div>`;
}

function htmlEditorIsEmpty(area) {
    return !String(area?.textContent || '').replace(/\u00a0/g, '').trim();
}

const DESCRIPTION_SPEC_SOURCES = {
    'ad-modal-description': 'ad-dynamic-attributes-container',
    'owner-form-description': 'owner-dynamic-attributes-container',
};

function specFieldAttrs(attr) {
    const key = attr.key || attr.name || '';
    const label = attr.name || attr.label || attr.nameAr || key;
    const unit = attr.unit || '';
    const type = attr.dataType || attr.type || 'string';
    const show = attr.showInDetails === false ? '0' : '1';
    return `data-spec-key="${escapeHtmlText(key)}" data-spec-label="${escapeHtmlText(label)}" data-spec-unit="${escapeHtmlText(unit)}" data-spec-type="${escapeHtmlText(type)}" data-spec-show="${show}"`;
}

function descriptionForEditor(ad) {
    if (!ad) return '';
    if (ad.descriptionSource != null) return ad.descriptionSource;
    return String(ad.description || '').replace(/<div class="ad-auto-specs">[\s\S]*?<\/div>/gi, '').trim();
}

function buildLiveSpecsHtml(container) {
    if (!container) return '';
    const groups = new Map();
    container.querySelectorAll('[data-spec-key]').forEach((el) => {
        if (el.getAttribute('data-spec-show') === '0') return;
        const key = el.getAttribute('data-spec-key');
        if (!groups.has(key)) {
            groups.set(key, {
                label: el.getAttribute('data-spec-label') || key,
                unit: el.getAttribute('data-spec-unit') || '',
                type: el.getAttribute('data-spec-type') || 'string',
                els: [],
            });
        }
        groups.get(key).els.push(el);
    });

    const items = [];
    groups.forEach((group) => {
        let value = '';
        if (group.type === 'boolean') {
            value = group.els.some((el) => el.checked) ? 'Yes' : '';
        } else if (group.type === 'multi_select') {
            value = group.els.filter((el) => el.checked).map((el) => el.value).filter(Boolean).join(', ');
        } else {
            const raw = String(group.els[0]?.value || '').trim();
            if (raw) value = group.unit ? `${raw} ${group.unit}` : raw;
        }
        if (!value) return;
        items.push(`<p class="spec-line">• ${escapeHtmlText(group.label)}: ${escapeHtmlText(value)}</p>`);
    });

    if (!items.length) return '';
    return `<h3>Specifications</h3>${items.join('')}`;
}

function paintHtmlPreview(id, html) {
    const field = document.getElementById(id);
    const preview = document.getElementById(`${id}-preview`);
    const value = html || '';
    if (field) field.value = value;
    if (!preview) return;
    const sourceId = DESCRIPTION_SPEC_SOURCES[id];
    const specs = buildLiveSpecsHtml(sourceId ? document.getElementById(sourceId) : null);
    const combined = [value, specs].filter(Boolean).join('');
    preview.innerHTML = combined.trim()
        ? combined
        : '<span class="text-slate-400 text-xs">ستظهر التفاصيل هنا بشكل منظم...</span>';
}

function readHtmlEditor(id) {
    const root = document.querySelector(`[data-html-editor="${id}"]`);
    const area = root?.querySelector('.html-editor-area');
    if (!area) return (document.getElementById(id)?.value || '').trim();
    return htmlEditorIsEmpty(area) ? '' : area.innerHTML.trim();
}

function setHtmlEditor(id, html) {
    const root = document.querySelector(`[data-html-editor="${id}"]`);
    const area = root?.querySelector('.html-editor-area');
    const value = html || '';
    if (area) area.innerHTML = value;
    paintHtmlPreview(id, value);
}

function initHtmlEditors() {
    document.querySelectorAll('[data-html-editor]').forEach((root) => {
        if (root.dataset.bound === '1') return;
        root.dataset.bound = '1';
        const id = root.getAttribute('data-html-editor');
        const area = root.querySelector('.html-editor-area');
        if (!area) return;

        const sync = () => paintHtmlPreview(id, htmlEditorIsEmpty(area) ? '' : area.innerHTML.trim());

        root.querySelectorAll('[data-cmd]').forEach((btn) => {
            btn.addEventListener('mousedown', (event) => event.preventDefault());
            btn.addEventListener('click', () => {
                let command = btn.getAttribute('data-cmd');
                let value = btn.getAttribute('data-value');
                if (command === 'formatBlock' && value && value.charAt(0) !== '<') value = `<${value}>`;
                area.focus();
                document.execCommand(command, false, value);
                sync();
            });
        });
        area.addEventListener('input', sync);
    });

    Object.entries(DESCRIPTION_SPEC_SOURCES).forEach(([editorId, containerId]) => {
        const container = document.getElementById(containerId);
        if (!container || container.dataset.specBound === '1') return;
        container.dataset.specBound = '1';
        const sync = () => paintHtmlPreview(editorId, readHtmlEditor(editorId));
        container.addEventListener('input', sync);
        container.addEventListener('change', sync);
    });
}

function openAdDetailsPreview(adId) {
    const pools = [state.advertisements, state.ownerAds];
    let ad = null;
    pools.forEach((list) => {
        if (ad || !Array.isArray(list)) return;
        ad = list.find((item) => (item.id || item._id) === adId) || null;
    });
    if (!ad) return;

    const title = document.getElementById('ad-details-preview-title');
    const body = document.getElementById('ad-details-preview-body');
    if (title) title.textContent = ad.title || 'تفاصيل الإعلان';
    if (body) {
        body.innerHTML = ad.detailsHtml
            || '<p class="text-xs text-slate-400">لا توجد تفاصيل مكتوبة لهذا الإعلان بعد.</p>';
    }
    document.getElementById('ad-details-preview-modal')?.classList.add('active');
}

function openAddAdvertisementModal() {
    exitMapFullscreen();
    state.editingAdvertisementId = null;
    document.getElementById('advertisement-modal-title').textContent = t('addAdvertisement');
    document.getElementById('advertisement-form').reset();
    setHtmlEditor('ad-modal-description', '');
    setHtmlEditor('ad-modal-description-ar', '');
    document.getElementById('ad-modal-active').checked = true;
    const flashInput = document.getElementById('ad-modal-flashsale');
    if (flashInput) flashInput.checked = false;
    document.getElementById('ad-modal-preview').innerHTML = '';
    state.adGalleryKeep = [];
    const galleryInput = document.getElementById('ad-modal-gallery-files');
    if (galleryInput) galleryInput.value = '';
    const galleryPreview = document.getElementById('ad-modal-gallery-preview');
    if (galleryPreview) galleryPreview.innerHTML = '';
    renderAdGalleryExisting();

    populateLocationSelects();
    populateAdCategorySelect();
    populateAdUnitTypeSelect();
    populateAdOwnerSelect('');

    // Reset dynamic attributes
    document.getElementById('ad-attributes-wrapper')?.classList.add('hidden');
    document.getElementById('ad-dynamic-attributes-container').innerHTML = '';
    fillStayFields('ad-modal', {});
    fillTicketFields('ad-modal', []);
    syncListingMode('ad-modal');
    calculateAdFinalPrice();

    const mapUrlInput = document.getElementById('ad-modal-map-url');
    if (mapUrlInput) mapUrlInput.value = '';

    // Reset coordinates and map picker
    clearAdCoordinates();
    setTimeout(() => {
        initAdMapPicker();
        if (adMapInstance) {
            adMapInstance.invalidateSize();
            adMapInstance.setView([27.041086, 33.891272], 11);
        }
    }, 250);

    document.getElementById('advertisement-modal').classList.add('active');
}

async function openEditAdvertisementModal(adId) {
    exitMapFullscreen();
    let listed = state.advertisements.find(a => (a.id || a._id) === adId);
    if (!listed) {
        try {
            const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`);
            listed = res.data?.advertisement;
        } catch (err) {
            showToast(
                err.message || (state.lang === 'ar' ? 'تعذّر تحميل بيانات الإعلان' : 'Could not load listing details'),
                'error',
            );
            return;
        }
    }
    if (!listed) {
        showToast(state.lang === 'ar' ? 'الإعلان غير موجود' : 'Listing not found', 'warning');
        return;
    }

    if (!state.categories?.length || !state.unitTypes?.length || !state.cities?.length) {
        await Promise.all([loadCategories(), loadUnitTypes(), loadCitiesAndRegions()]);
    }

    const pair = await fetchLangPair(`/api/v1/admin/advertisements/${adId}`, (res) => res.data?.advertisement);
    const ad = pair.en.id || pair.en._id ? pair.en : listed;
    const ar = pair.ar.id || pair.ar._id ? pair.ar : {};

    state.editingAdvertisementId = adId;
    document.getElementById('advertisement-modal-title').textContent = `${t('edit')}: ${ar.title || ad.title}`;

    populateLocationSelects();
    populateAdCategorySelect();
    populateAdUnitTypeSelect();
    populateAdOwnerSelect(ad.owner?._id || ad.owner?.id || ad.owner || '');

    document.getElementById('ad-modal-title').value = ad.title || '';
    document.getElementById('ad-modal-title-ar').value = ar.title || '';
    document.getElementById('ad-modal-location').value = ad.location || '';
    document.getElementById('ad-modal-location-ar').value = ar.location || '';
    document.getElementById('ad-modal-address').value = ad.address || '';
    document.getElementById('ad-modal-address-ar').value = ar.address || '';
    const mapUrlInput = document.getElementById('ad-modal-map-url');
    if (mapUrlInput) mapUrlInput.value = ad.mapUrl || '';
    setHtmlEditor('ad-modal-description', descriptionForEditor(ad));
    setHtmlEditor('ad-modal-description-ar', descriptionForEditor(ar));
    document.getElementById('ad-modal-active').checked = ad.active !== false;
    const flashInput = document.getElementById('ad-modal-flashsale');
    if (flashInput) flashInput.checked = ad.isFlashSale === true;

    // Populate and sync coordinates with map picker
    const hasValidCoords = ad.latitude !== null && ad.latitude !== undefined && !isNaN(Number(ad.latitude)) &&
                           ad.longitude !== null && ad.longitude !== undefined && !isNaN(Number(ad.longitude));

    if (hasValidCoords) {
        document.getElementById('ad-modal-latitude').value = Number(ad.latitude);
        document.getElementById('ad-modal-longitude').value = Number(ad.longitude);
    } else {
        document.getElementById('ad-modal-latitude').value = '';
        document.getElementById('ad-modal-longitude').value = '';
    }

    setTimeout(() => {
        initAdMapPicker();
        if (adMapInstance) {
            adMapInstance.invalidateSize();
            if (hasValidCoords) {
                setAdMapCoordinates(Number(ad.latitude), Number(ad.longitude), true);
                adMapInstance.setView([Number(ad.latitude), Number(ad.longitude)], 17);
            } else {
                clearAdCoordinates();
                adMapInstance.setView([27.041086, 33.891272], 11);
            }
        }
    }, 250);

    const cityId = ad.city ? (ad.city._id || ad.city.id || ad.city) : '';
    const citySelect = document.getElementById('ad-modal-city');
    if (citySelect) {
        citySelect.value = cityId || '';
        onAdModalCityChange();
    }

    const regId = ad.region ? (ad.region._id || ad.region.id || ad.region) : '';
    const regSelect = document.getElementById('ad-modal-region');
    if (regSelect) regSelect.value = regId || '';

    const catId = ad.category ? (ad.category._id || ad.category.id || ad.category) : '';
    document.getElementById('ad-modal-category').value = catId || '';

    // Unit Type
    const utId = ad.unitType ? (ad.unitType._id || ad.unitType.id || ad.unitType) : '';
    const utSelect = document.getElementById('ad-modal-unit-type');
    if (utSelect && utId) {
        utSelect.value = utId;
    }

    // Pricing
    const p = ad.pricing || {};
    document.getElementById('ad-modal-base-price').value = p.basePrice || ad.price || '';
    document.getElementById('ad-modal-discount-type').value = p.discountType || 'none';
    document.getElementById('ad-modal-discount-value').value = p.discountValue || 0;
    document.getElementById('ad-modal-pricing-unit').value = p.pricingUnit || 'per_night';
    document.getElementById('ad-modal-min-duration').value = p.minDuration || 1;
    fillStayFields('ad-modal', mergeStayForForm(ad.stay || {}, ar.stay || {}));
    fillTicketFields('ad-modal', ad.tickets || []);
    syncListingMode('ad-modal');
    calculateAdFinalPrice();

    // Trigger dynamic attributes with existing values
    if (utId) {
        const localizedAttrs = (state.lang === 'ar' ? ar.attributes : ad.attributes) || ad.attributes || {};
        await onAdUnitTypeChanged(localizedAttrs);
    }

    const urlInput = document.getElementById('ad-modal-image-url');
    if (ad.image?.startsWith('http')) {
        urlInput.value = ad.image;
    } else {
        urlInput.value = '';
    }

    const preview = document.getElementById('ad-modal-preview');
    const imgSrc = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : '');
    preview.innerHTML = imgSrc ? `<img src="${imgSrc}" class="h-24 w-auto rounded border border-slate-300 object-cover mt-2">` : '';

    state.adGalleryKeep = listingGalleryImages(ad);
    const galleryInput = document.getElementById('ad-modal-gallery-files');
    if (galleryInput) galleryInput.value = '';
    const galleryPreview = document.getElementById('ad-modal-gallery-preview');
    if (galleryPreview) galleryPreview.innerHTML = '';
    renderAdGalleryExisting();

    document.getElementById('advertisement-modal').classList.add('active');
}

function previewAdMainImage(input) {
    const preview = document.getElementById('ad-modal-preview');
    const file = input?.files?.[0];
    if (!preview || !file) return;
    const url = URL.createObjectURL(file);
    preview.innerHTML = `<img src="${url}" class="h-24 w-auto rounded border border-slate-300 object-cover mt-2">`;
}

function updateAdGalleryCount() {
    const countEl = document.getElementById('ad-modal-gallery-count');
    if (!countEl) return;
    const pending = document.getElementById('ad-modal-gallery-files')?.files?.length || 0;
    const total = (state.adGalleryKeep?.length || 0) + pending;
    countEl.textContent = `${total}/${LISTING_GALLERY_MAX}`;
}

function renderAdGalleryExisting() {
    const box = document.getElementById('ad-modal-gallery-existing');
    updateAdGalleryCount();
    if (!box) return;

    const items = state.adGalleryKeep || [];
    if (!items.length) {
        box.innerHTML = '<span class="text-[11px] text-slate-400">لا توجد صور جاليري محفوظة</span>';
        return;
    }

    box.innerHTML = items.map((img, index) => `
        <div class="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-200">
            <img src="${adImageSrc(img)}" class="w-full h-full object-cover" alt="">
            <button type="button" onclick="removeAdGalleryImage(${index})" class="absolute top-0.5 end-0.5 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full leading-4 text-center cursor-pointer" title="حذف من الجاليري">&times;</button>
        </div>
    `).join('');
}

function removeAdGalleryImage(index) {
    if (!Array.isArray(state.adGalleryKeep)) state.adGalleryKeep = [];
    state.adGalleryKeep.splice(index, 1);
    renderAdGalleryExisting();
    previewAdGalleryFiles(document.getElementById('ad-modal-gallery-files'));
}

function previewAdGalleryFiles(input) {
    const preview = document.getElementById('ad-modal-gallery-preview');
    if (!input || !preview) return;

    const room = Math.max(0, LISTING_GALLERY_MAX - (state.adGalleryKeep?.length || 0));
    let files = Array.from(input.files || []);
    if (files.length > room) {
        showToast('يمكن إضافة 20 صورة جاليري كحد أقصى لكل إعلان', 'warning');
        const dt = new DataTransfer();
        files.slice(0, room).forEach((file) => dt.items.add(file));
        input.files = dt.files;
        files = Array.from(input.files);
    }

    preview.innerHTML = files.map((file) => {
        const url = URL.createObjectURL(file);
        return `<div class="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-200"><img src="${url}" class="w-full h-full object-cover" alt=""></div>`;
    }).join('');
    updateAdGalleryCount();
}

async function handleAdvertisementFormSubmit(e) {
    e.preventDefault();
    const titleAr = document.getElementById('ad-modal-title-ar').value.trim();
    const title = englishContent(document.getElementById('ad-modal-title').value, { required: true });
    if (title == null) return;
    const category = document.getElementById('ad-modal-category').value || null;
    const unitType = document.getElementById('ad-modal-unit-type').value || null;
    const city = document.getElementById('ad-modal-city')?.value || null;
    const region = document.getElementById('ad-modal-region')?.value || null;

    const basePrice = document.getElementById('ad-modal-base-price').value || 0;
    const discountType = document.getElementById('ad-modal-discount-type').value || 'none';
    const discountValue = document.getElementById('ad-modal-discount-value').value || 0;
    const pricingUnit = document.getElementById('ad-modal-pricing-unit').value || 'per_night';
    const minDuration = document.getElementById('ad-modal-min-duration').value || 1;

    const locationAr = document.getElementById('ad-modal-location-ar').value.trim();
    const location = englishContent(document.getElementById('ad-modal-location').value);
    if (location == null) return;
    const addressAr = document.getElementById('ad-modal-address-ar').value.trim();
    const address = englishContent(document.getElementById('ad-modal-address').value);
    if (address == null) return;
    const latVal = document.getElementById('ad-modal-latitude')?.value?.trim();
    const lngVal = document.getElementById('ad-modal-longitude')?.value?.trim();
    const latitude = (latVal !== '' && latVal !== undefined && !isNaN(Number(latVal))) ? Number(latVal) : null;
    const longitude = (lngVal !== '' && lngVal !== undefined && !isNaN(Number(lngVal))) ? Number(lngVal) : null;
    const mapUrl = document.getElementById('ad-modal-map-url')?.value?.trim() || '';

    const descriptionAr = readHtmlEditor('ad-modal-description-ar');
    const description = englishContent(readHtmlEditor('ad-modal-description'));
    if (description == null) return;
    const active = document.getElementById('ad-modal-active').checked;
    const isFlashSale = document.getElementById('ad-modal-flashsale')?.checked === true;
    const owner = document.getElementById('ad-modal-owner')?.value || null;
    const imageFile = document.getElementById('ad-modal-image-file').files[0];
    const imageUrl = document.getElementById('ad-modal-image-url').value.trim();
    const galleryFiles = Array.from(document.getElementById('ad-modal-gallery-files')?.files || []);
    const galleryKeep = Array.isArray(state.adGalleryKeep) ? state.adGalleryKeep : [];

    if (!category) {
        showToast('يرجى اختيار القسم (Category)', 'error');
        return;
    }

    if (galleryKeep.length + galleryFiles.length > LISTING_GALLERY_MAX) {
        showToast('يمكن إضافة 20 صورة جاليري كحد أقصى لكل إعلان', 'error');
        return;
    }

    // Collect dynamic attributes values
    const attributes = {};
    const attrInputs = document.querySelectorAll('#ad-dynamic-attributes-container input, #ad-dynamic-attributes-container select');
    attrInputs.forEach(input => {
        const name = input.name;
        if (!name || !name.startsWith('attr_')) return;
        const key = name.replace(/^attr_/, '').replace(/\[\]$/, '');

        if (input.type === 'checkbox') {
            if (name.endsWith('[]')) {
                if (!attributes[key]) attributes[key] = [];
                if (input.checked) attributes[key].push(input.value);
            } else {
                attributes[key] = input.checked;
            }
        } else if (input.type === 'number') {
            attributes[key] = input.value !== '' ? Number(input.value) : null;
        } else {
            attributes[key] = input.value !== '' ? input.value : null;
        }
    });

    const pricing = {
        basePrice: Number(basePrice),
        discountType,
        discountValue: Number(discountValue),
        pricingUnit,
        minDuration: Number(minDuration),
        currency: 'USD',
    };
    const stay = readStayFields('ad-modal');
    if (!stay) return;
    const tickets = readTicketFields('ad-modal');
    if (!tickets) return;

    let payload;
    const galleryPayload = JSON.stringify(galleryKeep);

    if (imageFile || galleryFiles.length > 0) {
        payload = new FormData();
        payload.append('title', title);
        payload.append('titleAr', titleAr);
        if (category) payload.append('category', category);
        if (unitType) payload.append('unitType', unitType);
        if (city) payload.append('city', city);
        if (region) payload.append('region', region);
        payload.append('pricing[basePrice]', basePrice);
        payload.append('pricing[currency]', 'USD');
        payload.append('pricing[discountType]', discountType);
        payload.append('pricing[discountValue]', discountValue);
        payload.append('pricing[pricingUnit]', pricingUnit);
        payload.append('pricing[minDuration]', minDuration);
        payload.append('stay', JSON.stringify(stay));
        payload.append('tickets', JSON.stringify(tickets));
        payload.append('location', location);
        payload.append('locationAr', locationAr);
        payload.append('address', address);
        payload.append('addressAr', addressAr);
        if (latitude !== null) payload.append('latitude', latitude);
        if (longitude !== null) payload.append('longitude', longitude);
        payload.append('mapUrl', mapUrl);
        payload.append('description', description);
        payload.append('descriptionAr', descriptionAr);
        payload.append('active', active);
        payload.append('isFlashSale', isFlashSale);
        if (owner) payload.append('owner', owner);
        payload.append('attributes', JSON.stringify(attributes));
        if (imageFile) payload.append('image', imageFile);
        else if (imageUrl) payload.append('image', imageUrl);
        payload.append('gallery', galleryPayload);
        payload.append('replaceImages', 'true');
        galleryFiles.forEach((file) => payload.append('images', file));
    } else {
        const bodyObj = {
            title,
            titleAr,
            owner: owner || null,
            category: category || null,
            unitType: unitType || null,
            city: city || null,
            region: region || null,
            pricing,
            stay,
            tickets,
            location,
            locationAr,
            address,
            addressAr,
            latitude,
            longitude,
            mapUrl,
            description,
            descriptionAr,
            active,
            isFlashSale,
            attributes,
            gallery: galleryKeep,
            replaceImages: true,
        };
        if (imageUrl) bodyObj.image = imageUrl;
        payload = JSON.stringify(bodyObj);
    }

    try {
        if (state.editingAdvertisementId) {
            await apiFetch(`/api/v1/admin/advertisements/${state.editingAdvertisementId}`, {
                method: 'PATCH',
                body: payload,
            });
            showToast('تم تحديث الإعلان بنجاح', 'success');
        } else {
            await apiFetch('/api/v1/admin/advertisements', {
                method: 'POST',
                body: payload,
            });
            showToast('تم إنشاء الإعلان بنجاح', 'success');
        }

        closeModal('advertisement-modal');
        loadAdvertisementsTab();
        if (state.currentTab === 'flashsale') loadFlashSaleTab();
    } catch (err) {}
}

async function deleteAdvertisement(adId) {
    if (!confirm(t('confirmDeleteAdvertisement'))) return;

    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, { method: 'DELETE' });
        showToast('تم حذف الإعلان بنجاح', 'success');
        loadAdvertisementsTab();
        if (state.currentTab === 'flashsale') loadFlashSaleTab();
    } catch (err) {}
}

// ─── SYSTEM API CONSOLE ───────────────────────────────────────────────────────

async function pingMainApi() {
    try {
        const res = await apiFetch('/', { silent: true });
        showToast(`Main API: ${res.message || 'Connected 200 OK'}`, 'success');
    } catch (err) {
        showToast(`Main API Error: ${err.message}`, 'error');
    }
}

async function pingAdminApi() {
    try {
        const res = await apiFetch('/api-status', { silent: true });
        showToast(`Admin API: ${res.message || 'Connected 200 OK'}`, 'success');
    } catch (err) {
        showToast(`Admin API Error: ${err.message}`, 'error');
    }
}

// ─── LANGUAGE & THEME ─────────────────────────────────────────────────────────

function toggleLanguage() {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('kuba_admin_lang', state.lang);
    applyLanguage();
}

const uiOriginalText = new WeakMap();
const uiOriginalAttrs = new WeakMap();
let uiPhraseCache = null;
let uiLocalizeQueued = false;
let uiObserverStarted = false;

function uiPhrases() {
    if (uiPhraseCache) return uiPhraseCache;
    const map = Object.assign({}, window.KUBA_UI_PHRASES || {});
    Object.keys(I18N.ar).forEach((key) => {
        const ar = String(I18N.ar[key] || '').trim();
        const en = String(I18N.en[key] || '').trim();
        if (ar && en) map[ar] = en;
    });
    uiPhraseCache = map;
    return map;
}

function translateUiText(source) {
    const map = uiPhrases();
    const lead = (source.match(/^\s*/) || [''])[0];
    const tail = (source.match(/\s*$/) || [''])[0];
    const core = source.trim();
    if (!core || !/[\u0600-\u06FF]/.test(core)) return source;
    if (map[core]) return lead + map[core] + tail;
    const starred = /\s*\*$/.test(core);
    const base = core.replace(/\s*\*$/, '').trim();
    if (map[base]) return lead + map[base] + (starred ? ' *' : '') + tail;
    const pair = base.match(/^(.*?)\s*\((English|عربي)\)\s*(.*)$/i);
    if (pair && map[pair[1].trim()]) {
        const side = /عربي/i.test(pair[2]) ? 'Arabic' : 'English';
        const extra = pair[3] ? ` ${pair[3].trim()}` : '';
        return lead + `${map[pair[1].trim()]} (${side})${extra}${starred ? ' *' : ''}` + tail;
    }
    const count = core.match(/^(\d+)\s+(.+)$/);
    if (count && map[count[2]]) return lead + `${count[1]} ${map[count[2]]}` + tail;
    return source;
}

function isArabicDataField(el) {
    if (!el || el.nodeType !== 1) return false;
    const id = el.id || el.getAttribute('data-addon') || el.getAttribute('data-html-editor') || '';
    return /(?:-ar|Ar)$/.test(id) || el.closest('.html-editor-area') != null && el.getAttribute('dir') === 'rtl';
}

function localizeTextNode(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script, style, [data-i18n], .html-editor-area')) return;
    const raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    if (!uiOriginalText.has(node)) uiOriginalText.set(node, raw);
    const source = uiOriginalText.get(node);
    const next = state.lang === 'en' ? translateUiText(source) : source;
    if (node.nodeValue !== next) node.nodeValue = next;
}

function localizeElementAttrs(el) {
    if (!el || el.nodeType !== 1 || el.closest('script, style, [data-i18n]')) return;
    if (el.hasAttribute('data-i18n-placeholder')) return;
    ['placeholder', 'title', 'data-placeholder'].forEach((attr) => {
        if (!el.hasAttribute(attr)) return;
        let store = uiOriginalAttrs.get(el);
        if (!store) {
            store = {};
            uiOriginalAttrs.set(el, store);
        }
        if (store[attr] == null) store[attr] = el.getAttribute(attr);
        const source = store[attr];
        const next = state.lang === 'en' && !isArabicDataField(el) ? translateUiText(source) : source;
        if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
    });
}

function localizeDashboardUi(root) {
    if (!root) return;
    if (!uiOriginalText.has(document) && document.title) uiOriginalText.set(document, document.title);
    const titleSource = uiOriginalText.get(document) || document.title;
    const nextTitle = state.lang === 'en' ? translateUiText(titleSource) : titleSource;
    if (document.title !== nextTitle) document.title = nextTitle;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(localizeTextNode);
    root.querySelectorAll('[placeholder], [title], [data-placeholder]').forEach(localizeElementAttrs);
}

function queueDashboardUi() {
    if (uiLocalizeQueued) return;
    uiLocalizeQueued = true;
    requestAnimationFrame(() => {
        uiLocalizeQueued = false;
        localizeDashboardUi(document.body);
    });
}

function watchDashboardLanguage() {
    if (uiObserverStarted || !document.body) return;
    uiObserverStarted = true;
    const observer = new MutationObserver(() => {
        if (state.lang === 'en') queueDashboardUi();
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
}

function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body?.classList.toggle('lang-en', state.lang === 'en');
    document.body?.classList.toggle('lang-ar', state.lang === 'ar');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key && I18N[state.lang]?.[key]) {
            el.textContent = I18N[state.lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key && I18N[state.lang]?.[key]) {
            const source = el.getAttribute('data-i18n-placeholder-source') || el.placeholder;
            if (!el.getAttribute('data-i18n-placeholder-source')) el.setAttribute('data-i18n-placeholder-source', source);
            el.placeholder = I18N[state.lang][key];
        }
    });

    const langBtnText = document.getElementById('lang-btn-text');
    if (langBtnText) {
        langBtnText.textContent = state.lang === 'ar' ? 'English' : 'العربية';
    }

    localizeDashboardUi(document.body);
    watchDashboardLanguage();

    if (state.token) {
        loadCurrentTab();
    }
}

function closeModal(modalId) {
    exitMapFullscreen();
    document.getElementById(modalId)?.classList.remove('active');
}

// ─── SUPER ADMIN: AD OWNER MANAGEMENT ──────────────────────────────────────────

async function populateAdOwnerSelect(selectedOwnerId = '') {
    const select = document.getElementById('ad-modal-owner');
    if (!select) return;

    try {
        const res = await apiFetch('/api/v1/admin/users?limit=0', { silent: true });
        const users = res.data?.users || [];

        let html = '<option value="">-- بدون مالك / تابع للإدارة مباشرة --</option>';
        users.forEach(u => {
            const uId = u.id || u._id;
            const isSelected = String(uId) === String(selectedOwnerId);
            const roleBadge = u.role === 'owner' ? '[صاحب إعلان]' : (u.role === 'admin' ? '[إدارة]' : (u.role === 'advertiser' ? '[معلن]' : '[مستخدم]'));
            html += `<option value="${uId}" ${isSelected ? 'selected' : ''}>${u.name || u.email} (${u.email}) ${roleBadge}</option>`;
        });

        select.innerHTML = html;
        if (selectedOwnerId) select.value = selectedOwnerId;
    } catch (err) {
        console.warn('Failed to populate owner select:', err);
    }
}

function openAdOwnerModalFromAdEdit() {
    if (!state.editingAdvertisementId) {
        showToast('يرجى حفظ الإعلان أولاً قبل تخصيص حساب المالك له', 'warning');
        return;
    }
    openAdOwnerModal(state.editingAdvertisementId);
}

async function openAdOwnerModal(adId) {
    state.selectedAdForOwnerModal = adId;
    const ad = state.advertisements.find(a => (a.id || a._id) === adId);
    if (!ad) {
        showToast('الإعلان غير موجود', 'error');
        return;
    }

    const adTitleEl = document.getElementById('ad-owner-modal-ad-title');
    if (adTitleEl) adTitleEl.textContent = `${ad.title} (ID: ${adId})`;

    const unlinkBtn = document.getElementById('ad-owner-unlink-btn');
    const curNameEl = document.getElementById('ad-owner-current-name');
    const curEmailEl = document.getElementById('ad-owner-current-email');
    const curContactEmailEl = document.getElementById('ad-owner-current-contact-email');
    const curPhoneEl = document.getElementById('ad-owner-current-phone');

    if (ad.owner) {
        if (unlinkBtn) unlinkBtn.classList.remove('hidden');
        if (curNameEl) curNameEl.textContent = ad.owner.name || 'بدون اسم';
        if (curEmailEl) curEmailEl.textContent = ad.owner.email || '--';
        if (curContactEmailEl) {
            curContactEmailEl.textContent = ad.owner.contactEmail
                ? `شخصي: ${ad.owner.contactEmail}`
                : 'لا يوجد إيميل شخصي مسجل';
        }
        if (curPhoneEl) curPhoneEl.textContent = ad.owner.phone || 'لا يوجد هاتف مسجل';
    } else {
        if (unlinkBtn) unlinkBtn.classList.add('hidden');
        if (curNameEl) curNameEl.textContent = 'بدون مالك حالياً (تابع للإدارة)';
        if (curEmailEl) curEmailEl.textContent = '--';
        if (curContactEmailEl) curContactEmailEl.textContent = '--';
        if (curPhoneEl) curPhoneEl.textContent = '--';
    }

    document.getElementById('ad-owner-create-form')?.reset();
    generateRandomOwnerPassword();

    const selectEl = document.getElementById('owner-existing-user-select');
    if (selectEl) {
        try {
            const res = await apiFetch('/api/v1/admin/users?limit=0', { silent: true });
            const allUsers = res.data?.users || res.data || [];
            state.ownerSelectUsers = allUsers;
            selectEl.innerHTML = '<option value="">-- اختر مستخدماً لتعيينه كصاحب إعلان --</option>' +
                allUsers.map(u => {
                    const uId = u.id || u._id;
                    const rLabel = u.role === 'owner' ? '[صاحب إعلان]' : `[${u.role}]`;
                    return `<option value="${uId}">${u.name || u.email} (${u.email}) ${rLabel}</option>`;
                }).join('');
            const selectContactEl = document.getElementById('owner-select-contact-email');
            if (selectContactEl) selectContactEl.value = '';
        } catch (err) {
            console.warn('Error loading users for owner select:', err);
        }
    }

    switchAdOwnerSubTab('create');
    document.getElementById('ad-owner-modal')?.classList.add('active');
}

function switchAdOwnerSubTab(tab) {
    const createBtn = document.getElementById('tab-btn-create-owner');
    const selectBtn = document.getElementById('tab-btn-select-owner');
    const createForm = document.getElementById('ad-owner-create-form');
    const selectForm = document.getElementById('ad-owner-select-form');

    if (tab === 'create') {
        createBtn?.classList.add('bg-white', 'text-[#2D4F2E]', 'shadow-sm');
        createBtn?.classList.remove('text-slate-600');
        selectBtn?.classList.remove('bg-white', 'text-[#2D4F2E]', 'shadow-sm');
        selectBtn?.classList.add('text-slate-600');
        createForm?.classList.remove('hidden');
        selectForm?.classList.add('hidden');
    } else {
        selectBtn?.classList.add('bg-white', 'text-[#2D4F2E]', 'shadow-sm');
        selectBtn?.classList.remove('text-slate-600');
        createBtn?.classList.remove('bg-white', 'text-[#2D4F2E]', 'shadow-sm');
        createBtn?.classList.add('text-slate-600');
        selectForm?.classList.remove('hidden');
        createForm?.classList.add('hidden');
    }
}

function fillSelectedOwnerContactEmail() {
    const userId = document.getElementById('owner-existing-user-select')?.value;
    const contactInput = document.getElementById('owner-select-contact-email');
    if (!contactInput) return;
    const selected = (state.ownerSelectUsers || []).find((user) => String(user.id || user._id) === String(userId));
    contactInput.value = selected?.contactEmail || '';
}

function generateRandomOwnerPassword() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let pwd = '';
    for (let i = 0; i < 10; i++) {
        pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const input = document.getElementById('owner-new-password-input');
    if (input) input.value = pwd;
}

async function handleAdOwnerCreateSubmit(e) {
    if (e) e.preventDefault();
    const adId = state.selectedAdForOwnerModal;
    if (!adId) return;

    const name = document.getElementById('owner-new-name').value.trim();
    const email = document.getElementById('owner-new-email').value.trim();
    const contactEmail = document.getElementById('owner-new-contact-email').value.trim();
    const phone = document.getElementById('owner-new-phone').value.trim();
    const password = document.getElementById('owner-new-password-input').value.trim();

    if (!name || !email || !contactEmail || !password) {
        showToast('يرجى ملء جميع الحقول المطلوبة (الاسم، بريد الدخول، الإيميل الشخصي، كلمة السر)', 'error');
        return;
    }

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}/owner`, {
            method: 'POST',
            body: JSON.stringify({ name, email, contactEmail, phone, password }),
        });

        showToast(res.message || 'تم إنشاء حساب المالك وربطه بالإعلان بنجاح!', 'success');
        closeModal('ad-owner-modal');
        await loadAdvertisements();

        if (state.editingAdvertisementId === adId && res.data?.owner?.id) {
            populateAdOwnerSelect(res.data.owner.id);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function handleAdOwnerSelectSubmit(e) {
    if (e) e.preventDefault();
    const adId = state.selectedAdForOwnerModal;
    if (!adId) return;

    const userId = document.getElementById('owner-existing-user-select').value;
    const contactEmail = document.getElementById('owner-select-contact-email')?.value.trim() || '';
    if (!userId) {
        showToast('يرجى اختيار مستخدم من القائمة', 'warning');
        return;
    }

    const selected = (state.ownerSelectUsers || []).find((user) => String(user.id || user._id) === String(userId));
    if (!contactEmail && !selected?.contactEmail) {
        showToast('يرجى إدخال الإيميل الشخصي لصاحب الإعلان', 'error');
        return;
    }

    try {
        const payload = { userId };
        if (contactEmail) payload.contactEmail = contactEmail;
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}/owner`, {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        showToast(res.message || 'تم تعيين المستخدم كمالك للإعلان بنجاح!', 'success');
        closeModal('ad-owner-modal');
        await loadAdvertisements();

        if (state.editingAdvertisementId === adId) {
            populateAdOwnerSelect(userId);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function unlinkCurrentOwner() {
    const adId = state.selectedAdForOwnerModal;
    if (!adId) return;

    if (!confirm('هل أنت متأكد من رغبتك في إلغاء ربط حساب المالك بهذا الإعلان؟')) {
        return;
    }

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}/owner`, {
            method: 'DELETE',
        });

        showToast(res.message || 'تم إلغاء ربط صاحب الإعلان بنجاح', 'success');
        closeModal('ad-owner-modal');
        await loadAdvertisements();

        if (state.editingAdvertisementId === adId) {
            populateAdOwnerSelect('');
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

// ─── SUPER ADMIN: BOOKINGS MANAGEMENT ──────────────────────────────────────────

async function loadBookingsTab() {
    const tbody = document.getElementById('admin-bookings-table-body');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-8 text-slate-400">جاري تحميل الحجوزات...</td></tr>';
    }

    try {
        const res = await apiFetch('/api/v1/admin/bookings?limit=150');
        state.bookings = res.data?.bookings || res.data || [];
        state.bookingsTotal = state.bookings.length;
        renderAdminBookingsTable(state.bookings);
    } catch (err) {
        console.error('Error loading bookings:', err);
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-red-500">فشل في تحميل الحجوزات: ${err.message}</td></tr>`;
        }
    }
}

function filterAdminBookings() {
    const search = document.getElementById('admin-booking-search')?.value.trim().toLowerCase() || '';
    const bType = document.getElementById('admin-booking-filter-type')?.value || '';
    const status = document.getElementById('admin-booking-filter-status')?.value || '';
    const payment = document.getElementById('admin-booking-filter-payment')?.value || '';

    let filtered = state.bookings;

    if (search) {
        filtered = filtered.filter(b => {
            const userName = b.user?.name?.toLowerCase() || '';
            const userEmail = b.user?.email?.toLowerCase() || '';
            const userPhone = b.user?.phone?.toLowerCase() || '';
            const adTitle = b.advertisement?.title?.toLowerCase() || '';
            const roomTitle = b.room?.title?.toLowerCase() || '';
            const guestName = b.guestDetails?.fullName?.toLowerCase() || '';
            const guestEmail = b.guestDetails?.email?.toLowerCase() || '';
            const guestPhone = b.guestDetails?.phone?.toLowerCase() || '';
            const reference = (b.reference || '').toLowerCase();
            const bookingId = (b.id || b._id || '').toLowerCase();
            const planTitle = bookingPlanItems(b).map((item) => planItemTitle(item).toLowerCase()).join(' ');
            return userName.includes(search) || userEmail.includes(search) || userPhone.includes(search) || adTitle.includes(search) || roomTitle.includes(search) || guestName.includes(search) || guestEmail.includes(search) || guestPhone.includes(search) || reference.includes(search) || bookingId.includes(search) || planTitle.includes(search);
        });
    }

    if (bType) {
        filtered = filtered.filter(b => (b.bookingType || b.advertisement?.type) === bType);
    }

    if (status) {
        filtered = filtered.filter(b => b.status === status);
    }

    if (payment) {
        filtered = filtered.filter(b => (b.paymentStatus || 'unpaid') === payment);
    }

    renderAdminBookingsTable(filtered);
}

function renderAdminBookingsTable(list) {
    const tbody = document.getElementById('admin-bookings-table-body');
    const countEl = document.getElementById('admin-bookings-count');
    if (countEl) countEl.textContent = list.length;
    if (!tbody) return;

    if (!list || list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center py-8 text-slate-400">لا توجد حجوزات مطابقة للبحث أو الفلتر</td></tr>';
        return;
    }

    const typeBadge = {
        hotel: '<span class="badge bg-purple-50 text-purple-700 border border-purple-200 font-bold whitespace-nowrap"><i class="fas fa-hotel me-1"></i>فندق</span>',
        chalet: '<span class="badge bg-amber-50 text-amber-700 border border-amber-200 font-bold whitespace-nowrap"><i class="fas fa-umbrella-beach me-1"></i>شاليه</span>',
        yacht: '<span class="badge bg-cyan-50 text-cyan-700 border border-cyan-200 font-bold whitespace-nowrap"><i class="fas fa-ship me-1"></i>يخت</span>',
        golf_car: '<span class="badge bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold whitespace-nowrap"><i class="fas fa-car-side me-1"></i>جولف كار</span>',
        villa: '<span class="badge bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold whitespace-nowrap"><i class="fas fa-house-chimney me-1"></i>فيلا</span>',
        apartment: '<span class="badge bg-blue-50 text-blue-700 border border-blue-200 font-bold whitespace-nowrap"><i class="fas fa-building me-1"></i>شقة</span>',
        plan: '<span class="badge bg-amber-50 text-amber-800 border border-amber-300 font-bold whitespace-nowrap"><i class="fas fa-route me-1"></i>خطة رحلة</span>',
    };

    const statusBadge = {
        pending: '<span class="badge bg-amber-100 text-amber-700 border border-amber-300 font-bold">قيد الانتظار</span>',
        confirmed: '<span class="badge bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">مؤكد</span>',
        completed: '<span class="badge bg-blue-100 text-blue-800 border border-blue-300 font-bold">مكتمل</span>',
        cancelled: '<span class="badge bg-red-100 text-red-800 border border-red-300 font-bold">ملغي</span>',
    };

    const paymentBadge = {
        paid: '<span class="badge bg-emerald-50 text-emerald-700 border border-emerald-200">مدفوع</span>',
        unpaid: '<span class="badge bg-amber-50 text-amber-700 border border-amber-200">غير مدفوع</span>',
        refunded: '<span class="badge bg-slate-100 text-slate-600 border border-slate-300">مسترجع</span>',
    };

    tbody.innerHTML = list.map(b => {
        const bId = b.id || b._id;
        const shortId = bId ? bId.substring(bId.length - 6) : '--';
        const reference = b.reference || ('#' + shortId);
        const ad = b.advertisement || {};
        const room = b.room || null;
        const customer = b.user || {};
        const bType = b.bookingType || ad.type || 'general';
        const planItems = bookingPlanItems(b);
        const plan = isPlanBooking(b);
        const planLabel = plan
            ? (b.staySnapshot?.propertyTitleAr || b.staySnapshot?.propertyTitle || planItems.map(planItemTitle).join(' + '))
            : '';
        const adImg = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : 'images/kuba-logo.jpeg');

        const startStr = b.startDate ? new Date(b.startDate).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', year: 'numeric' }) : '--';
        const endStr = b.endDate ? new Date(b.endDate).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', year: 'numeric' }) : '--';

        return `
            <tr class="hover:bg-slate-50 transition border-b border-slate-100 text-xs">
                <td class="p-3 font-mono font-bold text-slate-600">
                    <span title="${escapeHtmlText(bId)}">${escapeHtmlText(reference)}</span>
                    <div class="text-[10px] text-slate-400 font-sans">${b.createdAt ? new Date(b.createdAt).toLocaleDateString('ar-EG') : ''}</div>
                </td>
                <td class="p-3">
                    ${typeBadge[bType] || `<span class="badge bg-slate-100 text-slate-700">${bType}</span>`}
                    ${b.rentalType === 'hourly' ? '<div class="text-[9px] text-sky-700 font-bold mt-0.5">بالساعة</div>' : ''}
                    ${b.rentalType === 'full_day' ? '<div class="text-[9px] text-indigo-700 font-bold mt-0.5">يوم كامل</div>' : ''}
                </td>
                <td class="p-3">
                    <div class="flex items-center gap-2">
                        <img src="${adImg}" class="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0" onerror="this.src='images/kuba-logo.jpeg'">
                        <div class="max-w-[180px]">
                            <div class="font-bold text-slate-900 truncate" title="${escapeHtmlText(plan ? planLabel : (ad.title || '--'))}">${escapeHtmlText(plan ? (planLabel || 'خطة رحلة') : (ad.title || 'إعلان محذوف'))}</div>
                            <div class="text-[11px] text-slate-400 truncate">${plan ? `${planItems.length} عناصر` : escapeHtmlText(ad.location || '')}</div>
                            ${room ? `
                                <div class="mt-1 inline-flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-200 px-1.5 py-0.5 rounded text-[10px] font-bold">
                                    <i class="fas fa-door-closed text-[9px]"></i>
                                    <span>غرفة: ${room.title || room.roomNumber || 'غرفة فندقية'}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </td>
                <td class="p-3">
                    <div class="font-bold text-slate-900">${customer.name || b.guestDetails?.fullName || 'عميل بدون اسم'}</div>
                    <div class="text-[11px] text-slate-500 font-mono">${customer.phone || customer.email || b.guestDetails?.phone || '--'}</div>
                </td>
                <td class="p-3">
                    <div class="font-medium text-slate-700">من: <span class="font-bold">${startStr}</span></div>
                    <div class="text-[11px] text-slate-500">إلى: <span class="font-bold">${endStr}</span></div>
                </td>
                <td class="p-3">
                    <div class="font-bold text-[#2D4F2E] text-sm">${dashboardMoney(b.totalPrice || 0)}</div>
                    <div class="text-[10px] text-slate-400">${b.duration || 1} ${b.pricingUnit === 'per_hour' ? 'ساعات' : 'أيام / ليال'}</div>
                </td>
                <td class="p-3">
                    ${statusBadge[b.status] || b.status}
                </td>
                <td class="p-3">
                    ${paymentBadge[b.paymentStatus] || b.paymentStatus || '--'}
                </td>
                <td class="p-3 text-center">
                    <div class="inline-flex items-center gap-1">
                        <button onclick="openBookingDetailsModal('${bId}')" class="text-slate-500 hover:text-[#2D4F2E] p-1.5 transition rounded hover:bg-slate-100" title="عرض تفاصيل الحجز">
                            <i class="fas fa-eye text-xs"></i>
                        </button>
                        <select onchange="changeBookingStatus('${bId}', this.value)" class="form-select text-[11px] py-1 px-2 border-slate-300">
                            <option value="">تغيير الحالة</option>
                            <option value="confirmed" ${b.status === 'confirmed' ? 'disabled' : ''}>تأكيد (Confirmed)</option>
                            <option value="completed" ${b.status === 'completed' ? 'disabled' : ''}>اكتمال (Completed)</option>
                            <option value="cancelled" ${b.status === 'cancelled' ? 'disabled' : ''}>إلغاء (Cancelled)</option>
                            <option value="pending" ${b.status === 'pending' ? 'disabled' : ''}>قيد الانتظار (Pending)</option>
                        </select>
                        <button onclick="deleteBookingAdmin('${bId}')" class="text-slate-400 hover:text-red-600 p-1.5 transition" title="حذف الحجز">
                            <i class="fas fa-trash-alt text-xs"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

async function changeBookingPayment(bookingId, paymentStatus) {
    if (!bookingId || !paymentStatus) return;

    try {
        await apiFetch(`/api/v1/admin/bookings/${bookingId}`, {
            method: 'PATCH',
            body: JSON.stringify({ paymentStatus }),
        });

        const apply = (list) => {
            const item = (list || []).find(b => (b.id || b._id) === bookingId);
            if (item) item.paymentStatus = paymentStatus;
        };
        apply(state.bookings);
        apply(state.ownerBookings);
        showToast(paymentStatus === 'paid' ? 'تم تسجيل الدفع' : 'تم تحديث حالة الدفع', 'success');
        if (document.getElementById('admin-bookings-table-body')) filterAdminBookings();
        if (Array.isArray(state.ownerBookings)) {
            renderOwnerBookings();
            renderOwnerOverviewKPIs();
        }
        if (document.getElementById('booking-details-modal')?.classList.contains('active')) {
            openBookingDetailsModal(bookingId);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function changeBookingStatus(bookingId, newStatus) {
    if (!newStatus) return;

    try {
        await apiFetch(`/api/v1/admin/bookings/${bookingId}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: newStatus }),
        });

        showToast('تم تحديث حالة الحجز بنجاح', 'success');
        const item = state.bookings.find(b => (b.id || b._id) === bookingId);
        if (item) item.status = newStatus;
        filterAdminBookings();
    } catch (err) {
        filterAdminBookings();
    }
}

async function deleteBookingAdmin(bookingId) {
    if (!confirm('هل أنت متأكد من حذف هذا الحجز نهائياً من النظام؟')) return;

    try {
        await apiFetch(`/api/v1/admin/bookings/${bookingId}`, {
            method: 'DELETE',
        });

        showToast('تم حذف الحجز بنجاح', 'success');
        state.bookings = state.bookings.filter(b => (b.id || b._id) !== bookingId);
        filterAdminBookings();
    } catch (err) {
        // apiFetch shows error toast
    }
}


// ─── BOOKING DETAILS MODAL & ACTIONS ──────────────────────────────────────────

async function openBookingDetailsModal(bookingId) {
    if (!bookingId) return;

    let booking = (state.bookings || []).find(b => (b.id || b._id) === bookingId);
    if (!booking && state.ownerBookings) {
        booking = state.ownerBookings.find(b => (b.id || b._id) === bookingId);
    }

    if (!booking || !booking.room || !booking.guestAccess) {
        try {
            const res = await apiFetch('/api/v1/admin/bookings/' + bookingId);
            if (res.data?.booking || res.data) {
                booking = res.data.booking || res.data;
            }
        } catch (_) {}
    }

    if (!booking) {
        showToast('لم يتم العثور على بيانات هذا الحجز', 'error');
        return;
    }

    const bId = booking.id || booking._id;
    const shortId = bId ? bId.substring(bId.length - 8) : '--';
    const idEl = document.getElementById('bmodal-id');
    if (idEl) idEl.textContent = (booking.reference || ('#' + shortId)) + ' · ' + bId;

    const contentEl = document.getElementById('bmodal-content');
    const actionsEl = document.getElementById('bmodal-quick-actions');
    if (!contentEl) return;

    const ad = booking.advertisement || {};
    const room = booking.room || null;
    const customer = booking.user || {};
    const guest = booking.guestDetails || {};
    const confirmation = booking.confirmation || {};
    const stayView = confirmation.stay || booking.staySnapshot || {};
    const quote = confirmation.price || booking.priceBreakdown || null;
    const bType = booking.bookingType || ad.type || 'general';

    const typeBadge = {
        hotel: '<span class="badge bg-purple-50 text-purple-700 border border-purple-200 font-bold"><i class="fas fa-hotel me-1"></i>فندق</span>',
        chalet: '<span class="badge bg-amber-50 text-amber-700 border border-amber-200 font-bold"><i class="fas fa-umbrella-beach me-1"></i>شاليه</span>',
        yacht: '<span class="badge bg-cyan-50 text-cyan-700 border border-cyan-200 font-bold"><i class="fas fa-ship me-1"></i>يخت</span>',
        golf_car: '<span class="badge bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold"><i class="fas fa-car-side me-1"></i>جولف كار</span>',
        villa: '<span class="badge bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold"><i class="fas fa-house-chimney me-1"></i>فيلا</span>',
        apartment: '<span class="badge bg-blue-50 text-blue-700 border border-blue-200 font-bold"><i class="fas fa-building me-1"></i>شقة</span>',
        plan: '<span class="badge bg-amber-50 text-amber-800 border border-amber-300 font-bold"><i class="fas fa-route me-1"></i>خطة رحلة</span>',
    };

    const statusBadge = {
        pending: '<span class="badge bg-amber-100 text-amber-800 border border-amber-300 font-bold">قيد الانتظار (Pending)</span>',
        confirmed: '<span class="badge bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">مؤكد ومقبول (Confirmed)</span>',
        completed: '<span class="badge bg-blue-100 text-blue-800 border border-blue-300 font-bold">مكتمل (Completed)</span>',
        cancelled: '<span class="badge bg-red-100 text-red-800 border border-red-300 font-bold">ملغي (Cancelled)</span>',
    };

    const adImg = ad.image?.startsWith('http') ? ad.image : (ad.image ? ('/uploads/' + ad.image) : 'images/kuba-logo.jpeg');
    const startStr = booking.startDate ? new Date(booking.startDate).toLocaleDateString('ar-EG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '--';
    const endStr = booking.endDate ? new Date(booking.endDate).toLocaleDateString('ar-EG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '--';

    const customerPhone = bookingContactPhone(guest, customer);
    const waLink = customerPhone ? ('https://wa.me/' + customerPhone.replace(/[^0-9]/g, '')) : null;
    const guestName = guest.fullName || [guest.firstName, guest.lastName].filter(Boolean).join(' ') || customer.name || 'نفس العميل';
    const arrivalText = guest.arrivalFrom && guest.arrivalTo
        ? `من ${formatClock(guest.arrivalFrom) || guest.arrivalFrom} إلى ${formatClock(guest.arrivalTo) || guest.arrivalTo}`
        : '';
    const freeUntil = confirmation.cancellation?.freeUntil || quote?.cancellation?.freeUntil;
    const cancelText = freeUntil
        ? new Date(freeUntil).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })
        : '';
    const linesHtml = bookingLinesHtml(quote);

    contentEl.innerHTML = `
        <!-- Status & Type Header -->
        <div class="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div class="flex items-center gap-2">
                <span class="text-xs text-slate-500 font-semibold">حالة الحجز:</span>
                ${statusBadge[booking.status] || booking.status}
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs text-slate-500 font-semibold">نوع الوحدة:</span>
                ${typeBadge[bType] || ('<span class="badge bg-slate-100">' + bType + '</span>')}
                ${booking.rentalType === 'hourly' ? '<span class="badge bg-sky-100 text-sky-800 text-[10px] font-bold">إيجار بالساعة</span>' : ''}
                ${booking.rentalType === 'full_day' ? '<span class="badge bg-indigo-100 text-indigo-800 text-[10px] font-bold">يوم كامل</span>' : ''}
            </div>
        </div>

        <!-- Property & Room Card -->
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fas fa-building text-[#2D4F2E]"></i>
                <span>بيانات العقار والوحدة</span>
            </div>
            <div class="flex items-start gap-3">
                <img src="${adImg}" class="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0" onerror="this.src='images/kuba-logo.jpeg'">
                <div class="flex-1 min-w-0">
                    <h4 class="font-bold text-slate-900 text-sm truncate">${escapeHtmlText(isPlanBooking(booking) ? (booking.staySnapshot?.propertyTitleAr || booking.staySnapshot?.propertyTitle || ad.title || 'خطة رحلة') : (ad.title || 'إعلان غير محدد'))}</h4>
                    <p class="text-xs text-slate-500 mt-0.5"><i class="fas fa-location-dot text-[#2D4F2E] me-1"></i>${escapeHtmlText(ad.location || ad.address || 'العنوان غير محدد')}</p>
                </div>
            </div>

            ${booking.guestAccess?.wifi?.available ? `
                <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1">
                    <div class="font-bold text-emerald-800"><i class="fas fa-wifi me-1"></i>بيانات الواي فاي للضيف</div>
                    <div>الشبكة: <b dir="ltr">${escapeHtmlText(booking.guestAccess.wifi.networkName || '--')}</b></div>
                    <div>كلمة المرور: <b dir="ltr">${escapeHtmlText(booking.guestAccess.wifi.password || '--')}</b></div>
                    ${booking.guestAccess.wifi.speed ? ('<div>السرعة: <b dir="ltr">' + escapeHtmlText(booking.guestAccess.wifi.speed) + '</b></div>') : ''}
                </div>
            ` : ''}

            ${room && !isPlanBooking(booking) ? `
                <div class="mt-2 p-3 bg-purple-50/80 border border-purple-200 rounded-lg space-y-1.5">
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-purple-900 text-xs flex items-center gap-1.5">
                            <i class="fas fa-door-closed text-purple-600"></i>
                            تفاصيل الغرفة الفندقية المحجوزة
                        </span>
                        ${room.roomNumber ? ('<span class="badge bg-purple-200 text-purple-800 font-mono text-[10px] font-bold">غرفة رقم: ' + room.roomNumber + '</span>') : ''}
                    </div>
                    <div class="font-bold text-slate-800 text-xs">${room.title || 'غرفة فندقية'}</div>
                    <div class="text-[11px] text-slate-600 flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
                        <span><i class="fas fa-tag text-purple-600 me-1"></i>نوع الغرفة: <b>${room.roomType || 'standard'}</b></span>
                        <span><i class="fas fa-bed text-purple-600 me-1"></i>الأسرّة: <b>${room.beds?.count || stayView.bedCount || 1} (${room.beds?.bedType || stayView.bedType || 'مزدوج'})</b></span>
                        ${(room.area || stayView.area) ? `<span><i class="fas fa-ruler-combined text-purple-600 me-1"></i>المساحة: <b>${room.area || stayView.area} م²</b></span>` : ''}
                        <span><i class="fas fa-user-friends text-purple-600 me-1"></i>السعة: <b>${room.capacity?.adults || 2} بالغين ${room.capacity?.children ? ('+ ' + room.capacity.children + ' أطفال') : ''}</b></span>
                    </div>
                </div>
            ` : ''}
        </div>

        ${bookingPlanItemsHtml(booking)}

        <!-- Schedule & Timing -->
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fas fa-clock text-[#2D4F2E]"></i>
                <span>فترة ومواعيد الحجز</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px] mb-0.5">تاريخ البداية (Check-In)</div>
                    <div class="font-bold text-slate-800">${startStr}</div>
                    ${stayView.checkInTime ? ('<div class="text-[10px] text-sky-700 font-bold mt-0.5">من ' + escapeHtmlText(formatClock(stayView.checkInTime) || stayView.checkInTime) + '</div>') : ''}
                    ${booking.rentalType === 'hourly' && booking.startDate ? ('<div class="text-[10px] text-sky-700 font-mono mt-0.5 font-bold">الساعة: ' + new Date(booking.startDate).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) + '</div>') : ''}
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px] mb-0.5">تاريخ النهاية (Check-Out)</div>
                    <div class="font-bold text-slate-800">${endStr}</div>
                    ${stayView.checkOutTime ? ('<div class="text-[10px] text-sky-700 font-bold mt-0.5">حتى ' + escapeHtmlText(formatClock(stayView.checkOutTime) || stayView.checkOutTime) + '</div>') : ''}
                    ${booking.rentalType === 'hourly' && booking.endDate ? ('<div class="text-[10px] text-sky-700 font-mono mt-0.5 font-bold">الساعة: ' + new Date(booking.endDate).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) + '</div>') : ''}
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px] mb-0.5">المدة المحسوبة</div>
                    <div class="font-bold text-[#2D4F2E] text-sm">${booking.duration || 1} ${booking.pricingUnit === 'per_hour' ? 'ساعات' : 'ليال / أيام'}</div>
                    <div class="text-[10px] text-slate-400">${booking.rentalType === 'hourly' ? 'حساب بالساعة' : 'حساب باليوم'}${stayView.breakfastIncluded ? ' · الإفطار مشمول' : ''}</div>
                </div>
            </div>
        </div>

        <!-- Customer & Guest Info -->
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span class="flex items-center gap-1.5"><i class="fas fa-user-check text-[#2D4F2E]"></i>بيانات العميل والنزيل</span>
                ${customerPhone ? `
                    <div class="flex items-center gap-1.5">
                        <a href="tel:${customerPhone}" class="text-[11px] text-slate-700 hover:text-[#2D4F2E] font-bold flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded transition">
                            <i class="fas fa-phone text-emerald-600"></i>اتصال
                        </a>
                        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-white bg-emerald-600 hover:bg-emerald-700 font-bold flex items-center gap-1 px-2 py-0.5 rounded transition">
                            <i class="fab fa-whatsapp"></i>واتساب
                        </a>
                    </div>
                ` : ''}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                    <div class="text-slate-400 text-[10px]">حساب العميل المسجل</div>
                    <div class="font-bold text-slate-900">${customer.name || 'عميل مسجل'}</div>
                    <div class="text-slate-600 font-mono text-[11px]">${customer.phone || 'بدون هاتف'}</div>
                    <div class="text-slate-400 text-[10px]">${customer.email || ''}</div>
                </div>

                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                    <div class="text-slate-400 text-[10px]">بيانات النزيل الفعلي (Guest Details)</div>
                    <div class="font-bold text-slate-900">${escapeHtmlText(guestName)}</div>
                    <div class="text-[10px] text-slate-500">${guest.bookingFor === 'someone_else' ? 'حجز لشخص آخر' : 'حجز لصاحب الحساب'}</div>
                    <div class="text-slate-600 font-mono text-[11px]">${escapeHtmlText(customerPhone || '--')}</div>
                    ${guest.email ? ('<div class="text-[10px] text-slate-500">' + escapeHtmlText(guest.email) + '</div>') : ''}
                    ${guest.nationalIdOrPassport ? ('<div class="text-[10px] text-slate-500">رقم الهوية: <b class="font-mono text-slate-700">' + escapeHtmlText(guest.nationalIdOrPassport) + '</b></div>') : ''}
                    ${guest.adults ? ('<div class="text-[10px] text-slate-500">العدد: ' + guest.adults + ' بالغين ' + (guest.children ? ('+ ' + guest.children + ' أطفال') : '') + ' · غرفة واحدة</div>') : ''}
                    ${arrivalText ? ('<div class="text-[10px] text-slate-500">الوصول المتوقع: ' + escapeHtmlText(arrivalText) + '</div>') : ''}
                </div>
            </div>
        </div>

        <!-- Pricing & Financials -->
        <div class="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fas fa-receipt text-[#2D4F2E]"></i>
                <span>الحساب والدفع</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px]">سعر الوحدة / الفترة</div>
                    <div class="font-bold text-slate-800">${dashboardMoney(booking.unitPrice || (booking.totalPrice / (booking.duration || 1)) || 0)}</div>
                    <div class="text-[10px] text-slate-400">لكل ${booking.pricingUnit === 'per_hour' ? 'ساعة' : 'ليلة'}</div>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px]">إجمالي التكلفة</div>
                    <div class="font-black text-[#2D4F2E] text-base">${dashboardMoney(booking.totalPrice || 0)}</div>
                    <div class="text-[10px] text-slate-400">شامل الضرائب والرسوم</div>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="text-slate-400 text-[10px]">حالة وطريقة الدفع</div>
                    <div class="font-bold ${booking.paymentStatus === 'paid' ? 'text-emerald-700' : 'text-amber-700'}">
                        ${booking.paymentStatus === 'paid' ? 'مدفوع بالكامل' : (booking.paymentStatus === 'refunded' ? 'مسترجع' : 'غير مدفوع (عند الوصول)')}
                    </div>
                    <div class="text-[10px] text-slate-400 mt-0.5">طريقة الدفع: ${escapeHtmlText(paymentMethodLabel(booking))}</div>
                    <div class="mt-2">
                        ${booking.paymentStatus === 'paid'
                            ? `<button type="button" onclick="changeBookingPayment('${bId}', 'refunded')" class="btn-secondary text-[11px] py-1 px-2">تسجيل استرجاع</button>`
                            : `<button type="button" onclick="changeBookingPayment('${bId}', 'paid')" class="gold-btn text-[11px] py-1 px-2">تسجيل الدفع</button>`}
                    </div>
                </div>
            </div>
            ${linesHtml ? `<div class="mt-3 p-3 rounded-lg bg-white border border-slate-200 space-y-1.5">${linesHtml}</div>` : ''}
            ${cancelText ? `<div class="text-[11px] text-slate-500 mt-2">إلغاء مجاني حتى ${escapeHtmlText(cancelText)}</div>` : ''}
        </div>

        ${bookingPoliciesHtml(confirmation.cancellationPolicy || booking.staySnapshot?.cancellationPolicy || confirmation.policies || booking.staySnapshot?.policies)}

        ${booking.notes || booking.cancellationReason ? `
            <div class="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs space-y-1">
                ${booking.notes ? ('<div><b class="text-amber-900">ملاحظات العميل:</b> <span class="text-slate-700">"' + booking.notes + '"</span></div>') : ''}
                ${booking.cancellationReason ? ('<div><b class="text-red-800">سبب الإلغاء:</b> <span class="text-red-700">"' + booking.cancellationReason + '"</span></div>') : ''}
            </div>
        ` : ''}
    `;

    // Dynamic Quick Actions
    if (actionsEl) {
        if (booking.status === 'pending') {
            actionsEl.innerHTML = `
                <button type="button" onclick="changeBookingStatusAndRefresh('${bId}', 'confirmed')" class="gold-btn text-xs py-1.5 px-3.5 shadow-sm cursor-pointer">
                    <i class="fas fa-check-circle me-1"></i>تأكيد الحجز
                </button>
                <button type="button" onclick="changeBookingStatusAndRefresh('${bId}', 'cancelled')" class="btn-secondary text-xs py-1.5 px-3 text-red-600 hover:bg-red-50 cursor-pointer">
                    <i class="fas fa-times me-1"></i>إلغاء الحجز
                </button>
            `;
        } else if (booking.status === 'confirmed') {
            actionsEl.innerHTML = `
                <button type="button" onclick="changeBookingStatusAndRefresh('${bId}', 'completed')" class="btn-secondary text-xs py-1.5 px-3.5 bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 cursor-pointer">
                    <i class="fas fa-flag-checkered me-1"></i>اكتمال الحجز
                </button>
                <button type="button" onclick="changeBookingStatusAndRefresh('${bId}', 'cancelled')" class="btn-secondary text-xs py-1.5 px-3 text-red-600 hover:bg-red-50 cursor-pointer">
                    <i class="fas fa-ban me-1"></i>إلغاء
                </button>
            `;
        } else {
            actionsEl.innerHTML = `
                <span class="text-xs text-slate-400 font-semibold">لا توجد إجراءات إضافية</span>
            `;
        }
    }

    document.getElementById('booking-details-modal')?.classList.add('active');
}

async function changeBookingStatusAndRefresh(bookingId, status) {
    await changeBookingStatus(bookingId, status);
    openBookingDetailsModal(bookingId);
}

// ─── HOTEL ROOMS MANAGEMENT CONTROLLER ────────────────────────────────────────

function openHotelRoomsManagementModal(hotelId, hotelTitle) {
    if (!hotelId) return;
    state.activeHotelId = hotelId;
    state.activeHotelTitle = hotelTitle || '';
    if (state.managingAdId || state.activeOwnerAdId) {
        switchTab('owner-rooms');
        return;
    }
    openAdWorkspace(hotelId, 'owner-rooms');
}

function hotelRoomPhotoGroupHtml(label, images) {
    const list = Array.isArray(images) ? images.filter(Boolean) : [];
    const thumbs = list.length
        ? list.map((img) => `<div class="listing-space-thumb"><img src="${roomImageSrc(img)}" alt="" onerror="this.src='images/kuba-logo.jpeg'"></div>`).join('')
        : `<span class="text-[11px] text-amber-700">${state.lang === 'en' ? 'No photos' : 'لا توجد صور'}</span>`;
    return `
        <div class="hotel-room-photo-group">
            <strong>${label} (${list.length})</strong>
            <div class="listing-space-thumbs">${thumbs}</div>
        </div>
    `;
}

function roomSpaceImages(room, type) {
    const space = (room?.spaces || []).find((item) => item.type === type);
    if (Array.isArray(space?.images) && space.images.length) return space.images;
    return space?.image ? [space.image] : [];
}

function setHotelRoomFormMode(isEdit) {
    const addLabel = document.getElementById('tab-btn-hotel-rooms-add-label');
    const submitLabel = document.getElementById('hroom-submit-label');
    const submitIcon = document.querySelector('#hroom-submit-btn i');
    if (addLabel) addLabel.textContent = isEdit
        ? (state.lang === 'en' ? 'Edit room' : 'تعديل الغرفة')
        : (state.lang === 'en' ? 'Add a room' : 'إضافة غرفة جديدة');
    if (submitLabel) submitLabel.textContent = isEdit
        ? (state.lang === 'en' ? 'Save room changes' : 'حفظ تعديلات الغرفة')
        : (state.lang === 'en' ? 'Add room now' : 'إضافة الغرفة الآن');
    if (submitIcon) submitIcon.className = isEdit ? 'fas fa-floppy-disk me-1' : 'fas fa-plus-circle me-1';
}

function switchHotelRoomsSubTab(tab) {
    const listContainer = document.getElementById('hotel-rooms-list-container');
    const addForm = document.getElementById('hotel-room-add-form');
    const listBtn = document.getElementById('tab-btn-hotel-rooms-list');
    const addBtn = document.getElementById('tab-btn-hotel-rooms-add');

    if (tab === 'add') {
        if (listContainer) listContainer.classList.add('hidden');
        if (addForm) addForm.classList.remove('hidden');
        if (addBtn) addBtn.className = 'flex-1 py-1.5 rounded-md text-center transition bg-white text-[#2D4F2E] shadow-sm cursor-pointer';
        if (listBtn) listBtn.className = 'flex-1 py-1.5 rounded-md text-center transition text-slate-600 hover:text-slate-900 cursor-pointer';
        setHotelRoomFormMode(Boolean(state.editingHotelRoomId));
    } else {
        state.editingHotelRoomId = null;
        if (listContainer) listContainer.classList.remove('hidden');
        if (addForm) addForm.classList.add('hidden');
        if (listBtn) listBtn.className = 'flex-1 py-1.5 rounded-md text-center transition bg-white text-[#2D4F2E] shadow-sm cursor-pointer';
        if (addBtn) addBtn.className = 'flex-1 py-1.5 rounded-md text-center transition text-slate-600 hover:text-slate-900 cursor-pointer';
        setHotelRoomFormMode(false);
    }
}

function startAddHotelRoom() {
    state.editingHotelRoomId = null;
    const addForm = document.getElementById('hotel-room-add-form');
    addForm?.reset();
    if (typeof resetHotelRoomMediaState === 'function') resetHotelRoomMediaState();
    document.getElementById('hroom-wifi-fields')?.classList.add('hidden');
    document.getElementById('hroom-kitchen-photos-wrap')?.classList.add('hidden');
    document.querySelectorAll('#hroom-amenity-chips [data-room-amenity]').forEach((el) => { el.checked = false; });
    switchHotelRoomsSubTab('add');
}

function fillHotelRoomForm(room) {
    const setVal = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value ?? '';
    };
    setVal('hroom-title', room.titleEn || room.title || '');
    setVal('hroom-title-ar', room.titleAr || '');
    setVal('hroom-number', room.roomNumber || '');
    setVal('hroom-type', room.roomType || 'standard');
    setVal('hroom-price', room.pricing?.finalPrice || room.price || '');
    setVal('hroom-adults', room.capacity?.adults || 2);
    setVal('hroom-children', room.capacity?.children || 0);
    setVal('hroom-beds-count', room.beds?.count || 1);
    setVal('hroom-area', room.area || '');
    setVal('hroom-bathrooms', room.bathrooms || 1);
    setVal('hroom-bed-type', room.beds?.bedTypeEn || room.beds?.bedType || '');
    setVal('hroom-bed-type-ar', room.beds?.bedTypeAr || '');
    setVal('hroom-description', room.descriptionEn || room.descriptionSource || '');
    setVal('hroom-description-ar', room.descriptionAr || '');
    setVal('hroom-wifi-ssid', room.amenityDetails?.wifi?.networkName || '');
    setVal('hroom-wifi-password', room.amenityDetails?.wifi?.password || '');
    setVal('hroom-wifi-speed', room.amenityDetails?.wifi?.speed || '');

    if (typeof renderHotelRoomAmenityChips === 'function') renderHotelRoomAmenityChips();
    const amenityText = [...(room.amenities || []), ...(room.amenitiesAr || [])].map((item) => String(item || '').toLowerCase());
    const kitchenOn = Boolean(room.amenityDetails?.kitchen?.enabled) || (room.spaces || []).some((space) => space.type === 'kitchen');
    const wifiOn = Boolean(room.amenityDetails?.wifi?.enabled);
    document.querySelectorAll('#hroom-amenity-chips [data-room-amenity]').forEach((el) => {
        const key = el.getAttribute('data-room-amenity');
        const chip = (window.ROOM_AMENITY_CHIPS || []).find((item) => item.key === key);
        const matched = amenityText.some((item) => item === key || item === String(chip?.en || '').toLowerCase() || item === String(chip?.ar || '').toLowerCase());
        el.checked = matched || (key === 'kitchen' && kitchenOn) || (key === 'wifi' && wifiOn);
    });
    if (typeof onHotelRoomAmenityChange === 'function') onHotelRoomAmenityChange();
    if (kitchenOn) document.getElementById('hroom-kitchen-photos-wrap')?.classList.remove('hidden');
    if (typeof fillHotelRoomMediaFromRoom === 'function') fillHotelRoomMediaFromRoom(room);
}

async function openHotelRoomEditor(roomId) {
    if (!roomId) return;
    try {
        const res = await apiFetchLang('/api/v1/rooms/' + roomId, 'en');
        const room = res.data?.room || res.data;
        if (!room) {
            showToast(state.lang === 'en' ? 'Room not found' : 'الغرفة غير موجودة', 'error');
            return;
        }
        state.editingHotelRoomId = room.id || room._id || roomId;
        switchHotelRoomsSubTab('add');
        fillHotelRoomForm(room);
    } catch (err) {
        // apiFetch shows the error
    }
}

async function loadHotelRooms(hotelId) {
    const cards = document.getElementById('hotel-rooms-cards');
    const badge = document.getElementById('hotel-rooms-count-badge');
    if (cards) {
        cards.innerHTML = `<div class="listing-empty">${state.lang === 'en' ? 'Loading rooms...' : 'جاري تحميل الغرف الفندقية...'}</div>`;
    }

    try {
        const res = await apiFetch('/api/v1/advertisements/' + hotelId + '/rooms');
        const rooms = res.data?.rooms || (Array.isArray(res.data) ? res.data : []);
        state.hotelRooms = rooms;

        if (badge) badge.textContent = rooms.length;

        if (!cards) return;

        if (rooms.length === 0) {
            cards.innerHTML = `
                <div class="listing-empty">
                    <i class="fas fa-door-open text-3xl mb-2 text-slate-300 block"></i>
                    <div class="font-bold text-slate-600">${state.lang === 'en' ? 'No rooms yet' : 'لا توجد غرف مسجلة لهذا الفندق حتى الآن'}</div>
                    <div class="text-[11px] text-slate-400 mt-1">${state.lang === 'en' ? 'Use Add a room to create the first room.' : 'اضغط على زر "إضافة غرفة جديدة" بالقسم العلوي لإضافة غرفة فندقية'}</div>
                </div>
            `;
            return;
        }

        const roomTypeNames = {
            standard: 'Standard (قياسية)',
            deluxe: 'Deluxe (ديلوكس)',
            suite: 'Suite (جناح)',
            junior_suite: 'Junior Suite (جناح صغير)',
            royal_suite: 'Royal Suite (جناح ملكي)',
            studio: 'Studio (استوديو)',
            family: 'Family (عائلية)',
            chalet_room: 'Chalet Room (غرفة شاليه)',
        };

        cards.innerHTML = rooms.map((r) => {
            const rId = r.id || r._id;
            const gallery = (Array.isArray(r.images) && r.images.length ? r.images : (r.image ? [r.image] : [])).slice(0, 6);
            const bathroomImages = roomSpaceImages(r, 'bathroom');
            const kitchenImages = roomSpaceImages(r, 'kitchen');
            const priceVal = r.pricing?.finalPrice || r.price || 0;
            const capAdults = r.capacity?.adults || 2;
            const capChildren = r.capacity?.children || 0;
            const bedsCount = r.beds?.count || 1;
            const bedType = r.beds?.bedType || 'King';

            return `
                <article class="hotel-room-card">
                    <div class="hotel-room-card-head">
                        <div>
                            <h3>${r.title || 'غرفة فندقية'}</h3>
                            <div class="text-[11px] text-slate-400">رقم: ${r.roomNumber || '--'} · ${roomTypeNames[r.roomType] || r.roomType || 'standard'}</div>
                            <div class="text-[11px] text-slate-500 mt-1">${capAdults} بالغين ${capChildren > 0 ? ('+ ' + capChildren + ' أطفال') : ''} · ${bedsCount} سرير (${bedType})${r.area ? ` · ${r.area} م²` : ''}</div>
                        </div>
                        <div class="text-end">
                            <div class="font-bold text-[#2D4F2E] text-sm">${dashboardMoney(priceVal)}</div>
                            <div class="text-[10px] text-slate-400">لكل ليلة</div>
                        </div>
                    </div>
                    <div class="hotel-room-photo-groups">
                        ${hotelRoomPhotoGroupHtml(state.lang === 'en' ? 'Room photos' : 'صور الغرفة', gallery)}
                        ${hotelRoomPhotoGroupHtml(state.lang === 'en' ? 'Bathroom photos' : 'صور الحمام', bathroomImages)}
                        ${hotelRoomPhotoGroupHtml(state.lang === 'en' ? 'Kitchen photos' : 'صور المطبخ', kitchenImages)}
                    </div>
                    <div class="hotel-room-card-actions">
                        <button type="button" onclick="openHotelRoomEditor('${rId}')" class="btn-secondary text-xs">
                            <i class="fas fa-pen-to-square"></i>
                            <span>${state.lang === 'en' ? 'Edit photos and details' : 'تعديل الصور والبيانات'}</span>
                        </button>
                        <button type="button" onclick="deleteHotelRoom('${rId}')" class="text-slate-400 hover:text-red-600 p-1.5 transition rounded hover:bg-red-50 cursor-pointer" title="حذف الغرفة">
                            <i class="fas fa-trash-alt text-xs"></i>
                        </button>
                    </div>
                </article>
            `;
        }).join('');

    } catch (err) {
        console.error('Error loading hotel rooms:', err);
        if (cards) {
            cards.innerHTML = `<div class="listing-empty text-red-500">فشل في تحميل الغرف: ${err.message}</div>`;
        }
    }
}

async function handleCreateHotelRoomSubmit(e) {
    if (e) e.preventDefault();

    if (!state.activeHotelId) {
        showToast('لم يتم تحديد الفندق', 'error');
        return;
    }

    const titleAr = document.getElementById('hroom-title-ar')?.value.trim() || '';
    const title = englishContent(document.getElementById('hroom-title')?.value, { required: true });
    if (title == null) return;
    const roomNumber = document.getElementById('hroom-number')?.value.trim();
    const roomType = document.getElementById('hroom-type')?.value || 'standard';
    const price = Number(document.getElementById('hroom-price')?.value || 0);
    const adults = Number(document.getElementById('hroom-adults')?.value || 2);
    const children = Number(document.getElementById('hroom-children')?.value || 0);
    const bedsCount = Number(document.getElementById('hroom-beds-count')?.value || 1);
    const bedTypeAr = document.getElementById('hroom-bed-type-ar')?.value.trim() || '';
    const bedTypeRaw = englishContent(document.getElementById('hroom-bed-type')?.value);
    if (bedTypeRaw == null) return;
    const bedType = bedTypeRaw || 'King Bed';
    const descriptionAr = document.getElementById('hroom-description-ar')?.value.trim() || '';
    const description = englishContent(document.getElementById('hroom-description')?.value);
    if (description == null) return;
    const areaRaw = document.getElementById('hroom-area')?.value;
    const bathrooms = Number(document.getElementById('hroom-bathrooms')?.value || 1);

    if (price <= 0) {
        showToast(state.lang === 'ar' ? 'اكتب سعر الليلة' : 'Enter the nightly price', 'error');
        return;
    }

    const imageInput = document.getElementById('hroom-images');
    const imageFiles = Array.from(imageInput?.files || []);
    const keptRoomImages = Array.isArray(window.hotelRoomMediaState?.images) ? window.hotelRoomMediaState.images : [];

    if (!imageFiles.length && !keptRoomImages.length) {
        showToast(state.lang === 'ar' ? 'أضف صورة واحدة على الأقل للغرفة' : 'Add at least one room photo', 'error');
        return;
    }
    if ((imageFiles.length + keptRoomImages.length) > 6) {
        showToast('يمكن إضافة 6 صور كحد أقصى للغرفة', 'error');
        return;
    }
    const selectedAmenities = typeof selectedHotelRoomAmenities === 'function' ? selectedHotelRoomAmenities() : { wifi: false };
    if (selectedAmenities.wifi) {
        const ssid = document.getElementById('hroom-wifi-ssid')?.value.trim();
        const pass = document.getElementById('hroom-wifi-password')?.value;
        if (!ssid || !pass) {
            showToast(state.lang === 'ar' ? 'اكتب اسم شبكة الواي فاي وكلمة المرور' : 'Enter the Wi-Fi name and password', 'error');
            return;
        }
    }

    const payload = new FormData();
    payload.append('hotel', state.activeHotelId);
    payload.append('title', title);
    payload.append('titleAr', titleAr);
    payload.append('description', description);
    payload.append('descriptionAr', descriptionAr);
    payload.append('roomNumber', roomNumber || '');
    payload.append('roomType', roomType);
    payload.append('price', String(price));
    payload.append('pricing', JSON.stringify({
        basePrice: price,
        finalPrice: price,
        pricingUnit: 'per_night',
        currency: 'USD',
    }));
    payload.append('capacity', JSON.stringify({
        adults,
        children,
        maxGuests: adults + children,
    }));
    payload.append('beds', JSON.stringify({
        count: bedsCount,
        bedType,
        bedTypeAr,
    }));
    payload.append('bathrooms', String(bathrooms || 1));
    if (areaRaw !== undefined && areaRaw !== '' && !Number.isNaN(Number(areaRaw))) {
        payload.append('area', String(Number(areaRaw)));
    }
    payload.append('active', 'true');
    if (typeof collectHotelRoomMediaPayload === 'function') collectHotelRoomMediaPayload(payload);
    imageFiles.forEach((file) => payload.append('images', file));

    const submitBtn = document.getElementById('hroom-submit-btn');
    const originalBtnHtml = submitBtn?.innerHTML;
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i><span>جاري الحفظ...</span>';
    }

    try {
        const editingId = state.editingHotelRoomId;
        if (editingId) {
            await apiFetch('/api/v1/rooms/' + editingId, {
                method: 'PATCH',
                body: payload,
            });
            showToast(state.lang === 'en' ? 'Room photos and details saved' : 'تم حفظ صور وبيانات الغرفة', 'success');
        } else {
            await apiFetch('/api/v1/advertisements/' + state.activeHotelId + '/rooms', {
                method: 'POST',
                body: payload,
            });
            showToast('تمت إضافة الغرفة الفندقية بنجاح!', 'success');
        }
        document.getElementById('hotel-room-add-form')?.reset();
        if (typeof resetHotelRoomMediaState === 'function') resetHotelRoomMediaState();
        else clearHotelRoomImagePreview();
        document.getElementById('hroom-wifi-fields')?.classList.add('hidden');
        document.getElementById('hroom-kitchen-photos-wrap')?.classList.add('hidden');
        state.editingHotelRoomId = null;
        switchHotelRoomsSubTab('list');
        loadHotelRooms(state.activeHotelId);
    } catch (err) {
        // apiFetch shows error toast
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }
    }
}

function roomImageSrc(img) {
    if (!img) return 'images/kuba-logo.jpeg';
    if (img.startsWith('http')) return img;
    const path = img.startsWith('/uploads/') ? img : ('/uploads/' + String(img).replace(/^\/+/, ''));
    const base = typeof getApiBaseUrl === 'function' ? getApiBaseUrl() : '';
    return base ? (base + path) : path;
}

function clearHotelRoomImagePreview() {
    const preview = document.getElementById('hroom-images-preview');
    if (preview) preview.innerHTML = '';
}

function previewHotelRoomImages(input) {
    if (typeof queueHotelRoomPendingFiles === 'function') {
        queueHotelRoomPendingFiles('room', input);
        return;
    }
    const preview = document.getElementById('hroom-images-preview');
    if (!input || !preview) return;
    preview.innerHTML = Array.from(input.files || []).map((file) => {
        const url = URL.createObjectURL(file);
        return `<div class="listing-space-thumb is-pending"><img src="${url}" alt=""></div>`;
    }).join('');
}

async function uploadHotelRoomImages(roomId, input) {
    const files = Array.from(input?.files || []);
    if (!files.length) return;
    const room = (state.hotelRooms || []).find((item) => String(item.id || item._id) === String(roomId));
    const existing = Array.isArray(room?.images) ? room.images.length : 0;
    if ((existing + files.length) > 6) {
        showToast('يمكن إضافة 6 صور كحد أقصى للغرفة', 'error');
        input.value = '';
        return;
    }

    const payload = new FormData();
    files.forEach((file) => payload.append('images', file));

    try {
        await apiFetch('/api/v1/rooms/' + roomId, {
            method: 'PATCH',
            body: payload,
        });
        showToast('تم تحديث صور الغرفة', 'success');
        if (state.activeHotelId) loadHotelRooms(state.activeHotelId);
    } catch (err) {
        // apiFetch shows error toast
    } finally {
        if (input) input.value = '';
    }
}

async function deleteHotelRoom(roomId) {
    if (!roomId) return;
    if (!confirm('هل أنت متأكد من رغبتك في حذف هذه الغرفة نهائياً؟')) return;

    try {
        await apiFetch('/api/v1/rooms/' + roomId, {
            method: 'DELETE',
        });

        showToast('تم حذف الغرفة بنجاح', 'success');
        if (state.activeHotelId) {
            loadHotelRooms(state.activeHotelId);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

// Global window bindings for inline HTML handlers
window.openModal = function(id) { document.getElementById(id)?.classList.add('active'); };
window.openBookingDetailsModal = openBookingDetailsModal;
window.changeBookingStatusAndRefresh = changeBookingStatusAndRefresh;
window.openHotelRoomsManagementModal = openHotelRoomsManagementModal;
window.switchHotelRoomsSubTab = switchHotelRoomsSubTab;
window.startAddHotelRoom = startAddHotelRoom;
window.openHotelRoomEditor = openHotelRoomEditor;
window.loadHotelRooms = loadHotelRooms;
window.handleCreateHotelRoomSubmit = handleCreateHotelRoomSubmit;
window.previewHotelRoomImages = previewHotelRoomImages;
window.uploadHotelRoomImages = uploadHotelRoomImages;
window.deleteHotelRoom = deleteHotelRoom;
function openOwnerHotelRoomsModal() {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    switchTab(listingUsesRooms(ad) ? 'owner-rooms' : 'owner-spaces');
}
window.openOwnerHotelRoomsModal = openOwnerHotelRoomsModal;

// ─── OWNER PORTAL: CONTROLLER & VIEWS ─────────────────────────────────────────

async function initOwnerPortal() {
    try {
        const promises = [];
        if (!state.categories || state.categories.length === 0) promises.push(loadCategories());
        if (!state.cities || state.cities.length === 0) promises.push(loadCitiesAndRegions());
        if (!state.unitTypes || state.unitTypes.length === 0) promises.push(loadUnitTypes());
        if (promises.length > 0) await Promise.allSettled(promises);

        const res = await apiFetch('/api/v1/admin/advertisements?limit=0');
        state.ownerAds = res.data?.advertisements || (Array.isArray(res.data) ? res.data : []);

        if (state.activeOwnerAdId && !state.ownerAds.some(a => String(a.id || a._id) === String(state.activeOwnerAdId))) {
            state.activeOwnerAdId = null;
            state.managingAdId = null;
        }

        if (state.ownerAds.length === 0) {
            state.activeOwnerAdId = null;
            showToast('لا يوجد إعلانات مسندة لحسابك حالياً. يرجى التواصل مع إدارة كوبا لتفعيل إعلانك.', 'warning');
        }

        if (LISTING_WORKSPACE_TABS.includes(state.currentTab) && !state.activeOwnerAdId) {
            state.currentTab = 'owner-home';
        }
        if (state.currentTab && !state.currentTab.startsWith('owner-')) {
            state.currentTab = 'owner-home';
        }

        loadCurrentTab();
    } catch (err) {
        console.error('Owner portal init error:', err);
    }
}

function renderOwnerEmptyState() {
    const title = document.getElementById('owner-home-title');
    const subtitle = document.getElementById('owner-home-subtitle');
    if (title) title.textContent = 'مرحباً بك في بوابة صاحب الإعلان';
    if (subtitle) subtitle.textContent = 'لا توجد إعلانات مرتبطة بحسابك بعد. يرجى مراجعة إدارة النظام لربط إعلانك.';
}

function switchOwnerActiveAd(adId) {
    if (!adId) return;
    openAdWorkspace(adId);
}

function getActiveOwnerAd() {
    const pools = [...(state.ownerAds || []), ...(state.advertisements || [])];
    if (!pools.length || !state.activeOwnerAdId) return null;
    return pools.find(a => String(a.id || a._id) === String(state.activeOwnerAdId)) || null;
}

function ownerHomeAdPlace(ad) {
    const cityName = ad.city?.name || (state.cities.find(c => (c.id || c._id) === (ad.city?._id || ad.city))?.name || '');
    const regionName = ad.region?.name || (state.regions.find(r => (r.id || r._id) === (ad.region?._id || ad.region))?.name || '');
    return [cityName, regionName].filter(Boolean).join(' · ') || ad.location || 'بدون موقع';
}

function bookingAdvertisementTitle(booking) {
    const ad = booking?.advertisement;
    if (ad && typeof ad === 'object' && ad.title) return ad.title;
    const itemAd = booking?.items?.[0]?.advertisement;
    if (itemAd && typeof itemAd === 'object' && itemAd.title) return itemAd.title;
    const adId = (ad && typeof ad === 'object' ? (ad.id || ad._id) : ad) || (itemAd && typeof itemAd === 'object' ? (itemAd.id || itemAd._id) : itemAd);
    const match = (state.ownerAds || []).find((item) => String(item.id || item._id) === String(adId));
    return match?.title || '';
}

async function loadOwnerPortalData() {
    const adsRes = await apiFetch('/api/v1/admin/advertisements?limit=0');
    state.ownerAds = adsRes.data?.advertisements || (Array.isArray(adsRes.data) ? adsRes.data : []);
    const bookingsRes = await apiFetch('/api/v1/admin/bookings');
    state.ownerBookings = bookingsRes.data?.bookings || bookingsRes.data || [];
}

async function loadOwnerHomeTab() {
    try {
        await loadOwnerPortalData();
    } catch (err) {
        console.warn('Failed to load owner dashboard:', err);
    }
    renderOwnerHome();
}

async function loadOwnerAdsTab() {
    const grid = document.getElementById('owner-home-ads-grid');
    if (grid && !(state.ownerAds || []).length) {
        grid.innerHTML = '<div class="ads-grid-empty">جاري تحميل إعلاناتك...</div>';
    }
    try {
        await loadOwnerPortalData();
        const reqRes = await apiFetch('/api/v1/admin/register-as-owner/mine');
        state.ownerListingRequests = reqRes.data?.requests || [];
    } catch (err) {
        console.warn('Failed to load owner listings:', err);
    }
    renderOwnerListingRequests();
    renderOwnerHomeAds();
}

async function loadOwnerAddAdTab() {
    await ensureListingMeta();
    populateOwnerAddAdLookups();
}

function populateOwnerAddAdLookups() {
    const category = document.getElementById('owner-add-category');
    const unitType = document.getElementById('owner-add-unit-type');
    const city = document.getElementById('owner-add-city');
    if (category) category.innerHTML = '<option value="">-- اختر التصنيف --</option>' + groupedCategoryOptionsHtml('');
    if (unitType) {
        unitType.innerHTML = '<option value="">-- اختر نوع الوحدة --</option>' +
            (state.unitTypes || []).map((ut) => `<option value="${ut.id || ut._id}">${fieldText(ut)}</option>`).join('');
    }
    if (city) {
        city.innerHTML = '<option value="">-- اختر المدينة --</option>' +
            (state.cities || []).map((c) => `<option value="${c.id || c._id}">${c.name}</option>`).join('');
    }
    onOwnerAddAdCityChange();
}

function onOwnerAddAdCityChange() {
    const cityId = document.getElementById('owner-add-city')?.value || '';
    const select = document.getElementById('owner-add-region');
    if (!select) return;
    let regions = state.regions || [];
    if (cityId) {
        regions = regions.filter((r) => String(r.city?._id || r.city?.id || r.city) === String(cityId));
    }
    select.innerHTML = '<option value="">-- اختر المنطقة --</option>' +
        regions.map((r) => `<option value="${r.id || r._id}">${r.name}</option>`).join('');
}

function ownerListingRequestBadge(status) {
    const map = {
        pending: { ar: 'قيد المراجعة', en: 'Under review', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
        approved: { ar: 'مقبول', en: 'Approved', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
        rejected: { ar: 'مرفوض', en: 'Rejected', cls: 'bg-rose-100 text-rose-800 border-rose-200' },
    };
    const item = map[status] || { ar: status, en: status, cls: 'bg-slate-100 text-slate-700' };
    const label = state.lang === 'ar' ? item.ar : item.en;
    return `<span class="badge border text-[10px] font-bold ${item.cls}">${label}</span>`;
}

function renderOwnerListingRequests() {
    const list = document.getElementById('owner-listing-requests-list');
    const countEl = document.getElementById('owner-listing-requests-count');
    const requests = state.ownerListingRequests || [];
    if (countEl) countEl.textContent = `${requests.length} طلب`;
    if (!list) return;
    if (!requests.length) {
        list.innerHTML = '<div class="listing-empty">لا توجد طلبات إضافة إعلان حالياً</div>';
        return;
    }
    list.innerHTML = requests.map((item) => {
        const ad = item.advertisement || {};
        const title = fieldText(ad, 'title') || ad.title || 'إعلان بدون عنوان';
        const created = item.createdAt ? new Date(item.createdAt).toLocaleDateString('ar-EG') : '';
        const reason = item.rejectionReason ? `<div class="text-[11px] text-rose-600 mt-1">${escapeHtmlText(item.rejectionReason)}</div>` : '';
        return `
            <div class="owner-request-item">
                <div>
                    <div class="font-bold text-slate-900 text-xs">${escapeHtmlText(title)}</div>
                    <div class="text-[11px] text-slate-500">${created}</div>
                    ${reason}
                </div>
                ${ownerListingRequestBadge(item.status)}
            </div>
        `;
    }).join('');
}

async function handleOwnerAddAdSubmit(event) {
    event.preventDefault();
    const title = document.getElementById('owner-add-title')?.value.trim() || '';
    const titleAr = document.getElementById('owner-add-title-ar')?.value.trim() || '';
    const category = document.getElementById('owner-add-category')?.value || '';
    if (!title && !titleAr) {
        showToast('اكتب عنوان الإعلان', 'warning');
        return false;
    }
    if (!category) {
        showToast('اختَر التصنيف', 'warning');
        return false;
    }

    const fd = new FormData();
    fd.set('title', title || titleAr);
    fd.set('titleAr', titleAr);
    fd.set('category', category);
    const unitType = document.getElementById('owner-add-unit-type')?.value || '';
    if (unitType) fd.set('unitType', unitType);
    const city = document.getElementById('owner-add-city')?.value || '';
    if (city) fd.set('city', city);
    const region = document.getElementById('owner-add-region')?.value || '';
    if (region) fd.set('region', region);
    fd.set('location', document.getElementById('owner-add-location')?.value.trim() || '');
    fd.set('locationAr', document.getElementById('owner-add-location')?.value.trim() || '');
    const address = document.getElementById('owner-add-address')?.value.trim() || '';
    fd.set('address', address);
    fd.set('addressAr', address);
    const mapUrl = document.getElementById('owner-add-map-url')?.value.trim() || '';
    if (mapUrl) fd.set('mapUrl', mapUrl);
    const lat = document.getElementById('owner-add-lat')?.value.trim() || '';
    const lng = document.getElementById('owner-add-lng')?.value.trim() || '';
    if (lat) fd.set('latitude', lat);
    if (lng) fd.set('longitude', lng);
    fd.set('description', document.getElementById('owner-add-description')?.value.trim() || '');
    fd.set('descriptionAr', document.getElementById('owner-add-description-ar')?.value.trim() || '');
    const price = document.getElementById('owner-add-price')?.value || '0';
    fd.set('price', price);
    fd.set('pricing[basePrice]', price);
    fd.set('pricing[currency]', 'USD');
    fd.set('currency', 'USD');
    fd.set('pricing[pricingUnit]', 'per_night');

    const mainImage = document.getElementById('owner-add-image')?.files?.[0];
    if (mainImage) fd.set('image', mainImage);
    const gallery = [...(document.getElementById('owner-add-images')?.files || [])].slice(0, LISTING_GALLERY_MAX);
    gallery.forEach((file) => fd.append('images', file));

    const btn = document.getElementById('owner-add-ad-submit');
    if (btn) btn.disabled = true;
    try {
        const res = await apiFetch('/api/v1/admin/register-as-owner/mine', {
            method: 'POST',
            body: fd,
            silent: true,
        });
        showToast(res.message || 'تم إرسال طلب الإعلان للمراجعة. بعد القبول هيظهر مع إعلاناتك.', 'success');
        document.getElementById('owner-add-ad-form')?.reset();
        switchTab('owner-ads');
    } catch (err) {
        showToast(err.message || 'تعذّر إرسال الطلب', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
    return false;
}

function ownerBookingStats(bookings) {
    const list = bookings || [];
    return {
        total: list.length,
        pending: list.filter((b) => b.status === 'pending').length,
        confirmed: list.filter((b) => b.status === 'confirmed').length,
        revenue: list
            .filter((b) => b.status === 'confirmed' || b.status === 'completed')
            .reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0),
    };
}

function renderOwnerHome() {
    const ads = state.ownerAds || [];
    const bookings = state.ownerBookings || [];
    const stats = ownerBookingStats(bookings);
    const activeCount = ads.filter((ad) => ad.active !== false).length;

    const adsEl = document.getElementById('owner-home-kpi-ads');
    const adsHint = document.getElementById('owner-home-kpi-ads-hint');
    const bookingsEl = document.getElementById('owner-home-kpi-bookings');
    const pendingEl = document.getElementById('owner-home-kpi-pending');
    const revenueEl = document.getElementById('owner-home-kpi-revenue');
    if (adsEl) adsEl.textContent = ads.length;
    if (adsHint) adsHint.textContent = ads.length ? `${activeCount} نشط من ${ads.length}` : 'كل الوحدات المرتبطة بحسابك';
    if (bookingsEl) bookingsEl.textContent = stats.total;
    if (pendingEl) pendingEl.textContent = stats.pending;
    if (revenueEl) revenueEl.textContent = dashboardMoney(stats.revenue);

    if (!ads.length) renderOwnerEmptyState();
    renderOwnerHomeAdsPreview();
    renderOwnerHomePending();
    renderOwnerHomeRecentBookings();
}

function renderOwnerHomeAdsPreview() {
    const container = document.getElementById('owner-home-ads-preview');
    if (!container) return;
    const ads = (state.ownerAds || []).slice(0, 4);
    if (!ads.length) {
        container.innerHTML = '<div class="listing-empty">لا توجد إعلانات مرتبطة بحسابك بعد.</div>';
        return;
    }
    container.innerHTML = ads.map((ad) => {
        const adId = ad.id || ad._id;
        const imgSrc = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : 'images/kuba-logo.jpeg');
        const price = ad.pricing?.finalPrice || ad.price || 0;
        return `
            <button type="button" class="owner-dash-ad" onclick="openAdWorkspace('${adId}', 'owner-listing')">
                <img src="${imgSrc}" alt="${escapeHtmlText(ad.title || '')}" onerror="this.src='images/kuba-logo.jpeg'">
                <div>
                    <strong>${escapeHtmlText(ad.title || 'إعلان بدون عنوان')}</strong>
                    <span>${escapeHtmlText(ownerHomeAdPlace(ad))} · ${dashboardMoney(price)}</span>
                </div>
            </button>
        `;
    }).join('');
}

function renderOwnerHomeRecentBookings() {
    const container = document.getElementById('owner-home-recent-bookings');
    if (!container) return;
    const list = (state.ownerBookings || []).slice(0, 5);
    if (!list.length) {
        container.innerHTML = '<div class="listing-empty">لا توجد حجوزات بعد</div>';
        return;
    }
    const statusLabel = { pending: 'قيد الانتظار', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' };
    container.innerHTML = list.map((b) => {
        const guestName = b.guestDetails?.fullName || b.user?.name || 'عميل';
        const listingTitle = bookingAdvertisementTitle(b);
        const startStr = b.startDate ? new Date(b.startDate).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' }) : '';
        return `
            <div class="listing-pending-item">
                <div>
                    <div class="font-bold text-slate-900 text-xs">${escapeHtmlText(guestName)}</div>
                    <div class="text-[11px] text-slate-500">${listingTitle ? `${escapeHtmlText(listingTitle)} · ` : ''}${startStr} · <span class="font-bold text-[#2D4F2E]">${dashboardMoney(b.totalPrice || 0)}</span></div>
                </div>
                <span class="badge ${b.status === 'pending' ? 'badge-brand' : 'badge-success'}">${statusLabel[b.status] || b.status}</span>
            </div>
        `;
    }).join('');
}

function renderOwnerHomeAds() {
    const grid = document.getElementById('owner-home-ads-grid');
    const countEl = document.getElementById('owner-home-ads-count');
    if (!grid) return;

    const search = document.getElementById('owner-home-search')?.value.trim().toLowerCase() || '';
    const status = document.getElementById('owner-home-status')?.value || '';
    const roomsFilter = document.getElementById('owner-home-rooms')?.value || '';
    let ads = [...(state.ownerAds || [])];

    if (status === 'true') ads = ads.filter((ad) => ad.active !== false);
    if (status === 'false') ads = ads.filter((ad) => ad.active === false);
    if (roomsFilter === 'rooms') ads = ads.filter((ad) => listingUsesRooms(ad));
    if (roomsFilter === 'unit') ads = ads.filter((ad) => !listingUsesRooms(ad));
    if (search) {
        ads = ads.filter((ad) => {
            const hay = [ad.title, ad.location, ownerHomeAdPlace(ad), fieldText(ad.unitType)].join(' ').toLowerCase();
            return hay.includes(search);
        });
    }

    if (countEl) countEl.textContent = `${ads.length} إعلان`;

    if (!(state.ownerAds || []).length) {
        grid.innerHTML = '<div class="ads-grid-empty">لا توجد إعلانات مرتبطة بحسابك بعد. يرجى مراجعة إدارة النظام لربط إعلانك.</div>';
        return;
    }
    if (!ads.length) {
        grid.innerHTML = '<div class="ads-grid-empty">لا توجد إعلانات مطابقة للبحث.</div>';
        return;
    }

    grid.innerHTML = ads.map((ad) => {
        const adId = ad.id || ad._id;
        const imgSrc = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : 'https://placehold.co/400x250?text=No+Image');
        const isActive = ad.active !== false;
        const pricing = ad.pricing || {};
        const finalPrice = pricing.finalPrice || ad.price || 0;
        const pricingUnit = pricing.pricingUnit || 'per_night';
        const pricingUnitLabel = {
            per_night: '/ ليلة',
            per_hour: '/ ساعة',
            per_day: '/ يوم',
            per_trip: '/ رحلة',
            per_ticket: '/ تذكرة',
            fixed: 'سعر ثابت',
        }[pricingUnit] || '';
        const typeName = ad.unitType ? fieldText(ad.unitType) : (ad.type || 'وحدة');
        const place = ownerHomeAdPlace(ad);
        const statusLabel = isActive ? 'نشط' : 'معطل';
        const usesRooms = listingUsesRooms(ad);
        const kindClass = usesRooms ? 'is-rooms' : 'is-unit';
        const manageTab = usesRooms ? 'owner-rooms' : 'owner-spaces';
        const manageLabel = usesRooms ? 'الغرف' : 'المساحات';

        return `
            <article class="ad-card${isActive ? '' : ' is-inactive'}" data-ad-id="${escapeHtmlText(String(adId))}">
                <div class="ad-card-media">
                    <img src="${imgSrc}" alt="${escapeHtmlText(ad.title || '')}" loading="lazy" onerror="this.src='https://placehold.co/400x250?text=No+Image'">
                    <span class="listing-kind-badge ${kindClass}">${listingKindLabel(ad)}</span>
                </div>
                <div class="ad-card-body">
                    <div class="ad-card-title">${escapeHtmlText(ad.title || 'إعلان بدون عنوان')}</div>
                    <div class="ad-card-meta">${escapeHtmlText(typeName)} · ${escapeHtmlText(place)}</div>
                    <div class="ad-card-price">${dashboardMoney(finalPrice)} <span class="ad-card-meta">${pricingUnitLabel}</span></div>
                    <label class="ad-card-status-row" title="تفعيل أو إيقاف الإعلان">
                        <span class="ad-card-status-label">${statusLabel}</span>
                        <span class="switch">
                            <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleOwnerListingActive('${adId}', this)">
                            <span class="slider"></span>
                        </span>
                    </label>
                    <div class="ad-card-actions">
                        <button type="button" onclick="openAdWorkspace('${adId}', 'owner-listing')" class="gold-btn">تعديل الإعلان</button>
                        <button type="button" onclick="openAdWorkspace('${adId}', '${manageTab}')" class="btn-secondary">${manageLabel}</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function renderOwnerHomePending() {
    const container = document.getElementById('owner-home-pending-bookings');
    if (!container) return;

    const pendingList = (state.ownerBookings || []).filter((b) => b.status === 'pending').slice(0, 6);
    if (!pendingList.length) {
        container.innerHTML = '<div class="listing-empty">لا توجد طلبات حجز بانتظار التأكيد حالياً</div>';
        return;
    }

    container.innerHTML = pendingList.map((b) => {
        const bId = b.id || b._id;
        const customer = b.user || {};
        const guestName = b.guestDetails?.fullName || customer.name || 'عميل';
        const listingTitle = bookingAdvertisementTitle(b);
        const startStr = b.startDate ? new Date(b.startDate).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' }) : '';
        const endStr = b.endDate ? new Date(b.endDate).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' }) : '';

        return `
            <div class="listing-pending-item">
                <div>
                    <div class="font-bold text-slate-900 text-xs">${escapeHtmlText(guestName)}</div>
                    <div class="text-[11px] text-slate-500">${listingTitle ? `${escapeHtmlText(listingTitle)} · ` : ''}${startStr} إلى ${endStr} · <span class="font-bold text-[#2D4F2E]">${dashboardMoney(b.totalPrice || 0)}</span></div>
                </div>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'confirmed')" class="gold-btn text-[11px]">تأكيد</button>
                    <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'cancelled')" class="btn-danger text-[11px]">رفض</button>
                </div>
            </div>
        `;
    }).join('');
}

async function toggleOwnerListingActive(adId, input) {
    const ad = (state.ownerAds || []).find((item) => String(item.id || item._id) === String(adId));
    if (!ad || !input) return;

    const newActive = Boolean(input.checked);
    const previous = ad.active !== false;
    if (newActive === previous) return;

    input.disabled = true;
    ad.active = newActive;
    const card = input.closest('.ad-card');
    const label = card?.querySelector('.ad-card-status-label');
    if (card) card.classList.toggle('is-inactive', !newActive);
    if (label) label.textContent = newActive ? 'نشط' : 'معطل';

    try {
        await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        showToast(newActive ? 'تم تفعيل الإعلان، أصبح معروضاً للعملاء' : 'تم إيقاف الإعلان، لن يظهر في نتائج البحث', 'success');
        const adsHint = document.getElementById('owner-home-kpi-ads-hint');
        if (adsHint) {
            const ads = state.ownerAds || [];
            const activeCount = ads.filter((item) => item.active !== false).length;
            adsHint.textContent = ads.length ? `${activeCount} نشط من ${ads.length}` : 'كل الوحدات المرتبطة بحسابك';
        }
        const status = document.getElementById('owner-home-status')?.value || '';
        if (status === 'true' || status === 'false') renderOwnerHomeAds();
    } catch (err) {
        ad.active = previous;
        input.checked = previous;
        if (card) card.classList.toggle('is-inactive', !previous);
        if (label) label.textContent = previous ? 'نشط' : 'معطل';
    } finally {
        input.disabled = false;
    }
}

// ── OWNER TAB 1: OVERVIEW ──

async function loadOwnerOverviewTab() {
    const ad = getActiveOwnerAd();
    if (!ad) {
        if (isOwnerUser()) switchTab('owner-ads');
        else renderOwnerEmptyState();
        return;
    }

    const welcomeTitle = document.getElementById('owner-welcome-title');
    const welcomeSub = document.getElementById('owner-welcome-subtitle');
    if (welcomeTitle) welcomeTitle.textContent = ad.title || 'إدارة الإعلان';
    if (welcomeSub) welcomeSub.textContent = `ملخص الحجوزات والصور والمواعيد في ${ad.location || ad.city?.name || 'كوبا'}`;

    updateOwnerAdStatusUI(ad.active !== false);

    const previewImg = document.getElementById('owner-preview-image');
    const previewPrice = document.getElementById('owner-preview-price-tag');
    const previewTitle = document.getElementById('owner-preview-title');
    const previewLoc = document.getElementById('owner-preview-location');
    const previewCount = document.getElementById('owner-preview-photos-count');
    const previewType = document.getElementById('owner-preview-type');

    const imgSrc = ad.image?.startsWith('http') ? ad.image : (ad.image ? `/uploads/${ad.image}` : 'images/kuba-logo.jpeg');
    if (previewImg) previewImg.src = imgSrc;

    const finalP = ad.pricing?.finalPrice || ad.price || 0;
    const pUnit = listingPricingUnitShort(ad);
    if (previewPrice) previewPrice.textContent = pUnit ? `${dashboardMoney(finalP)} / ${pUnit}` : dashboardMoney(finalP);
    if (previewTitle) previewTitle.textContent = ad.title || '--';
    if (previewLoc) previewLoc.innerHTML = `<i class="fas fa-location-dot"></i><span>${escapeHtmlText(ad.location || ad.city?.name || (state.lang === 'en' ? 'No location' : 'غير محدد'))}</span>`;
    const photosCount = (ad.image ? 1 : 0) + listingGalleryImages(ad).length;
    if (previewCount) previewCount.textContent = photosCount;
    if (previewType) previewType.textContent = fieldText(ad.unitType) || (state.lang === 'en' ? 'Stay' : 'وحدة سكنية');

    try {
        const adId = ad.id || ad._id;
        const res = await apiFetch(`/api/v1/admin/bookings?advertisement=${adId}`);
        state.ownerBookings = res.data?.bookings || res.data || [];
    } catch (err) {
        console.warn('Failed to load owner bookings for overview:', err);
    }

    renderOwnerOverviewKPIs();
}

function updateOwnerAdStatusUI(isActive) {
    const badge = document.getElementById('owner-ad-status-badge');
    const btn = document.getElementById('owner-toggle-status-btn');
    const btnText = document.getElementById('owner-toggle-status-text');
    const headerSwitch = document.getElementById('listing-workspace-active');
    const headerLabel = document.getElementById('listing-workspace-status-label');
    const formSwitch = document.getElementById('owner-form-active');

    if (isActive) {
        if (badge) {
            badge.textContent = 'نشط ومعروض للعملاء';
            badge.className = 'badge badge-success';
        }
        if (btn) btn.className = 'btn-secondary text-xs hidden';
        if (btnText) btnText.textContent = 'إيقاف الإعلان مؤقتاً';
    } else {
        if (badge) {
            badge.textContent = 'متوقف ومخفي عن البحث';
            badge.className = 'badge badge-danger';
        }
        if (btn) btn.className = 'gold-btn text-xs hidden';
        if (btnText) btnText.textContent = 'تفعيل الإعلان الآن';
    }

    if (headerSwitch) headerSwitch.checked = Boolean(isActive);
    if (headerLabel) headerLabel.textContent = isActive ? 'نشط' : 'معطل';
    if (formSwitch) formSwitch.checked = Boolean(isActive);
}

async function setOwnerAdActive(nextActive, input) {
    const ad = getActiveOwnerAd();
    if (!ad) return;

    const newActive = Boolean(nextActive);
    const previous = ad.active !== false;
    if (newActive === previous) {
        updateOwnerAdStatusUI(previous);
        return;
    }

    if (input) input.disabled = true;
    try {
        await apiFetch(`/api/v1/admin/advertisements/${ad.id || ad._id}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: newActive }),
        });
        ad.active = newActive;
        updateOwnerAdStatusUI(newActive);
        showToast(newActive ? 'تم تفعيل الإعلان بنجاح، أصبح معروضاً للعملاء' : 'تم إيقاف الإعلان مؤقتاً، لن يظهر في نتائج البحث', 'success');
    } catch (err) {
        ad.active = previous;
        updateOwnerAdStatusUI(previous);
    } finally {
        if (input) input.disabled = false;
    }
}

async function toggleOwnerAdStatus() {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    await setOwnerAdActive(!(ad.active !== false));
}

function renderOwnerOverviewKPIs() {
    const list = state.ownerBookings || [];

    const total = list.length;
    const confirmed = list.filter(b => b.status === 'confirmed').length;
    const pending = list.filter(b => b.status === 'pending').length;
    const revenue = list
        .filter(b => b.status === 'confirmed' || b.status === 'completed')
        .reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0);

    const totalEl = document.getElementById('owner-kpi-total-bookings');
    const confEl = document.getElementById('owner-kpi-confirmed-bookings');
    const pendEl = document.getElementById('owner-kpi-pending-bookings');
    const revEl = document.getElementById('owner-kpi-revenue');

    if (totalEl) totalEl.textContent = total;
    if (confEl) confEl.textContent = confirmed;
    if (pendEl) pendEl.textContent = pending;
    if (revEl) revEl.textContent = dashboardMoney(revenue);

    const recentContainer = document.getElementById('owner-overview-recent-bookings');
    const latestContainer = document.getElementById('owner-overview-latest-bookings');
    const isEn = state.lang === 'en';
    const pendingList = list.filter(b => b.status === 'pending').slice(0, 4);
    const latestList = list.slice(0, 4);
    const statusLabel = isEn
        ? { pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' }
        : { pending: 'قيد الانتظار', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' };

    if (recentContainer) {
        if (pendingList.length === 0) {
            recentContainer.innerHTML = `<div class="listing-empty"><i class="fas fa-inbox"></i>${isEn ? 'No requests are waiting for confirmation' : 'لا توجد طلبات حجز بانتظار التأكيد حالياً'}</div>`;
        } else {
            recentContainer.innerHTML = pendingList.map(b => {
                const bId = b.id || b._id;
                const customer = b.user || {};
                const guestName = b.guestDetails?.fullName || customer.name || (isEn ? 'Guest' : 'عميل');
                const startStr = listingOverviewDate(b.startDate);
                const endStr = listingOverviewDate(b.endDate);
                const range = [startStr, endStr].filter(Boolean).join(isEn ? ' to ' : ' إلى ');

                return `
                    <div class="listing-pending-item">
                        <div class="listing-pending-copy">
                            <strong>${escapeHtmlText(guestName)}</strong>
                            <span>${escapeHtmlText(range)}${range ? ' · ' : ''}<b>${dashboardMoney(b.totalPrice || 0)}</b></span>
                        </div>
                        <div class="listing-pending-actions">
                            <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'confirmed')" class="gold-btn">${isEn ? 'Confirm' : 'تأكيد'}</button>
                            <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'cancelled')" class="btn-danger">${isEn ? 'Reject' : 'رفض'}</button>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    const latestCard = document.getElementById('owner-overview-latest-wrap') || latestContainer?.closest('.listing-recent-card');
    if (latestCard) latestCard.classList.toggle('hidden', latestList.length === 0);

    if (latestContainer) {
        if (latestList.length === 0) {
            latestContainer.innerHTML = `<div class="listing-empty"><i class="fas fa-calendar-xmark"></i>${isEn ? 'No bookings yet' : 'لا توجد حجوزات بعد'}</div>`;
        } else {
            latestContainer.innerHTML = latestList.map(b => {
                const customer = b.user || {};
                const guestName = b.guestDetails?.fullName || customer.name || (isEn ? 'Guest' : 'عميل');
                const startStr = listingOverviewDate(b.startDate);
                const badgeClass = b.status === 'pending' ? 'badge-brand' : (b.status === 'cancelled' ? 'badge-danger' : 'badge-success');
                return `
                    <div class="listing-pending-item">
                        <div class="listing-pending-copy">
                            <strong>${escapeHtmlText(guestName)}</strong>
                            <span>${escapeHtmlText(startStr)}${startStr ? ' · ' : ''}<b>${dashboardMoney(b.totalPrice || 0)}</b></span>
                        </div>
                        <span class="badge ${badgeClass}">${statusLabel[b.status] || b.status}</span>
                    </div>
                `;
            }).join('');
        }
    }

    syncListingWorkspace();
}

// ── OWNER TAB 2: LISTING EDITOR ──

async function loadOwnerListingTab() {
    await ensureListingMeta();
    const current = getActiveOwnerAd();
    if (!current) return;
    const adId = current.id || current._id;
    const pair = await fetchLangPair(`/api/v1/admin/advertisements/${adId}`, (res) => res.data?.advertisement);
    const ad = pair.en.id || pair.en._id ? pair.en : current;
    const ar = pair.ar.id || pair.ar._id ? pair.ar : {};

    populateOwnerCategories(ad.category?._id || ad.category?.id || ad.category);
    populateOwnerUnitTypes(ad.unitType?._id || ad.unitType?.id || ad.unitType);
    populateOwnerCities(ad.city?._id || ad.city?.id || ad.city);
    populateOwnerRegions(ad.city?._id || ad.city?.id || ad.city, ad.region?._id || ad.region?.id || ad.region);

    const hotelBtn = document.getElementById('owner-manage-hotel-rooms-btn');
    if (hotelBtn) {
        hotelBtn.classList.toggle('hidden', !listingUsesRooms(ad));
    }

    const titleInput = document.getElementById('owner-form-title');
    if (titleInput) titleInput.value = ad.title || '';
    const titleArInput = document.getElementById('owner-form-title-ar');
    if (titleArInput) titleArInput.value = ar.title || '';
    setHtmlEditor('owner-form-description', descriptionForEditor(ad));
    setHtmlEditor('owner-form-description-ar', descriptionForEditor(ar));

    const p = ad.pricing || {};
    const basePrice = document.getElementById('owner-form-base-price');
    const pricingUnit = document.getElementById('owner-form-pricing-unit');
    const minDuration = document.getElementById('owner-form-min-duration');
    const discountType = document.getElementById('owner-form-discount-type');
    const discountValue = document.getElementById('owner-form-discount-value');

    if (basePrice) basePrice.value = p.basePrice || ad.price || '';
    if (pricingUnit) pricingUnit.value = p.pricingUnit || 'per_night';
    if (minDuration) minDuration.value = p.minDuration || 1;
    if (discountType) discountType.value = p.discountType || 'none';
    if (discountValue) discountValue.value = p.discountValue || 0;
    fillStayFields('owner-form', mergeStayForForm(ad.stay || {}, ar.stay || {}));
    fillTicketFields('owner-form', ad.tickets || []);
    syncListingMode('owner-form');

    calcOwnerFinalPrice();

    const utId = ad.unitType?._id || ad.unitType?.id || ad.unitType;
    if (utId) {
        const localizedAttrs = (state.lang === 'ar' ? ar.attributes : ad.attributes) || ad.attributes || {};
        await onOwnerUnitTypeChanged(localizedAttrs);
    }

    const locInput = document.getElementById('owner-form-location');
    const addrInput = document.getElementById('owner-form-address');
    const latInput = document.getElementById('owner-form-latitude');
    const lngInput = document.getElementById('owner-form-longitude');
    const mapUrlInput = document.getElementById('owner-form-map-url');
    if (mapUrlInput) mapUrlInput.value = ad.mapUrl || '';

    if (locInput) locInput.value = ad.location || '';
    if (addrInput) addrInput.value = ad.address || '';
    const locArInput = document.getElementById('owner-form-location-ar');
    const addrArInput = document.getElementById('owner-form-address-ar');
    if (locArInput) locArInput.value = ar.location || '';
    if (addrArInput) addrArInput.value = ar.address || '';

    const hasCoords = ad.latitude !== null && ad.latitude !== undefined && !isNaN(Number(ad.latitude)) &&
                      ad.longitude !== null && ad.longitude !== undefined && !isNaN(Number(ad.longitude));

    if (hasCoords) {
        if (latInput) latInput.value = Number(ad.latitude);
        if (lngInput) lngInput.value = Number(ad.longitude);
    } else {
        if (latInput) latInput.value = '';
        if (lngInput) lngInput.value = '';
    }

    const activeCheck = document.getElementById('owner-form-active');
    if (activeCheck) activeCheck.checked = ad.active !== false;

    refreshOwnerMapStatus();

    if (state.currentTab !== 'owner-map') return;

    const showOwnerMap = () => {
        initOwnerMapPicker();
        if (!state.ownerMapInstance) return;
        state.ownerMapInstance.invalidateSize();
        if (hasCoords) {
            setOwnerMapCoordinates(Number(ad.latitude), Number(ad.longitude), true);
            state.ownerMapInstance.setView([Number(ad.latitude), Number(ad.longitude)], 17);
        } else {
            state.ownerMapInstance.setView([27.041086, 33.891272], 11);
            if (state.ownerMapMarker) {
                state.ownerMapInstance.removeLayer(state.ownerMapMarker);
                state.ownerMapMarker = null;
            }
        }
        resizeMapSoon(state.ownerMapInstance);
    };

    if (window.L && window.google?.maps) showOwnerMap();
    else {
        setMapLoading('owner-map-picker', true);
        ensureLeaflet().then(showOwnerMap).catch(() => setMapLoading('owner-map-picker', false));
    }
}

async function loadOwnerMapTab() {
    await loadOwnerListingTab();
}

function populateOwnerCategories(selectedId) {
    const select = document.getElementById('owner-form-category');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر التصنيف --</option>' + groupedCategoryOptionsHtml(selectedId);
}

function populateOwnerUnitTypes(selectedId) {
    const select = document.getElementById('owner-form-unit-type');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر نوع الوحدة --</option>' +
        state.unitTypes.map(ut => {
            const id = ut.id || ut._id;
            return `<option value="${id}" ${String(id) === String(selectedId) ? 'selected' : ''}>${fieldText(ut)} (${ut.slug})</option>`;
        }).join('');
}

function populateOwnerCities(selectedId) {
    const select = document.getElementById('owner-form-city');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر المدينة --</option>' +
        state.cities.map(c => {
            const id = c.id || c._id;
            return `<option value="${id}" ${String(id) === String(selectedId) ? 'selected' : ''}>${c.name}</option>`;
        }).join('');
}

function populateOwnerRegions(cityId, selectedRegionId) {
    const select = document.getElementById('owner-form-region');
    if (!select) return;

    let regions = state.regions;
    if (cityId) {
        regions = regions.filter(r => {
            const rCity = r.city?._id || r.city?.id || r.city;
            return String(rCity) === String(cityId);
        });
    }

    select.innerHTML = '<option value="">-- اختر المنطقة --</option>' +
        regions.map(r => {
            const id = r.id || r._id;
            return `<option value="${id}" ${String(id) === String(selectedRegionId) ? 'selected' : ''}>${r.name}</option>`;
        }).join('');
}

function onOwnerCityChange() {
    const cityId = document.getElementById('owner-form-city')?.value;
    populateOwnerRegions(cityId, '');
}

async function onOwnerUnitTypeChanged(existingAttributes = null) {
    const select = document.getElementById('owner-form-unit-type');
    const container = document.getElementById('owner-dynamic-attributes-container');
    const pricingUnitSelect = document.getElementById('owner-form-pricing-unit');

    if (!select || !select.value) {
        if (container) container.innerHTML = '';
        paintHtmlPreview('owner-form-description', readHtmlEditor('owner-form-description'));
        return;
    }

    const unitTypeId = select.value;
    const ut = state.unitTypes.find(u => (u.id || u._id) === unitTypeId);

    if (ut && pricingUnitSelect) {
        const allowedUnits = ut.pricingUnits || ['per_night'];
        const unitLabels = {
            per_night: 'بالليلة (Per Night)',
            per_hour: 'بالساعة (Per Hour)',
            per_day: 'باليوم (Per Day)',
            per_trip: 'بالرحلة (Per Trip)',
            per_ticket: 'بالتذكرة (Per Ticket)',
            fixed: 'سعر ثابت (Fixed)',
        };
        const curPricingUnit = pricingUnitSelect.value;
        pricingUnitSelect.innerHTML = allowedUnits.map(u => `<option value="${u}">${unitLabels[u] || u}</option>`).join('');
        if (allowedUnits.includes(curPricingUnit)) pricingUnitSelect.value = curPricingUnit;
        syncListingMode('owner-form');
    }

    if (!container) return;

    try {
        const res = await apiFetch(`/api/v1/admin/unit-types/${unitTypeId}/attributes`, { silent: true });
        const attributes = res.data?.attributes || [];

        if (attributes.length === 0) {
            container.innerHTML = '<div class="col-span-full text-slate-400 text-xs py-2">لا توجد خصائص إضافية مخصصة لنوع الوحدة هذا.</div>';
            paintHtmlPreview('owner-form-description', readHtmlEditor('owner-form-description'));
            return;
        }

        const ad = getActiveOwnerAd();
        const currentVals = existingAttributes || ad?.attributes || {};

        container.innerHTML = attributes.map(attr => {
            const key = attr.key || attr.name;
            const label = fieldText(attr) || attr.label || key;
            const dataType = attr.dataType || attr.type || 'string';
            const val = currentVals[key] !== undefined ? currentVals[key] : (attr.defaultValue ?? '');
            const spec = specFieldAttrs(attr);
            const required = attr.required ? 'required' : '';

            if (dataType === 'boolean') {
                const isChecked = val === true || val === 'true' || val === 1;
                return `
                    <div class="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                        <input type="checkbox" id="owner-attr-${key}" name="owner_attr_${key}" data-attr-key="${key}" data-attr-type="boolean" ${spec} ${isChecked ? 'checked' : ''} class="rounded border-slate-300 text-[#2D4F2E] focus:ring-[#2D4F2E]">
                        <label for="owner-attr-${key}" class="text-xs font-semibold text-slate-700 cursor-pointer">${label}</label>
                    </div>
                `;
            }
            if (dataType === 'number') {
                return `
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${label} ${attr.required ? '*' : ''}</label>
                        <input type="number" id="owner-attr-${key}" name="owner_attr_${key}" data-attr-key="${key}" data-attr-type="number" ${spec} value="${val}" ${required} class="form-input text-xs" placeholder="${label}">
                    </div>
                `;
            }
            if (dataType === 'single_select' && Array.isArray(attr.options)) {
                return `
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${label} ${attr.required ? '*' : ''}</label>
                        <select id="owner-attr-${key}" name="owner_attr_${key}" data-attr-key="${key}" data-attr-type="select" ${spec} ${required} class="form-select text-xs">
                            <option value="">-- اختر --</option>
                            ${attr.options.map(opt => `<option value="${opt}" ${String(val) === String(opt) ? 'selected' : ''}>${opt}</option>`).join('')}
                        </select>
                    </div>
                `;
            }
            if (dataType === 'multi_select' && Array.isArray(attr.options)) {
                const selectedArr = Array.isArray(val) ? val : (val ? String(val).split(',') : []);
                return `
                    <div class="sm:col-span-2">
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${label}</label>
                        <div class="flex flex-wrap gap-2">
                            ${attr.options.map(opt => `
                                <label class="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                                    <input type="checkbox" data-attr-key="${key}" data-attr-type="multi" ${spec} value="${opt}" ${selectedArr.includes(opt) ? 'checked' : ''} class="rounded text-[#2D4F2E]">
                                    <span>${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            return `
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">${label} ${attr.required ? '*' : ''}</label>
                    <input type="text" id="owner-attr-${key}" name="owner_attr_${key}" data-attr-key="${key}" data-attr-type="text" ${spec} value="${val}" ${required} class="form-input text-xs" placeholder="${label}">
                </div>
            `;
        }).join('');
        paintHtmlPreview('owner-form-description', readHtmlEditor('owner-form-description'));
    } catch (err) {
        console.warn('Failed to load attributes for owner form:', err);
    }
}

function calcOwnerFinalPrice() {
    const basePrice = parseFloat(document.getElementById('owner-form-base-price')?.value) || 0;
    const discountType = document.getElementById('owner-form-discount-type')?.value || 'none';
    const discountVal = parseFloat(document.getElementById('owner-form-discount-value')?.value) || 0;

    let finalPrice = basePrice;
    if (discountType === 'percentage') {
        const pct = Math.min(Math.max(discountVal, 0), 100);
        finalPrice = basePrice - (basePrice * (pct / 100));
    } else if (discountType === 'fixed') {
        finalPrice = Math.max(0, basePrice - discountVal);
    }

    finalPrice = Math.round(finalPrice * 100) / 100;

    const finalInput = document.getElementById('owner-form-final-price');
    const finalBadge = document.getElementById('owner-form-final-badge');

    if (finalInput) finalInput.value = finalPrice;
    if (finalBadge) finalBadge.textContent = `السعر النهائي: ${dashboardMoney(finalPrice)}`;
}

// ── Leaflet Map Picker for Owner Listing ──
function initOwnerMapPicker() {
    if (typeof L === 'undefined') {
        setMapLoading('owner-map-picker', true);
        ensureLeaflet().then(() => initOwnerMapPicker()).catch(() => setMapLoading('owner-map-picker', false));
        return;
    }

    if (!state.ownerMapInstance) {
        state.ownerMapInstance = L.map('owner-map-picker', {
            center: [27.041086, 33.891272],
            zoom: 12,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(state.ownerMapInstance);

        state.ownerMapInstance.on('click', (e) => {
            setOwnerMapCoordinates(e.latlng.lat, e.latlng.lng, false);
        });
    }

    setMapLoading('owner-map-picker', false);
    setTimeout(() => {
        if (state.ownerMapInstance) state.ownerMapInstance.invalidateSize();
    }, 80);
}

function setOwnerMapCoordinates(lat, lng, panTo = true) {
    if (typeof L === 'undefined') return;
    initOwnerMapPicker();
    if (!state.ownerMapInstance) return;

    const numLat = Number(Number(lat).toFixed(6));
    const numLng = Number(Number(lng).toFixed(6));

    const latInput = document.getElementById('owner-form-latitude');
    const lngInput = document.getElementById('owner-form-longitude');
    if (latInput) latInput.value = numLat;
    if (lngInput) lngInput.value = numLng;
    refreshOwnerMapStatus();

    if (!state.ownerMapMarker) {
        state.ownerMapMarker = L.marker([numLat, numLng], { draggable: true }).addTo(state.ownerMapInstance);
        state.ownerMapMarker.on('dragend', (e) => {
            const pos = e.target.getLatLng();
            setOwnerMapCoordinates(pos.lat, pos.lng, false);
        });
    } else {
        state.ownerMapMarker.setLatLng([numLat, numLng]);
    }

    if (panTo) {
        state.ownerMapInstance.setView([numLat, numLng], Math.max(state.ownerMapInstance.getZoom(), 17));
    }
}

function getOwnerCurrentLocation() {
    if (!navigator.geolocation) {
        showToast('المتصفح لا يدعم تحديد الموقع الجغرافي', 'error');
        return;
    }

    showToast('جاري تحديد موقعك الجغرافي...', 'info');
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            setOwnerMapCoordinates(pos.coords.latitude, pos.coords.longitude, true);
            showToast('تم تحديد الموقع بنجاح', 'success');
        },
        (err) => {
            showToast(`فشل في تحديد الموقع: ${err.message}`, 'error');
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

function saveOwnerListingForm() {
    const form = document.getElementById('owner-listing-form');
    if (!form || form.dataset.submitting === '1') return;
    if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;
    if (typeof form.requestSubmit === 'function') form.requestSubmit();
    else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
}

async function handleOwnerListingSubmit(e) {
    if (e) e.preventDefault();

    const ad = getActiveOwnerAd();
    if (!ad) {
        showToast('لا يوجد إعلان محدد للحفظ', 'error');
        return;
    }
    const adId = ad.id || ad._id;

    const titleAr = document.getElementById('owner-form-title-ar')?.value.trim() || '';
    const title = englishContent(document.getElementById('owner-form-title')?.value, { required: true });
    if (title == null) return;

    const category = document.getElementById('owner-form-category')?.value || null;
    const unitType = document.getElementById('owner-form-unit-type')?.value || null;
    const city = document.getElementById('owner-form-city')?.value || null;
    const region = document.getElementById('owner-form-region')?.value || null;
    const descriptionAr = readHtmlEditor('owner-form-description-ar');
    const description = englishContent(readHtmlEditor('owner-form-description'));
    if (description == null) return;

    const basePrice = parseFloat(document.getElementById('owner-form-base-price')?.value) || 0;
    const pricingUnit = document.getElementById('owner-form-pricing-unit')?.value || 'per_night';
    const minDuration = parseInt(document.getElementById('owner-form-min-duration')?.value, 10) || 1;
    const discountType = document.getElementById('owner-form-discount-type')?.value || 'none';
    const discountValue = parseFloat(document.getElementById('owner-form-discount-value')?.value) || 0;

    const locationAr = document.getElementById('owner-form-location-ar')?.value.trim() || '';
    const location = englishContent(document.getElementById('owner-form-location')?.value);
    if (location == null) return;
    const addressAr = document.getElementById('owner-form-address-ar')?.value.trim() || '';
    const address = englishContent(document.getElementById('owner-form-address')?.value);
    if (address == null) return;
    const lat = document.getElementById('owner-form-latitude')?.value;
    const lng = document.getElementById('owner-form-longitude')?.value;

    const active = document.getElementById('owner-form-active')?.checked !== false;

    const attributes = {};
    document.querySelectorAll('#owner-dynamic-attributes-container [data-attr-key]').forEach(el => {
        const key = el.getAttribute('data-attr-key');
        const type = el.getAttribute('data-attr-type');
        if (type === 'boolean') {
            attributes[key] = el.checked;
        } else if (type === 'number') {
            attributes[key] = el.value !== '' ? Number(el.value) : null;
        } else if (type === 'multi') {
            if (!Array.isArray(attributes[key])) attributes[key] = [];
            if (el.checked) attributes[key].push(el.value);
        } else {
            attributes[key] = el.value;
        }
    });

    const stay = readStayFields('owner-form');
    if (!stay) return;
    const tickets = readTicketFields('owner-form');
    if (!tickets) return;

    const payload = {
        title,
        titleAr,
        description,
        descriptionAr,
        category,
        unitType,
        city,
        region,
        location,
        locationAr,
        address,
        addressAr,
        active,
        basePrice,
        price: basePrice,
        currency: 'USD',
        pricingUnit,
        minDuration,
        discountType,
        discountValue,
        attributes,
        stay,
        tickets,
    };

    if (lat !== '' && lng !== '' && !isNaN(Number(lat)) && !isNaN(Number(lng))) {
        payload.latitude = Number(lat);
        payload.longitude = Number(lng);
    }
    const ownerMapUrl = document.getElementById('owner-form-map-url')?.value?.trim();
    if (ownerMapUrl) payload.mapUrl = ownerMapUrl;

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
        });

        showToast('تم حفظ وتحديث بيانات الإعلان بنجاح!', 'success');

        if (res.data) {
            const updated = res.data.advertisement || res.data;
            const idx = state.ownerAds.findIndex(a => (a.id || a._id) === adId);
            if (idx !== -1) {
                state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
            }
        }

        loadOwnerOverviewTab();
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function saveOwnerMapLocation() {
    const ad = getActiveOwnerAd();
    if (!ad) {
        showToast('لا يوجد إعلان محدد للحفظ', 'error');
        return;
    }
    const adId = ad.id || ad._id;
    const locationAr = document.getElementById('owner-form-location-ar')?.value.trim() || '';
    const location = englishContent(document.getElementById('owner-form-location')?.value);
    if (location == null) return;
    const addressAr = document.getElementById('owner-form-address-ar')?.value.trim() || '';
    const address = englishContent(document.getElementById('owner-form-address')?.value);
    if (address == null) return;
    const lat = document.getElementById('owner-form-latitude')?.value;
    const lng = document.getElementById('owner-form-longitude')?.value;
    const payload = { location, locationAr, address, addressAr };
    if (lat !== '' && lng !== '' && !isNaN(Number(lat)) && !isNaN(Number(lng))) {
        payload.latitude = Number(lat);
        payload.longitude = Number(lng);
    }
    const ownerMapUrl = document.getElementById('owner-form-map-url')?.value?.trim();
    if (ownerMapUrl) payload.mapUrl = ownerMapUrl;

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
        });
        showToast('تم حفظ موقع الإعلان بنجاح', 'success');
        if (res.data) {
            const updated = res.data.advertisement || res.data;
            const idx = state.ownerAds.findIndex(a => (a.id || a._id) === adId);
            if (idx !== -1) {
                state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
            }
        }
        refreshOwnerMapStatus();
        syncListingWorkspace();
    } catch (err) {}
}

// ── OWNER TAB 3: GALLERY MANAGER ──

async function loadOwnerGalleryTab() {
    const ad = getActiveOwnerAd();
    if (!ad) return;

    renderOwnerGalleryImages(ad);
}

function ownerPhotoCard(img, label, actions) {
    const fullSrc = adImageSrc(img);
    return `
        <article class="listing-photo${label === 'الأساسية' ? ' is-main' : ''}">
            <div class="listing-photo-media">
                <img src="${fullSrc}" alt="Listing Photo" onerror="this.src='images/kuba-logo.jpeg'">
                <span class="listing-photo-label">${label}</span>
            </div>
            <div class="listing-photo-actions">${actions}</div>
        </article>
    `;
}

function renderOwnerGalleryImages(ad) {
    const container = document.getElementById('owner-gallery-images-grid');
    const countEl = document.getElementById('owner-gallery-count');
    if (!container) return;

    const gallery = listingGalleryImages(ad);
    if (countEl) countEl.textContent = gallery.length;

    const cards = [];
    if (ad.image) {
        cards.push(ownerPhotoCard(
            ad.image,
            'الأساسية',
            `<button type="button" onclick="deleteOwnerImage('${ad.image}')" class="btn-danger" title="حذف الصورة"><i class="fas fa-trash-alt"></i> حذف</button>`
        ));
    }

    gallery.forEach((img, idx) => {
        cards.push(ownerPhotoCard(
            img,
            `جاليري ${idx + 1}`,
            `<button type="button" onclick="setOwnerMainImage('${img}')" class="btn-secondary"><i class="fas fa-star"></i><span>غلاف</span></button>
             <button type="button" onclick="deleteOwnerImage('${img}')" class="btn-danger" title="حذف الصورة"><i class="fas fa-trash-alt"></i></button>`
        ));
    });

    if (!cards.length) {
        container.innerHTML = `<div class="listing-empty">لا توجد صور لهذا الإعلان بعد. ارفع صور الجاليري من الأعلى.</div>`;
        return;
    }

    container.innerHTML = cards.join('');
}

async function handleOwnerImagesUpload(e) {
    if (e) e.preventDefault();
    const ad = getActiveOwnerAd();
    if (!ad) return;
    const adId = ad.id || ad._id;

    const fileInput = document.getElementById('owner-gallery-files-input');
    const urlInput = document.getElementById('owner-gallery-url-input');
    const uploadBtn = document.getElementById('owner-gallery-upload-btn');

    const files = fileInput?.files;
    const url = urlInput?.value.trim();
    const gallery = listingGalleryImages(ad);
    const incoming = (files && files.length > 0) ? files.length : (url ? 1 : 0);

    if (incoming === 0) {
        showToast('يرجى اختيار صور لرفعها أو إدخال رابط مباشر', 'warning');
        return;
    }

    if (gallery.length >= LISTING_GALLERY_MAX || gallery.length + incoming > LISTING_GALLERY_MAX) {
        const room = Math.max(0, LISTING_GALLERY_MAX - gallery.length);
        showToast(room === 0
            ? 'هذا الإعلان وصل للحد الأقصى: 20 صورة جاليري'
            : `يمكنك إضافة ${room} صورة جاليري فقط`, 'warning');
        return;
    }

    const originalBtnHtml = uploadBtn?.innerHTML;
    if (uploadBtn) {
        uploadBtn.disabled = true;
        uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>جاري الرفع...';
    }

    try {
        let res;
        if (files && files.length > 0) {
            const formData = new FormData();
            for (let i = 0; i < files.length; i++) {
                formData.append('images', files[i]);
            }
            res = await apiFetch(`/api/v1/admin/advertisements/${adId}/images`, {
                method: 'POST',
                body: formData,
            });
        } else if (url) {
            res = await apiFetch(`/api/v1/admin/advertisements/${adId}/images`, {
                method: 'POST',
                body: JSON.stringify({ imageUrl: url }),
            });
        }

        showToast(res.message || 'تم رفع الصور بنجاح', 'success');

        if (fileInput) fileInput.value = '';
        if (urlInput) urlInput.value = '';

        if (res.data?.advertisement) {
            const updated = res.data.advertisement;
            const idx = state.ownerAds.findIndex(a => (a.id || a._id) === adId);
            if (idx !== -1) {
                state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
            }
            renderOwnerGalleryImages(updated);
        }
    } catch (err) {
        // apiFetch shows error toast
    } finally {
        if (uploadBtn) {
            uploadBtn.disabled = false;
            uploadBtn.innerHTML = originalBtnHtml;
        }
    }
}

async function deleteOwnerImage(imagePath) {
    if (!confirm('هل أنت متأكد من حذف هذه الصورة من المعرض؟')) return;

    const ad = getActiveOwnerAd();
    if (!ad) return;
    const adId = ad.id || ad._id;

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}/images`, {
            method: 'DELETE',
            body: JSON.stringify({ image: imagePath }),
        });

        showToast(res.message || 'تم حذف الصورة بنجاح', 'success');

        if (res.data?.advertisement) {
            const updated = res.data.advertisement;
            const idx = state.ownerAds.findIndex(a => (a.id || a._id) === adId);
            if (idx !== -1) {
                state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
            }
            renderOwnerGalleryImages(updated);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function setOwnerMainImage(imagePath) {
    const ad = getActiveOwnerAd();
    if (!ad) return;
    const adId = ad.id || ad._id;

    try {
        const res = await apiFetch(`/api/v1/admin/advertisements/${adId}/set-main-image`, {
            method: 'PATCH',
            body: JSON.stringify({ image: imagePath }),
        });

        showToast(res.message || 'تم تعيين الصورة كغلاف رئيسي للإعلان', 'success');

        if (res.data?.advertisement) {
            const updated = res.data.advertisement;
            const idx = state.ownerAds.findIndex(a => (a.id || a._id) === adId);
            if (idx !== -1) {
                state.ownerAds[idx] = { ...state.ownerAds[idx], ...updated };
            }
            renderOwnerGalleryImages(updated);
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

// ── OWNER TAB 4: BOOKINGS ──

function ownerBookingsContainerId() {
    return state.currentTab === 'owner-my-bookings' ? 'owner-my-bookings-cards-container' : 'owner-bookings-cards-container';
}

async function loadOwnerBookingsTab() {
    const container = document.getElementById('owner-bookings-cards-container');
    if (container) {
        container.innerHTML = '<div class="card p-8 text-center text-xs text-slate-400">جاري تحميل طلبات الحجز...</div>';
    }

    const ad = getActiveOwnerAd();
    const adId = ad ? (ad.id || ad._id) : '';

    try {
        const endpoint = adId ? `/api/v1/admin/bookings?advertisement=${adId}` : '/api/v1/admin/bookings';
        const res = await apiFetch(endpoint);
        state.ownerBookings = res.data?.bookings || res.data || [];

        const pendingCount = state.ownerBookings.filter(b => b.status === 'pending').length;
        const badge = document.getElementById('owner-pending-badge-count');
        if (badge) {
            badge.textContent = pendingCount;
            badge.classList.toggle('hidden', pendingCount === 0);
        }

        renderOwnerBookings();
    } catch (err) {
        if (container) {
            container.innerHTML = `<div class="card p-8 text-center text-xs text-red-500">فشل في تحميل الحجوزات: ${err.message}</div>`;
        }
    }
}

async function loadOwnerMyBookingsTab() {
    const container = document.getElementById('owner-my-bookings-cards-container');
    if (container) {
        container.innerHTML = '<div class="card p-8 text-center text-xs text-slate-400">جاري تحميل طلبات الحجز...</div>';
    }

    try {
        await loadOwnerPortalData();
        populateOwnerMyBookingAdFilter();
        renderOwnerMyBookingsKpis();
        renderOwnerBookings();
    } catch (err) {
        if (container) {
            container.innerHTML = `<div class="card p-8 text-center text-xs text-red-500">فشل في تحميل الحجوزات: ${err.message}</div>`;
        }
    }
}

function populateOwnerMyBookingAdFilter() {
    const select = document.getElementById('owner-my-booking-ad-filter');
    if (!select) return;
    const current = select.value;
    select.innerHTML = `<option value="">كل الإعلانات</option>${(state.ownerAds || []).map((ad) => {
        const id = ad.id || ad._id;
        return `<option value="${id}">${escapeHtmlText(ad.title || 'إعلان بدون عنوان')}</option>`;
    }).join('')}`;
    if ([...select.options].some((opt) => opt.value === current)) select.value = current;
}

function renderOwnerMyBookingsKpis() {
    const stats = ownerBookingStats(state.ownerBookings || []);
    const totalEl = document.getElementById('owner-my-kpi-total');
    const pendingEl = document.getElementById('owner-my-kpi-pending');
    const confirmedEl = document.getElementById('owner-my-kpi-confirmed');
    const revenueEl = document.getElementById('owner-my-kpi-revenue');
    const badge = document.getElementById('owner-my-pending-badge-count');
    if (totalEl) totalEl.textContent = stats.total;
    if (pendingEl) pendingEl.textContent = stats.pending;
    if (confirmedEl) confirmedEl.textContent = stats.confirmed;
    if (revenueEl) revenueEl.textContent = dashboardMoney(stats.revenue);
    if (badge) {
        badge.textContent = stats.pending;
        badge.classList.toggle('hidden', stats.pending === 0);
    }
}

function filterOwnerBookings(status) {
    state.ownerCurrentBookingFilter = status || 'all';
    const selector = state.currentTab === 'owner-my-bookings' ? '.owner-my-booking-tab-btn' : '.owner-booking-tab-btn';

    document.querySelectorAll(selector).forEach(btn => {
        const isMatch = btn.getAttribute('onclick')?.includes(`'${status}'`);
        const base = selector.slice(1);
        if (isMatch) {
            btn.className = `${base} active px-3 py-1.5 rounded-lg text-xs font-bold transition bg-[#2D4F2E] text-white cursor-pointer`;
        } else {
            btn.className = `${base} px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer`;
        }
    });

    renderOwnerBookings();
}

function filterOwnerBookingsText() {
    renderOwnerBookings();
}

function bookingAdvertisementId(booking) {
    const ad = booking?.advertisement;
    if (ad && typeof ad === 'object') return String(ad.id || ad._id || '');
    if (ad) return String(ad);
    const itemAd = booking?.items?.[0]?.advertisement;
    if (itemAd && typeof itemAd === 'object') return String(itemAd.id || itemAd._id || '');
    return itemAd ? String(itemAd) : '';
}

function renderOwnerBookings() {
    const container = document.getElementById(ownerBookingsContainerId());
    if (!container) return;

    const list = state.ownerBookings || [];
    const filter = state.ownerCurrentBookingFilter || 'all';
    const isAllBookings = state.currentTab === 'owner-my-bookings';
    const search = document.getElementById(isAllBookings ? 'owner-my-booking-search-input' : 'owner-booking-search-input')?.value.trim().toLowerCase() || '';
    const adFilter = isAllBookings ? (document.getElementById('owner-my-booking-ad-filter')?.value || '') : '';

    let filtered = list;
    if (filter !== 'all') {
        filtered = filtered.filter(b => b.status === filter);
    }
    if (adFilter) {
        filtered = filtered.filter((b) => bookingAdvertisementId(b) === String(adFilter));
    }
    if (search) {
        filtered = filtered.filter(b => {
            const userName = b.user?.name?.toLowerCase() || '';
            const userPhone = b.user?.phone?.toLowerCase() || '';
            const guestName = b.guestDetails?.fullName?.toLowerCase() || '';
            const reference = (b.reference || '').toLowerCase();
            const bId = (b.id || b._id || '').toLowerCase();
            const listingTitle = bookingAdvertisementTitle(b).toLowerCase();
            const planTitle = bookingPlanItems(b).map((item) => planItemTitle(item).toLowerCase()).join(' ');
            return userName.includes(search) || userPhone.includes(search) || guestName.includes(search) || reference.includes(search) || bId.includes(search) || planTitle.includes(search) || listingTitle.includes(search);
        });
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="card p-10 text-center text-xs text-slate-400 bg-white">
                <i class="fas fa-calendar-xmark text-4xl mb-3 text-slate-300"></i>
                <div class="font-bold text-slate-600">لا توجد حجوزات في هذا التصنيف</div>
                <div class="text-[11px] text-slate-400 mt-1">ستظهر طلبات الحجز هنا فور قيام العملاء بحجز إعلانك</div>
            </div>
        `;
        return;
    }

    const statusBadge = {
        pending: '<span class="badge bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold py-1 px-2.5">قيد الانتظار</span>',
        confirmed: '<span class="badge bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold py-1 px-2.5">مؤكد ومقبول</span>',
        completed: '<span class="badge bg-blue-100 text-blue-800 border border-blue-300 text-xs font-bold py-1 px-2.5">مكتمل</span>',
        cancelled: '<span class="badge bg-red-100 text-red-800 border border-red-300 text-xs font-bold py-1 px-2.5">ملغي</span>',
    };

    container.innerHTML = filtered.map(b => {
        const bId = b.id || b._id;
        const shortId = bId ? bId.substring(bId.length - 6) : '--';
        const reference = b.reference || ('#' + shortId);
        const customer = b.user || {};
        const guest = b.guestDetails || {};
        const quote = b.confirmation?.price || b.priceBreakdown || null;
        const guestName = guest.fullName || customer.name || 'عميل';
        const phoneNum = bookingContactPhone(guest, customer);
        const startStr = b.startDate ? new Date(b.startDate).toLocaleDateString('ar-EG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '--';
        const endStr = b.endDate ? new Date(b.endDate).toLocaleDateString('ar-EG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '--';
        const waLink = phoneNum ? `https://wa.me/${phoneNum.replace(/[^0-9]/g, '')}` : null;
        const linesHtml = bookingLinesHtml(quote);

        return `
            <div class="card p-5 bg-white space-y-4 border border-slate-200 transition hover:border-[#2D4F2E]/40">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div class="flex items-center gap-3">
                        <span class="font-mono font-bold text-xs bg-slate-100 px-2 py-1 rounded text-slate-700">${escapeHtmlText(reference)}</span>
                        <div>
                            <span class="text-xs text-slate-400">تاريخ الطلب:</span>
                            <span class="text-xs font-semibold text-slate-700">${b.createdAt ? new Date(b.createdAt).toLocaleDateString('ar-EG') : '--'}</span>
                            ${isAllBookings && bookingAdvertisementTitle(b) ? `<div class="text-[11px] font-bold text-[#2D4F2E] mt-0.5">${escapeHtmlText(bookingAdvertisementTitle(b))}</div>` : ''}
                        </div>
                    </div>
                    <div>${statusBadge[b.status] || b.status}</div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div class="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <div class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                            <i class="fas fa-user text-[#2D4F2E]"></i>
                            <span>بيانات العميل</span>
                        </div>
                        <div class="font-bold text-slate-900 text-sm">${escapeHtmlText(guestName)}</div>
                        <div class="text-slate-600 font-mono">${escapeHtmlText(phoneNum || 'بدون هاتف')}</div>
                        <div class="text-[11px] text-slate-400">${escapeHtmlText(guest.email || customer.email || '')}</div>
                        ${phoneNum ? `
                            <div class="flex items-center gap-2 pt-1.5">
                                <a href="tel:${phoneNum}" class="text-[11px] bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold px-2 py-1 rounded-md transition flex items-center gap-1">
                                    <i class="fas fa-phone text-emerald-600"></i>اتصال
                                </a>
                                <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2 py-1 rounded-md transition flex items-center gap-1">
                                    <i class="fab fa-whatsapp"></i>واتساب
                                </a>
                            </div>
                        ` : ''}
                    </div>

                    <div class="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <div class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                            <i class="fas fa-calendar-range text-[#2D4F2E]"></i>
                            <span>فترة الإقامة</span>
                        </div>
                        <div>من: <span class="font-bold text-slate-900">${startStr}</span></div>
                        <div>إلى: <span class="font-bold text-slate-900">${endStr}</span></div>
                        <div class="text-[11px] text-slate-500">المدة: <span class="font-bold text-[#2D4F2E]">${b.duration || 1}</span> ${b.pricingUnit === 'per_hour' ? 'ساعات' : 'أيام / ليال'}</div>
                        ${b.room && !isPlanBooking(b) ? `
                            <div class="mt-1 inline-flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-200 px-1.5 py-0.5 rounded text-[10px] font-bold">
                                <i class="fas fa-door-closed text-[9px]"></i>
                                <span>غرفة: ${escapeHtmlText(b.room.title || b.room.roomNumber || 'غرفة فندقية')}</span>
                            </div>
                        ` : ''}
                        ${isPlanBooking(b) ? `<div class="pt-2 space-y-1.5">${bookingPlanItems(b).map((item) => `<div class="text-[11px] text-slate-700"><b>${escapeHtmlText(planItemTitle(item))}</b><div class="text-slate-500">${escapeHtmlText(planItemWhen(item))}</div></div>`).join('')}</div>` : ''}
                    </div>

                    <div class="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <div class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                            <i class="fas fa-receipt text-[#2D4F2E]"></i>
                            <span>التكلفة والحساب</span>
                        </div>
                        <div class="text-xl font-black text-[#2D4F2E]">${dashboardMoney(b.totalPrice || 0)}</div>
                        <div class="text-[11px] text-slate-500">حالة الدفع: <span class="font-bold ${b.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}">${b.paymentStatus === 'paid' ? 'مدفوع' : (b.paymentStatus === 'refunded' ? 'مسترجع' : 'غير مدفوع')}</span></div>
                        <div class="text-[11px] text-slate-500">الطريقة: <span class="font-bold text-slate-700">${escapeHtmlText(paymentMethodLabel(b))}</span></div>
                        ${linesHtml ? `<div class="pt-2 space-y-1">${linesHtml}</div>` : ''}
                        ${b.notes ? `<div class="text-[11px] text-slate-500 italic mt-1">ملاحظات: "${escapeHtmlText(b.notes)}"</div>` : ''}
                    </div>
                </div>

                <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    ${b.paymentStatus !== 'paid' ? `
                        <button type="button" onclick="changeBookingPayment('${bId}', 'paid')" class="btn-secondary text-xs py-1.5 px-3 cursor-pointer">
                            <i class="fas fa-money-bill-wave me-1"></i>
                            <span>تسجيل الدفع</span>
                        </button>
                    ` : ''}

                    ${b.status === 'pending' ? `
                        <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'confirmed')" class="gold-btn text-xs py-1.5 px-4 shadow-sm cursor-pointer">
                            <i class="fas fa-check-circle me-1"></i>
                            <span>تأكيد الحجز</span>
                        </button>
                        <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'cancelled')" class="btn-secondary text-xs py-1.5 px-3 text-red-600 hover:bg-red-50 hover:border-red-300 cursor-pointer">
                            <i class="fas fa-times me-1"></i>
                            <span>رفض / إلغاء</span>
                        </button>
                    ` : ''}

                    ${b.status === 'confirmed' ? `
                        <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'completed')" class="btn-secondary text-xs py-1.5 px-3.5 bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 cursor-pointer">
                            <i class="fas fa-flag-checkered me-1"></i>
                            <span>اكتمال الحجز</span>
                        </button>
                        <button type="button" onclick="updateOwnerBookingStatus('${bId}', 'cancelled')" class="btn-secondary text-xs py-1.5 px-3 text-red-600 hover:bg-red-50 cursor-pointer">
                            <i class="fas fa-ban me-1"></i>
                            <span>إلغاء</span>
                        </button>
                    ` : ''}

                    ${b.status === 'completed' || b.status === 'cancelled' ? `
                        <span class="text-xs text-slate-400 font-semibold">لا توجد إجراءات إضافية على هذا الحجز</span>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

async function updateOwnerBookingStatus(bookingId, newStatus) {
    if (!bookingId || !newStatus) return;

    if (newStatus === 'cancelled') {
        if (!confirm('هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟')) return;
    }

    try {
        await apiFetch(`/api/v1/admin/bookings/${bookingId}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: newStatus }),
        });

        const statusLabels = {
            confirmed: 'تم تأكيد الحجز بنجاح!',
            completed: 'تم تعيين الحجز كمكتمل بنجاح!',
            cancelled: 'تم إلغاء الحجز',
        };

        showToast(statusLabels[newStatus] || 'تم تحديث حالة الحجز', 'success');

        const item = state.ownerBookings.find(b => (b.id || b._id) === bookingId);
        if (item) item.status = newStatus;

        if (state.currentTab === 'owner-home') renderOwnerHome();
        else if (state.currentTab === 'owner-my-bookings') {
            renderOwnerMyBookingsKpis();
            renderOwnerBookings();
        } else {
            renderOwnerOverviewKPIs();
            renderOwnerBookings();
        }
    } catch (err) {
        // apiFetch shows error toast
    }
}

// ── OWNER TAB 5: PROFILE & SECURITY ──

async function loadOwnerProfileTab() {
    try {
        const res = await apiFetch('/api/v1/admin/auth/me', { silent: true });
        if (res?.data?.user) {
            state.user = { ...state.user, ...res.data.user };
            localStorage.setItem('kuba_admin_user', JSON.stringify(state.user));
            updateAdminProfileUI();
        }
    } catch (_) {}

    const user = state.user || {};
    const nameInput = document.getElementById('owner-profile-name');
    const emailInput = document.getElementById('owner-profile-email');
    const contactEmailInput = document.getElementById('owner-profile-contact-email');
    const phoneInput = document.getElementById('owner-profile-phone');

    if (nameInput) nameInput.value = user.name || '';
    if (emailInput) emailInput.value = user.email || '';
    if (contactEmailInput) contactEmailInput.value = user.contactEmail || '';
    if (phoneInput) phoneInput.value = user.phone || '';
}

async function handleOwnerProfileUpdate(e) {
    if (e) e.preventDefault();
    if (!state.user) return;

    const name = document.getElementById('owner-profile-name')?.value.trim();
    const phone = document.getElementById('owner-profile-phone')?.value.trim();
    const contactEmail = document.getElementById('owner-profile-contact-email')?.value.trim() || '';

    if (!name) {
        showToast('الاسم مطلوب', 'error');
        return;
    }

    try {
        const res = await apiFetch('/api/v1/admin/auth/me', {
            method: 'PATCH',
            body: JSON.stringify({ name, phone, contactEmail }),
        });

        showToast('تم تحديث البيانات الشخصية بنجاح', 'success');

        state.user = { ...state.user, ...(res.data?.user || {}), name, phone, contactEmail };
        localStorage.setItem('kuba_admin_user', JSON.stringify(state.user));
        updateAdminProfileUI();
    } catch (err) {
        // apiFetch shows error toast
    }
}

async function handleOwnerPasswordUpdate(e) {
    if (e) e.preventDefault();
    if (!state.user) return;

    const newPassword = document.getElementById('owner-new-password')?.value;
    const confirmPassword = document.getElementById('owner-confirm-password')?.value;

    if (!newPassword || newPassword.length < 8) {
        showToast('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
        return;
    }

    if (newPassword !== confirmPassword) {
        showToast('كلمتا المرور غير متطابقتين', 'error');
        return;
    }

    try {
        await apiFetch('/api/v1/admin/auth/change-password', {
            method: 'PATCH',
            body: JSON.stringify({ newPassword, confirmPassword }),
        });

        showToast('تم تغيير كلمة المرور بنجاح!', 'success');
        document.getElementById('owner-password-form')?.reset();
    } catch (err) {
        // apiFetch shows error toast
    }
}


// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────

const notificationState = {
    target: 'user',
    selected: [],
    recipients: [],
    recipientsLoaded: false,
    cities: [],
    regions: [],
    query: '',
    history: [],
    objectUrl: '',
};

function placeName(item) {
    return fieldText(item);
}

function notifyCopy(ar, en) {
    return state.lang === 'ar' ? ar : en;
}

function notificationInitials(user) {
    const name = String(user?.name || user?.email || '?').trim();
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
}

function filteredNotificationRecipients() {
    const query = notificationState.query.trim().toLowerCase();
    if (!query) return notificationState.recipients;
    return notificationState.recipients.filter((user) => {
        const haystack = [
            user.name,
            user.email,
            user.phone,
            placeName(user.city),
            placeName(user.region),
        ].join(' ').toLowerCase();
        return haystack.includes(query);
    });
}

function setNotificationTarget(target, preview = true) {
    notificationState.target = target;
    document.querySelectorAll('.notification-target').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.target === target);
    });
    document.getElementById('notification-user-box')?.classList.toggle('hidden', target !== 'user' && target !== 'users');
    document.getElementById('notification-city-box')?.classList.toggle('hidden', target !== 'city');
    document.getElementById('notification-region-box')?.classList.toggle('hidden', target !== 'region');
    document.getElementById('notification-select-visible')?.classList.toggle('hidden', target !== 'users');
    if (target === 'user' && notificationState.selected.length > 1) {
        notificationState.selected = notificationState.selected.slice(0, 1);
    }
    renderNotificationRecipients();
    if (preview) previewNotificationAudience();
}

function renderNotificationSelected() {
    const box = document.getElementById('notification-selected');
    if (!box) return;
    if (!notificationState.selected.length) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
    }
    box.classList.remove('hidden');
    box.innerHTML = notificationState.selected.map((user) => `
        <span class="notify-chip">
            <button type="button" data-unpick-user="${escapeHtmlText(user.id)}" title="${notifyCopy('إزالة', 'Remove')}">
                <i class="fas fa-times"></i>
            </button>
            ${escapeHtmlText(user.name || user.email)}
        </span>
    `).join('');
    box.querySelectorAll('[data-unpick-user]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const hit = notificationState.selected.find((user) => user.id === btn.dataset.unpickUser);
            if (hit) toggleNotificationUser(hit);
        });
    });
}

function updateNotificationSelectVisibleButton() {
    const button = document.getElementById('notification-select-visible');
    if (!button) return;
    const visible = filteredNotificationRecipients();
    const allSelected = visible.length > 0 && visible.every((user) => notificationState.selected.some((item) => item.id === user.id));
    const label = button.querySelector('span');
    if (label) label.textContent = allSelected ? t('notificationClearVisible') : t('notificationSelectVisible');
}

function renderNotificationRecipients() {
    const box = document.getElementById('notification-user-results');
    if (!box) return;
    renderNotificationSelected();
    updateNotificationSelectVisibleButton();
    if (!notificationState.recipientsLoaded) {
        box.innerHTML = `<div class="notify-empty">${notifyCopy('جاري تحميل المستخدمين...', 'Loading people...')}</div>`;
        return;
    }
    if (!notificationState.recipients.length) {
        box.innerHTML = `<div class="notify-empty">${notifyCopy('لا يوجد مستخدمون في قاعدة البيانات.', 'No users in the database.')}</div>`;
        return;
    }
    const visible = filteredNotificationRecipients();
    if (!visible.length) {
        box.innerHTML = `<div class="notify-empty">${notifyCopy('مفيش مستخدم مطابق للبحث.', 'No users match this search.')}</div>`;
        return;
    }
    const multiple = notificationState.target === 'users';
    const countLine = notifyCopy(
        `${visible.length} من ${notificationState.recipients.length} مستخدم`,
        `${visible.length} of ${notificationState.recipients.length} users`
    );
    box.innerHTML = `<p class="notify-user-count">${countLine}</p>` + visible.map((user) => {
        const selected = notificationState.selected.some((item) => item.id === user.id);
        const place = [placeName(user.city), placeName(user.region)].filter(Boolean).join(' · ');
        const contact = user.email || user.phone || '';
        const flags = [];
        if (user.active === false) flags.push(`<span class="notify-flag">${notifyCopy('غير نشط', 'Inactive')}</span>`);
        if (!user.hasDevice) flags.push(`<span class="notify-flag muted">${notifyCopy('بدون جهاز', 'No device')}</span>`);
        return `<button type="button" class="notify-user${selected ? ' is-selected' : ''}" data-pick-user="${escapeHtmlText(user.id)}">
            <span class="notify-avatar">${escapeHtmlText(notificationInitials(user))}</span>
            <span class="notify-user-copy">
                <strong>${escapeHtmlText(user.name || user.email)}</strong>
                <span>${escapeHtmlText(contact)}</span>
                ${place ? `<span class="notify-user-meta">${escapeHtmlText(place)}</span>` : ''}
                ${flags.length ? `<span class="notify-user-flags">${flags.join('')}</span>` : ''}
            </span>
            <i class="notify-check ${multiple ? (selected ? 'fas fa-square-check' : 'far fa-square') : (selected ? 'fas fa-circle-dot' : 'far fa-circle')}"></i>
        </button>`;
    }).join('');
    box.querySelectorAll('[data-pick-user]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const hit = notificationState.recipients.find((user) => user.id === btn.dataset.pickUser);
            if (hit) toggleNotificationUser(hit);
        });
    });
}

function toggleNotificationUser(user) {
    const exists = notificationState.selected.some((item) => item.id === user.id);
    if (notificationState.target === 'user') {
        notificationState.selected = exists ? [] : [user];
    } else if (exists) {
        notificationState.selected = notificationState.selected.filter((item) => item.id !== user.id);
    } else if (notificationState.selected.length >= 300) {
        showToast(notifyCopy('الحد الأقصى 300 مستخدم في المجموعة.', 'A group can include up to 300 users.'), 'warning');
        return;
    } else {
        notificationState.selected.push(user);
    }
    renderNotificationRecipients();
    previewNotificationAudience();
}

function toggleNotificationVisibleUsers() {
    if (notificationState.target !== 'users') return;
    const visible = filteredNotificationRecipients();
    const allSelected = visible.length > 0 && visible.every((user) => notificationState.selected.some((item) => item.id === user.id));
    if (allSelected) {
        const ids = new Set(visible.map((user) => user.id));
        notificationState.selected = notificationState.selected.filter((user) => !ids.has(user.id));
    } else {
        visible.forEach((user) => {
            if (notificationState.selected.length >= 300) return;
            if (!notificationState.selected.some((item) => item.id === user.id)) {
                notificationState.selected.push(user);
            }
        });
    }
    renderNotificationRecipients();
    previewNotificationAudience();
}

function fillNotificationPlaces() {
    const citySelect = document.getElementById('notification-city');
    const regionSelect = document.getElementById('notification-region');
    if (citySelect) {
        citySelect.innerHTML = notificationState.cities.map((city) =>
            `<option value="${city.id || city._id}">${escapeHtmlText(placeName(city))}</option>`
        ).join('');
    }
    if (regionSelect) {
        regionSelect.innerHTML = notificationState.regions.map((region) => {
            const city = placeName(region.city);
            const label = city ? `${placeName(region)} — ${city}` : placeName(region);
            return `<option value="${region.id || region._id}">${escapeHtmlText(label)}</option>`;
        }).join('');
    }
}

function setNotificationReach(kind, html) {
    const preview = document.getElementById('notification-audience-preview');
    if (!preview) return;
    preview.className = `notify-reach${kind ? ` ${kind}` : ''}`;
    preview.innerHTML = html;
}

async function previewNotificationAudience() {
    const preview = document.getElementById('notification-audience-preview');
    if (!preview) return;
    const params = new URLSearchParams({ target: notificationState.target });
    if (notificationState.target === 'user' || notificationState.target === 'users') {
        if (!notificationState.selected.length) {
            setNotificationReach('is-waiting', notifyCopy('اختَر المستلمين الأول.', 'Choose the recipients first.'));
            return;
        }
        params.set('userIds', notificationState.selected.map((user) => user.id).join(','));
    } else if (notificationState.target === 'city') {
        const cityId = document.getElementById('notification-city')?.value;
        if (!cityId) {
            setNotificationReach('is-waiting', notifyCopy('اختَر المدينة الأول.', 'Choose a city first.'));
            return;
        }
        params.set('cityId', cityId);
    } else {
        const regionId = document.getElementById('notification-region')?.value;
        if (!regionId) {
            setNotificationReach('is-waiting', notifyCopy('اختَر المنطقة الأول.', 'Choose a region first.'));
            return;
        }
        params.set('regionId', regionId);
    }

    try {
        const res = await apiFetch(`/api/v1/admin/notifications/audience?${params.toString()}`, { silent: true });
        const audience = res.data?.audience || {};
        const devices = audience.devices || 0;
        const matched = audience.matchedUsers || 0;
        const skipped = audience.skippedNoToken || 0;
        setNotificationReach('', `
            <div>${notifyCopy(`هيوصل لـ ${devices} جهاز`, `Will reach ${devices} devices`)}</div>
            <div class="notify-reach-stats">
                <span>${notifyCopy(`${matched} مستخدم مطابق`, `${matched} matching users`)}</span>
                <span>${notifyCopy(`${skipped} بدون تطبيق`, `${skipped} without the app`)}</span>
            </div>
        `);
    } catch (err) {
        setNotificationReach('is-error', escapeHtmlText(err.message || notifyCopy('تعذر حساب الجمهور.', 'Could not calculate the audience.')));
    }
}

function currentNotificationImageSrc() {
    if (notificationState.objectUrl) return notificationState.objectUrl;
    const url = document.getElementById('notification-image-url')?.value.trim() || '';
    return /^https?:\/\//i.test(url) ? url : '';
}

function updateNotificationComposer() {
    const title = document.getElementById('notification-title')?.value || '';
    const body = document.getElementById('notification-body')?.value || '';
    const titleCount = document.getElementById('notification-title-count');
    const bodyCount = document.getElementById('notification-body-count');
    if (titleCount) titleCount.textContent = `${title.length}/120`;
    if (bodyCount) bodyCount.textContent = `${body.length}/1000`;

    const previewTitle = document.getElementById('notification-preview-title');
    const previewBody = document.getElementById('notification-preview-body');
    const previewImage = document.getElementById('notification-preview-image');
    if (previewTitle) previewTitle.textContent = title.trim() || t('notificationPreviewEmptyTitle');
    if (previewBody) previewBody.textContent = body.trim() || t('notificationPreviewEmptyBody');
    const imageSrc = currentNotificationImageSrc();
    if (previewImage) {
        previewImage.classList.toggle('hidden', !imageSrc);
        if (imageSrc) previewImage.src = imageSrc;
        else previewImage.removeAttribute('src');
    }

    const file = document.getElementById('notification-image')?.files?.[0];
    const imagePreview = document.getElementById('notification-image-preview');
    const thumb = document.getElementById('notification-image-thumb');
    const imageName = document.getElementById('notification-image-name');
    const dropzone = document.getElementById('notification-dropzone');
    if (imagePreview && thumb && imageName) {
        const show = Boolean(file || imageSrc);
        imagePreview.classList.toggle('hidden', !show);
        dropzone?.classList.toggle('hidden', Boolean(file));
        if (show) {
            thumb.src = imageSrc;
            imageName.textContent = file?.name || notifyCopy('صورة من الرابط', 'Image from URL');
        }
    }
}

function clearNotificationImage() {
    const fileInput = document.getElementById('notification-image');
    const urlInput = document.getElementById('notification-image-url');
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
    if (notificationState.objectUrl) {
        URL.revokeObjectURL(notificationState.objectUrl);
        notificationState.objectUrl = '';
    }
    document.getElementById('notification-dropzone')?.classList.remove('hidden');
    updateNotificationComposer();
}

function setNotificationImageFile(file) {
    const fileInput = document.getElementById('notification-image');
    if (!fileInput || !file) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    fileInput.files = transfer.files;
    if (notificationState.objectUrl) URL.revokeObjectURL(notificationState.objectUrl);
    notificationState.objectUrl = URL.createObjectURL(file);
    updateNotificationComposer();
}

function resetNotificationComposer() {
    document.getElementById('notification-form')?.reset();
    const search = document.getElementById('notification-user-search');
    if (search) search.value = notificationState.query;
    clearNotificationImage();
    notificationState.selected = [];
    renderNotificationRecipients();
    updateNotificationComposer();
    previewNotificationAudience();
}

function renderNotificationHistory(items) {
    const box = document.getElementById('notification-history');
    if (!box) return;
    notificationState.history = items;
    if (!items.length) {
        box.innerHTML = `<div class="notify-empty">${notifyCopy('لسه مفيش إشعارات متبعتة.', 'No notifications sent yet.')}</div>`;
        return;
    }
    const targetLabel = {
        user: notifyCopy('شخص', 'One person'),
        users: notifyCopy('مجموعة', 'Group'),
        city: notifyCopy('مدينة', 'City'),
        region: notifyCopy('منطقة', 'Region'),
    };
    box.innerHTML = items.map((item) => {
        const place = item.targetType === 'city' ? placeName(item.city) : item.targetType === 'region' ? placeName(item.region) : '';
        const when = item.createdAt ? new Date(item.createdAt).toLocaleString(state.lang === 'ar' ? 'ar-EG' : 'en-GB') : '';
        const stats = item.stats || {};
        const sent = stats.sent || 0;
        const devices = stats.devices || 0;
        const deliveryClass = sent && sent === devices ? 'is-ok' : 'is-warn';
        return `<article class="notify-history-item">
            ${item.image
                ? `<img src="${escapeHtmlText(item.image)}" alt="">`
                : `<span class="notify-history-icon"><i class="fas fa-bell"></i></span>`}
            <div class="notify-history-copy">
                <div class="notify-history-top">
                    <h4>${escapeHtmlText(item.title)}</h4>
                    <span class="badge badge-brand text-[10px]">${escapeHtmlText(targetLabel[item.targetType] || item.targetType)}${place ? ` · ${escapeHtmlText(place)}` : ''}</span>
                </div>
                <p>${escapeHtmlText(item.body)}</p>
                <div class="notify-history-meta">
                    <span>${escapeHtmlText(when)}</span>
                    <span class="${deliveryClass}">${notifyCopy(`وصل لـ ${sent} من ${devices} جهاز`, `Delivered to ${sent} of ${devices} devices`)}</span>
                </div>
            </div>
            <button type="button" class="icon-btn danger" onclick="deleteSentNotification('${item.id}')" title="${notifyCopy('حذف', 'Delete')}">
                <i class="fas fa-trash-alt"></i>
            </button>
        </article>`;
    }).join('');
}

async function loadNotifications() {
    setNotificationTarget(notificationState.target, false);
    updateNotificationComposer();
    try {
        const [citiesRes, regionsRes, historyRes, recipientsRes] = await Promise.all([
            apiFetch('/api/v1/admin/cities', { silent: true }),
            apiFetch('/api/v1/admin/regions', { silent: true }),
            apiFetch('/api/v1/admin/notifications?limit=0', { silent: true }),
            apiFetch('/api/v1/admin/notifications/recipients', { silent: true }),
        ]);
        notificationState.cities = citiesRes.data?.cities || [];
        notificationState.regions = regionsRes.data?.regions || [];
        notificationState.recipients = (recipientsRes.data?.recipients || []).map((user) => ({
            ...user,
            id: String(user.id || user._id),
        }));
        notificationState.recipientsLoaded = true;
        const known = new Set(notificationState.recipients.map((user) => user.id));
        notificationState.selected = notificationState.selected.filter((user) => known.has(user.id));
        fillNotificationPlaces();
        renderNotificationRecipients();
        renderNotificationHistory(historyRes.data?.notifications || []);
        previewNotificationAudience();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

async function deleteSentNotification(id) {
    const confirmed = window.confirm(notifyCopy(
        'حذف الإشعار ده من التطبيق ومن قاعدة البيانات؟',
        'Delete this notification from the app and the database?'
    ));
    if (!confirmed) return;
    try {
        await apiFetch(`/api/v1/admin/notifications/${id}`, { method: 'DELETE' });
        showToast(notifyCopy('تم حذف الإشعار من قاعدة البيانات', 'Notification deleted from the database'), 'success');
        loadNotifications();
    } catch (_) {
        // apiFetch already shows the error
    }
}

async function sendNotification(event) {
    event.preventDefault();
    const title = document.getElementById('notification-title').value.trim();
    const body = document.getElementById('notification-body').value.trim();
    if (!title || !body) return;
    if ((notificationState.target === 'user' || notificationState.target === 'users') && !notificationState.selected.length) {
        showToast(notifyCopy('اختَر المستلمين الأول.', 'Choose the recipients first.'), 'warning');
        return;
    }

    const audienceText = document.getElementById('notification-audience-preview')?.textContent || '';
    const confirmed = window.confirm(notifyCopy(
        `تأكيد إرسال الإشعار؟\n${audienceText}`,
        `Send this notification?\n${audienceText}`
    ));
    if (!confirmed) return;

    const form = new FormData();
    form.append('target', notificationState.target);
    form.append('title', title);
    form.append('body', body);
    if (notificationState.target === 'user' || notificationState.target === 'users') {
        form.append('userIds', notificationState.selected.map((user) => user.id).join(','));
    } else if (notificationState.target === 'city') {
        form.append('cityId', document.getElementById('notification-city').value);
    } else {
        form.append('regionId', document.getElementById('notification-region').value);
    }
    const file = document.getElementById('notification-image').files[0];
    const imageUrl = document.getElementById('notification-image-url').value.trim();
    if (file) form.append('image', file);
    else if (imageUrl) form.append('imageUrl', imageUrl);

    const button = document.getElementById('notification-send-btn');
    button.disabled = true;
    try {
        const res = await apiFetch('/api/v1/admin/notifications', { method: 'POST', body: form });
        const stats = res.data?.notification?.stats || {};
        showToast(notifyCopy(
            `تم الإرسال إلى ${stats.sent || 0} جهاز`,
            `Delivered to ${stats.sent || 0} devices`
        ), stats.sent ? 'success' : 'warning');
        resetNotificationComposer();
        loadNotifications();
    } catch (_) {
        // apiFetch already shows the error
    } finally {
        button.disabled = false;
    }
}

function initNotificationUi() {
    const search = document.getElementById('notification-user-search');
    search?.addEventListener('input', () => {
        notificationState.query = search.value;
        renderNotificationRecipients();
    });
    ['notification-title', 'notification-body', 'notification-image-url'].forEach((id) => {
        document.getElementById(id)?.addEventListener('input', updateNotificationComposer);
    });
    document.getElementById('notification-image')?.addEventListener('change', (event) => {
        const file = event.target.files?.[0];
        if (!file) {
            clearNotificationImage();
            return;
        }
        if (notificationState.objectUrl) URL.revokeObjectURL(notificationState.objectUrl);
        notificationState.objectUrl = URL.createObjectURL(file);
        updateNotificationComposer();
    });
    const dropzone = document.getElementById('notification-dropzone');
    ['dragenter', 'dragover'].forEach((name) => {
        dropzone?.addEventListener(name, (event) => {
            event.preventDefault();
            dropzone.classList.add('is-dragover');
        });
    });
    ['dragleave', 'drop'].forEach((name) => {
        dropzone?.addEventListener(name, (event) => {
            event.preventDefault();
            dropzone.classList.remove('is-dragover');
        });
    });
    dropzone?.addEventListener('drop', (event) => {
        const file = event.dataTransfer?.files?.[0];
        if (file && file.type.startsWith('image/')) setNotificationImageFile(file);
    });
    updateNotificationComposer();
}

// ─── SUBMIT LOCK ──────────────────────────────────────────────────────────────
// One in-flight save per form. The button shows a spinner and ignores extra clicks
// so a double-click cannot create the same record twice.

function submitLoadingLabel() {
    return state.lang === 'en' ? 'Loading...' : 'جاري التحميل...';
}

function submitActionButtons(form) {
    const list = [];
    const seen = new Set();
    const add = (btn) => {
        if (!btn || seen.has(btn)) return;
        if (btn.tagName !== 'BUTTON' && btn.tagName !== 'INPUT') return;
        seen.add(btn);
        list.push(btn);
    };
    form.querySelectorAll('button[type="submit"], input[type="submit"]').forEach(add);
    if (form.id) {
        const escapeId = window.CSS && CSS.escape ? CSS.escape(form.id) : form.id;
        document.querySelectorAll(`[data-submits="${escapeId}"]`).forEach(add);
    }
    return list;
}

function lockSubmitButtons(form) {
    const buttons = submitActionButtons(form);
    const snapshots = buttons.map((btn) => ({
        btn,
        html: btn.tagName === 'BUTTON' ? btn.innerHTML : null,
        value: btn.tagName === 'INPUT' ? btn.value : null,
        disabled: btn.disabled,
    }));
    const label = submitLoadingLabel();
    form.classList.add('is-submitting');
    form.setAttribute('aria-busy', 'true');
    buttons.forEach((btn) => {
        btn.disabled = true;
        btn.classList.add('is-submitting');
        btn.setAttribute('aria-busy', 'true');
        if (btn.tagName === 'BUTTON') {
            btn.innerHTML = `<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>${label}</span>`;
        } else {
            btn.value = label;
        }
    });
    return () => {
        form.classList.remove('is-submitting');
        form.removeAttribute('aria-busy');
        snapshots.forEach(({ btn, html, value, disabled }) => {
            if (!btn.isConnected) return;
            btn.classList.remove('is-submitting');
            btn.removeAttribute('aria-busy');
            btn.disabled = disabled;
            if (html != null) btn.innerHTML = html;
            if (value != null) btn.value = value;
        });
    };
}

function guardSubmitListener(listener) {
    if (!listener || listener.__submitGuarded) return listener;
    const wrapped = function (event) {
        const form = event.target instanceof HTMLFormElement ? event.target : event.currentTarget;
        if (!(form instanceof HTMLFormElement)) return listener.call(this, event);
        if (form.dataset.submitting === '1') {
            event.preventDefault();
            event.stopImmediatePropagation();
            return false;
        }
        form.dataset.submitting = '1';
        const release = lockSubmitButtons(form);
        let settled = false;
        const finish = () => {
            if (settled) return;
            settled = true;
            delete form.dataset.submitting;
            release();
        };
        try {
            const result = listener.call(this, event);
            if (result && typeof result.then === 'function') {
                return result.then(
                    (value) => {
                        finish();
                        return value;
                    },
                    (err) => {
                        finish();
                        throw err;
                    }
                );
            }
            finish();
            return result;
        } catch (err) {
            finish();
            throw err;
        }
    };
    wrapped.__submitGuarded = true;
    return wrapped;
}

function installFormSubmitGuard() {
    if (installFormSubmitGuard.installed) return;
    installFormSubmitGuard.installed = true;

    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;
        if (form.dataset.submitting === '1') {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }, true);

    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, listener, options) {
        if (type === 'submit' && this instanceof HTMLFormElement && typeof listener === 'function' && !listener.__submitGuarded) {
            listener = guardSubmitListener(listener);
        }
        return originalAddEventListener.call(this, type, listener, options);
    };

    document.querySelectorAll('form').forEach((form) => {
        if (typeof form.onsubmit === 'function') {
            form.onsubmit = guardSubmitListener(form.onsubmit);
        }
    });
}

// ─── INITIALIZATION ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    installFormSubmitGuard();
    initHtmlEditors();
    initNotificationUi();
    applyLanguage();
    checkAuth();

    // Event listeners
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('forgot-email-form')?.addEventListener('submit', handleForgotPasswordRequest);
    document.getElementById('forgot-otp-form')?.addEventListener('submit', handleVerifyResetOtp);
    document.getElementById('forgot-reset-form')?.addEventListener('submit', handleResetPassword);
    document.getElementById('user-form')?.addEventListener('submit', handleUserFormSubmit);
    document.getElementById('onboarding-form')?.addEventListener('submit', handleOnboardingFormSubmit);
    document.getElementById('category-form')?.addEventListener('submit', handleCategoryFormSubmit);
    document.getElementById('section-form')?.addEventListener('submit', handleSectionFormSubmit);
    document.getElementById('banner-form')?.addEventListener('submit', handleBannerFormSubmit);
    document.getElementById('country-form')?.addEventListener('submit', handleCountryFormSubmit);
    document.getElementById('city-form')?.addEventListener('submit', handleCityFormSubmit);
    document.getElementById('region-form')?.addEventListener('submit', handleRegionFormSubmit);
    document.getElementById('advertisement-form')?.addEventListener('submit', handleAdvertisementFormSubmit);
    document.getElementById('unit-type-form')?.addEventListener('submit', handleUnitTypeFormSubmit);
    document.getElementById('attribute-form')?.addEventListener('submit', handleAttributeFormSubmit);

    // Ad Owner Management listeners
    document.getElementById('ad-owner-create-form')?.addEventListener('submit', handleAdOwnerCreateSubmit);
    document.getElementById('ad-owner-select-form')?.addEventListener('submit', handleAdOwnerSelectSubmit);

    // Owner Portal listeners
    document.getElementById('owner-listing-form')?.addEventListener('submit', handleOwnerListingSubmit);
    document.getElementById('owner-gallery-upload-form')?.addEventListener('submit', handleOwnerImagesUpload);
    document.getElementById('owner-profile-form')?.addEventListener('submit', handleOwnerProfileUpdate);
    document.getElementById('owner-password-form')?.addEventListener('submit', handleOwnerPasswordUpdate);

    // Sidebar navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = link.dataset.tab;
            if (tab) switchTab(tab);
        });
    });

    // Close modal on escape or backdrop click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(overlay.id);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (currentFullscreenMapType) {
                exitMapFullscreen();
                return;
            }
            const attrModal = document.getElementById('attribute-modal');
            if (attrModal && attrModal.classList.contains('active')) {
                attrModal.classList.remove('active');
                return;
            }
            const activeOverlays = Array.from(document.querySelectorAll('.modal-overlay.active'));
            if (activeOverlays.length > 0) {
                closeModal(activeOverlays[activeOverlays.length - 1].id);
            }
        }
    });
});

function currentYearMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function shiftMonthValue(month, delta) {
    const [year, monthNumber] = String(month || currentYearMonth()).split('-').map(Number);
    const next = new Date(Date.UTC(year, (monthNumber || 1) - 1 + delta, 1));
    return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, '0')}`;
}

function formatClosureMonth(month) {
    const [year, monthNumber] = String(month).split('-').map(Number);
    if (!year || !monthNumber) return month || '';
    return new Date(Date.UTC(year, monthNumber - 1, 1)).toLocaleDateString('ar-EG', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

function ownerAdIsHotel(ad) {
    return Boolean(ad && (ad.isHotel || ad.type === 'hotel' || ad.unitType?.slug === 'hotel' || ad.unitType?.slug === 'hotel_room'));
}

function setOwnerClosureKind(kind) {
    state.ownerClosureKind = kind;
    document.querySelectorAll('.owner-closure-kind').forEach((button) => {
        const selected = button.dataset.closureKind === kind;
        button.className = `owner-closure-kind px-3 py-1.5 rounded-lg text-xs cursor-pointer ${selected ? 'font-bold bg-[#2D4F2E] text-white' : 'font-semibold bg-slate-100 text-slate-700'}`;
    });

    const show = (id, visible) => document.getElementById(id)?.classList.toggle('hidden', !visible);
    show('owner-closure-days', kind === 'days');
    show('owner-closure-month-wrap', kind === 'month');
    show('owner-closure-hours', kind === 'hours');

    const requireField = (id, required) => {
        const field = document.getElementById(id);
        if (field) field.required = required;
    };
    requireField('owner-closure-start-day', kind === 'days');
    requireField('owner-closure-end-day', kind === 'days');
    requireField('owner-closure-month-input', kind === 'month');
    requireField('owner-closure-hour-date', kind === 'hours');
    requireField('owner-closure-start-time', kind === 'hours');
    requireField('owner-closure-end-time', kind === 'hours');
}

function pickOwnerClosureDay(date) {
    setOwnerClosureKind('days');
    const start = document.getElementById('owner-closure-start-day');
    const end = document.getElementById('owner-closure-end-day');
    if (start) start.value = date;
    if (end) end.value = date;
}

function describeClosure(block) {
    if (block.kind === 'hours') return `${block.date} من ${block.startTime} إلى ${block.endTime}`;
    if (block.kind === 'month') return block.month;
    if (block.startDay && block.startDay === block.endDay) return block.startDay;
    return `${block.startDay || ''} → ${block.endDay || ''}`;
}

function renderOwnerClosureCalendar(calendar) {
    const grid = document.getElementById('owner-closure-calendar');
    if (!grid) return;
    const days = Array.isArray(calendar?.days) ? calendar.days : [];
    const heads = ['سبت', 'أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع'];
    const tone = {
        available: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        closed: 'bg-rose-100 text-rose-800 border-rose-200',
        booked: 'bg-amber-100 text-amber-900 border-amber-200',
        partial: 'bg-orange-50 text-orange-800 border-orange-200',
        past: 'bg-slate-50 text-slate-300 border-transparent',
    };

    let offset = 0;
    if (days[0] && /^\d{4}-\d{2}-\d{2}$/.test(days[0].date)) {
        const first = new Date(`${days[0].date}T12:00:00Z`);
        offset = (first.getUTCDay() + 1) % 7;
    }

    const cells = heads.map((label) => `<div class="text-center text-[10px] font-bold text-slate-400 py-1">${label}</div>`);
    for (let i = 0; i < offset; i += 1) cells.push('<div></div>');
    days.forEach((day) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date || '')) return;
        const status = tone[day.status] ? day.status : 'available';
        const clickable = status !== 'past';
        cells.push(`<button type="button" data-date="${day.date}" data-status="${status}" class="h-9 rounded-lg border text-xs font-bold ${tone[status]} ${clickable ? 'cursor-pointer hover:brightness-95' : 'cursor-default'}" ${clickable ? '' : 'disabled'}>${Number(day.date.slice(8))}</button>`);
    });
    grid.innerHTML = cells.join('');
    grid.onclick = (event) => {
        const cell = event.target.closest('[data-date]');
        if (!cell || cell.dataset.status === 'past') return;
        pickOwnerClosureDay(cell.dataset.date);
    };
}

function renderOwnerClosureList(blocks) {
    const list = document.getElementById('owner-closure-list');
    if (!list) return;
    if (!blocks.length) {
        list.innerHTML = '<div class="text-xs text-slate-400">مفيش مواعيد مقفولة حالياً. كل الأيام المتاحة ظاهرة للعميل.</div>';
        return;
    }

    const rooms = state.ownerClosureRooms || {};
    const kindLabel = { hours: 'ساعات', days: 'أيام', month: 'شهر' };
    list.innerHTML = blocks.map((block) => {
        const roomName = block.roomId ? (rooms[block.roomId] || 'غرفة') : 'الإعلان كله';
        const note = block.note ? `<div class="text-[11px] text-slate-400 mt-0.5">${escapeHtmlText(block.note)}</div>` : '';
        return `<div class="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2">
            <div class="min-w-0">
                <div class="text-xs font-bold text-slate-800">${kindLabel[block.kind] || 'إغلاق'} · ${escapeHtmlText(describeClosure(block))}</div>
                <div class="text-[11px] text-slate-500">${escapeHtmlText(roomName)}</div>
                ${note}
            </div>
            <button type="button" onclick="deleteOwnerClosure('${block.id}')" class="text-xs text-rose-600 font-bold cursor-pointer">فتح</button>
        </div>`;
    }).join('');
}

async function loadOwnerClosuresTab() {
    const ad = getActiveOwnerAd();
    const list = document.getElementById('owner-closure-list');
    if (!ad) {
        if (list) list.innerHTML = '<div class="text-xs text-slate-400">اختار إعلان الأول.</div>';
        return;
    }

    if (!state.ownerClosureMonth) state.ownerClosureMonth = currentYearMonth();
    setOwnerClosureKind(state.ownerClosureKind || 'days');

    const label = document.getElementById('owner-closure-month-label');
    if (label) label.textContent = formatClosureMonth(state.ownerClosureMonth);

    const adId = ad.id || ad._id;
    const roomSelect = document.getElementById('owner-closure-room');
    const roomWrap = document.getElementById('owner-closure-room-wrap');
    const selectedRoom = roomSelect?.value || '';

    if (ownerAdIsHotel(ad)) {
        roomWrap?.classList.remove('hidden');
        try {
            const roomsRes = await apiFetch(`/api/v1/advertisements/${adId}/rooms`, { silent: true });
            const rooms = roomsRes.data?.rooms || [];
            state.ownerClosureRooms = Object.fromEntries(rooms.map((room) => [room.id || room._id, room.title || room.roomNumber || 'غرفة']));
            if (roomSelect) {
                roomSelect.innerHTML = `<option value="">الإعلان كله</option>${rooms.map((room) => {
                    const id = room.id || room._id;
                    return `<option value="${id}">${escapeHtmlText(room.title || room.roomNumber || 'غرفة')}</option>`;
                }).join('')}`;
                roomSelect.value = state.ownerClosureRooms[selectedRoom] ? selectedRoom : '';
            }
        } catch (err) {
            roomWrap?.classList.add('hidden');
        }
    } else if (roomWrap) {
        roomWrap.classList.add('hidden');
        if (roomSelect) roomSelect.innerHTML = '<option value=""></option>';
        state.ownerClosureRooms = {};
    }

    const roomId = roomSelect?.value || '';
    const calendarQuery = `month=${encodeURIComponent(state.ownerClosureMonth)}${roomId ? `&room=${encodeURIComponent(roomId)}` : ''}`;

    try {
        const [periodsRes, calendarRes] = await Promise.all([
            apiFetch(`/api/v1/admin/advertisements/${adId}/blocked-periods`, { silent: true }),
            apiFetch(`/api/v1/bookings/booked-dates/${adId}?${calendarQuery}`, { silent: true }),
        ]);
        renderOwnerClosureList(periodsRes.data?.blockedPeriods || []);
        renderOwnerClosureCalendar(calendarRes.data?.calendar);
    } catch (err) {
        if (list) list.innerHTML = `<div class="text-xs text-rose-500">${escapeHtmlText(err.message || 'تعذر تحميل المواعيد')}</div>`;
    }
}

async function submitOwnerClosure(event) {
    event.preventDefault();
    const ad = getActiveOwnerAd();
    if (!ad) return;

    const kind = state.ownerClosureKind || 'days';
    const payload = {
        kind,
        note: document.getElementById('owner-closure-note')?.value || '',
    };
    const roomId = document.getElementById('owner-closure-room')?.value;
    if (roomId) payload.room = roomId;

    if (kind === 'days') {
        payload.startDay = document.getElementById('owner-closure-start-day')?.value;
        payload.endDay = document.getElementById('owner-closure-end-day')?.value;
    } else if (kind === 'month') {
        payload.month = document.getElementById('owner-closure-month-input')?.value;
    } else {
        payload.date = document.getElementById('owner-closure-hour-date')?.value;
        payload.startTime = document.getElementById('owner-closure-start-time')?.value;
        payload.endTime = document.getElementById('owner-closure-end-time')?.value;
    }

    const res = await apiFetch(`/api/v1/admin/advertisements/${ad.id || ad._id}/blocked-periods`, {
        method: 'POST',
        body: JSON.stringify(payload),
    });
    showToast(res.message || 'تم قفل الموعد', 'success');
    const note = document.getElementById('owner-closure-note');
    if (note) note.value = '';
    if (kind === 'month' && payload.month) state.ownerClosureMonth = payload.month;
    if (kind === 'days' && payload.startDay) state.ownerClosureMonth = payload.startDay.slice(0, 7);
    if (kind === 'hours' && payload.date) state.ownerClosureMonth = payload.date.slice(0, 7);
    await loadOwnerClosuresTab();
}

async function deleteOwnerClosure(id) {
    const ad = getActiveOwnerAd();
    if (!ad || !id) return;
    if (!window.confirm('تفتح الموعد ده تاني للحجز؟')) return;

    const res = await apiFetch(`/api/v1/admin/advertisements/${ad.id || ad._id}/blocked-periods/${id}`, {
        method: 'DELETE',
    });
    showToast(res.message || 'تم فتح الموعد', 'success');
    await loadOwnerClosuresTab();
}

function shiftOwnerClosureMonth(delta) {
    state.ownerClosureMonth = shiftMonthValue(state.ownerClosureMonth, delta);
    loadOwnerClosuresTab();
}

window.selectAdTypeTab = selectAdTypeTab;
window.toggleAdvertisementActive = toggleAdvertisementActive;
window.toggleCategoryActive = toggleCategoryActive;
window.toggleBannerActive = toggleBannerActive;
window.setOwnerAdActive = setOwnerAdActive;
window.toggleOwnerAdStatus = toggleOwnerAdStatus;
window.setOwnerClosureKind = setOwnerClosureKind;
window.pickOwnerClosureDay = pickOwnerClosureDay;
window.submitOwnerClosure = submitOwnerClosure;
window.deleteOwnerClosure = deleteOwnerClosure;
window.shiftOwnerClosureMonth = shiftOwnerClosureMonth;
window.loadOwnerClosuresTab = loadOwnerClosuresTab;
window.loadOwnerHomeTab = loadOwnerHomeTab;
window.loadOwnerAdsTab = loadOwnerAdsTab;
window.loadOwnerAddAdTab = loadOwnerAddAdTab;
window.onOwnerAddAdCityChange = onOwnerAddAdCityChange;
window.handleOwnerAddAdSubmit = handleOwnerAddAdSubmit;
window.loadOwnerMyBookingsTab = loadOwnerMyBookingsTab;
window.renderOwnerHomeAds = renderOwnerHomeAds;
window.renderOwnerBookings = renderOwnerBookings;
window.toggleOwnerListingActive = toggleOwnerListingActive;
window.openAdWorkspace = openAdWorkspace;
window.closeAdWorkspace = closeAdWorkspace;

