export default {
  maintenance: {
    title: "وضع الصيانة",

    onMsg:
      "الموقع حالياً في وضع الصيانة<br /> سيرى الزوار صفحة الصيانة في جميع الصفحات.",
    frozenMsg:
      "تحديثات المحتوى والوسائط على هذا الموقع مجمّدة حالياً<br /> لا يمكن لأحد حفظ المحتوى أو الوسائط أو تحديثها أو حذفها.",
    siteLockedMsg:
      "هذا الموقع مقفل<br /> لا يمكن لأحد حفظ المحتوى أو الوسائط أو الإعدادات أو تحديثها أو نقلها أو حذفها.",

    btnModeOn: "تشغيل وضع الصيانة",
    btnModeOff: "إيقاف وضع الصيانة",

    btnFreezeOn: "تجميد المحتوى/الوسائط",
    btnFreezeOff: "إلغاء تجميد المحتوى/الوسائط",

    btnLockSiteOn: "قفل الموقع",
    btnLockSiteOff: "إلغاء قفل الموقع",

    btnAdvanced: "خيارات متقدمة",

    webConfigWarn:
      "تم تفعيل وضع الصيانة في appsettings.json، لذلك لا يمكنك تشغيله أو إيقافه من لوحة التحكم.",

    labelTemplate: "اسم القالب",
    labelTemplateDesc: "القالب الذي سيُستخدم في صفحة الصيانة.",

    labelUnfreeze: "المستخدمون غير المجمّدين/غير المقفلين",
    labelUnfreezeDesc:
      "المستخدمون الذين يمكنهم التحرير عند تجميد المحتوى أو قفله. مفاتيح المستخدمين أو أسماء المستخدمين أو عناوين البريد الإلكتروني مفصولة بفواصل.",

    labelPageTitle: "عنوان الصفحة",
    labelPageTitleDesc: "عنوان صفحة الصيانة في المتصفح.",

    labelTitle: "العنوان",
    labelTitleDesc: "العنوان الظاهر في صفحة الصيانة.",

    labelText: "النص",
    labelTextDesc: "النص الظاهر في صفحة الصيانة.",

    labelUrlWhitelist: "القائمة المسموح بها للروابط",
    labelUrlWhitelistDesc:
      "مسارات مفصولة بفواصل تتجاوز صفحة الصيانة، مثل /health,/robots. يجب أن تتطابق المسارات تماماً. المسارات /umbraco و /umbraco-signin-oidc (تسجيل الدخول إلى Umbraco Cloud) مسموح بها دائماً.",

    labelIpWhitelist: "القائمة المسموح بها لعناوين IP",
    labelIpWhitelistDesc:
      "عناوين IP أو نطاقات CIDR مفصولة بفواصل تتجاوز صفحة الصيانة، مثل 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "رابط الحالة العام",
    labelPublicStatusDesc:
      "السماح لأي شخص بقراءة حالة الصيانة والتجميد والقفل (دون أي شيء آخر) على /umbraco/maintenance/status، للاستخدام في لوحات المراقبة.",
  },
};
