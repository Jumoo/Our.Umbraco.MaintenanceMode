export default {
  maintenance: {
    title: "מצב תחזוקה",

    onMsg:
      "האתר נמצא כעת במצב תחזוקה<br /> המבקרים יראו את דף התחזוקה בכל הדפים.",
    frozenMsg:
      "עדכוני התוכן והמדיה באתר זה קפואים כעת<br /> אף אחד אינו יכול לשמור/לעדכן או למחוק תוכן או מדיה.",
    siteLockedMsg:
      "האתר הזה נעול<br /> אף אחד אינו יכול לשמור, לעדכן, להעביר או למחוק תוכן, מדיה או הגדרות.",

    btnModeOn: "הפעל מצב תחזוקה",
    btnModeOff: "כבה מצב תחזוקה",

    btnFreezeOn: "הקפא תוכן/מדיה",
    btnFreezeOff: "בטל הקפאת תוכן/מדיה",

    btnLockSiteOn: "נעל אתר",
    btnLockSiteOff: "בטל נעילת אתר",

    btnAdvanced: "אפשרויות מתקדמות",

    webConfigWarn:
      "מצב תחזוקה הופעל בקובץ appsettings.json, ולכן לא ניתן להפעיל או לכבות אותו דרך לוח הבקרה.",

    labelTemplate: "שם התבנית",
    labelTemplateDesc: "התבנית שתשמש בדף התחזוקה.",

    labelUnfreeze: "משתמשים ללא הקפאה/נעילה",
    labelUnfreezeDesc:
      "משתמשים שעדיין יכולים לערוך כשהתוכן קפוא או נעול. מפתחות משתמש, שמות משתמש או כתובות דוא\"ל מופרדים בפסיקים.",

    labelPageTitle: "כותרת הדף",
    labelPageTitleDesc: "כותרת דף התחזוקה בדפדפן שלך.",

    labelTitle: "כותרת",
    labelTitleDesc: "הכותרת בדף התחזוקה.",

    labelText: "טקסט",
    labelTextDesc: "הטקסט בדף התחזוקה.",

    labelUrlWhitelist: "רשימת היתרים של כתובות URL",
    labelUrlWhitelistDesc:
      "נתיבים מופרדים בפסיקים שעוקפים את דף התחזוקה, לדוגמה /health,/robots. הנתיבים חייבים להיות זהים בדיוק. הנתיבים /umbraco ו-/umbraco-signin-oidc (כניסה ל-Umbraco Cloud) תמיד מותרים.",

    labelIpWhitelist: "רשימת היתרים של כתובות IP",
    labelIpWhitelistDesc:
      "כתובות IP או טווחי CIDR מופרדים בפסיקים שעוקפים את דף התחזוקה, לדוגמה 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "כתובת URL ציבורית לסטטוס",
    labelPublicStatusDesc:
      "מאפשר לכל אחד לקרוא את מצב התחזוקה, ההקפאה והנעילה (ותו לא) בכתובת /umbraco/maintenance/status, עבור לוחות בקרה לניטור.",
  },
};
