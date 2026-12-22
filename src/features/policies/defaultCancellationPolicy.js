const defaultRules = [
    { daysBefore: 7, deductPercent: 0 },
    { daysBefore: 3, deductPercent: 50 },
    { daysBefore: 0, deductPercent: 100 },
];

const defaultTerms = {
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

module.exports = {
    slug: 'cancellation-policy',
    titleEn: 'Cancellation and refund policy',
    titleAr: 'سياسة الإلغاء والاسترجاع',
    notesEn: '',
    notesAr: '',
    rules: defaultRules,
    terms: defaultTerms,
    contentEn: '',
    contentAr: '',
};
