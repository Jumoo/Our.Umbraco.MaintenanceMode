export default {
  maintenance: {
    title: "Bakım Modu",

    onMsg:
      "Site şu anda bakım modunda<br /> Ziyaretçiler tüm sayfalarda bakım sayfasını görecek.",
    frozenMsg:
      "Bu sitedeki içerik ve medya güncellemeleri şu anda dondurulmuş durumda<br /> hiç kimse içerik veya medyayı kaydedemez/güncelleyemez ya da silemez.",
    siteLockedMsg:
      "Bu site kilitli<br /> hiç kimse içerik, medya veya ayarları kaydedemez, güncelleyemez, taşıyamaz ya da silemez.",

    btnModeOn: "Bakım modunu aç",
    btnModeOff: "Bakım modunu kapat",

    btnFreezeOn: "İçeriği/medyayı dondur",
    btnFreezeOff: "İçeriğin/medyanın dondurulmasını kaldır",

    btnLockSiteOn: "Siteyi kilitle",
    btnLockSiteOff: "Sitenin kilidini aç",

    btnAdvanced: "Gelişmiş seçenekler",

    webConfigWarn:
      "Bakım Modu appsettings.json içinde etkinleştirilmiş, bu nedenle kontrol panelinden açıp kapatamazsınız.",

    labelTemplate: "Şablon adı",
    labelTemplateDesc: "Bakım sayfasında kullanılacak şablon.",

    labelUnfreeze: "Dondurulmayan/kilitlenmeyen kullanıcılar",
    labelUnfreezeDesc:
      "İçerik dondurulduğunda veya kilitlendiğinde de düzenleme yapabilen kullanıcılar. Virgülle ayrılmış kullanıcı anahtarları, kullanıcı adları veya e-posta adresleri.",

    labelPageTitle: "Sayfa başlığı",
    labelPageTitleDesc: "Tarayıcınızda görünen bakım sayfasının başlığı.",

    labelTitle: "Başlık",
    labelTitleDesc: "Bakım sayfasındaki başlık.",

    labelText: "Metin",
    labelTextDesc: "Bakım sayfasındaki metin.",

    labelUrlWhitelist: "URL izin listesi",
    labelUrlWhitelistDesc:
      "Bakım sayfasını atlayan, virgülle ayrılmış yollar, ör. /health,/robots. Yollar tam olarak eşleşmelidir. /umbraco ve /umbraco-signin-oidc (Umbraco Cloud girişi) her zaman izinlidir.",

    labelIpWhitelist: "IP izin listesi",
    labelIpWhitelistDesc:
      "Bakım sayfasını atlayan, virgülle ayrılmış IP adresleri veya CIDR aralıkları, ör. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Herkese açık durum URL'si",
    labelPublicStatusDesc:
      "İzleme panoları için, herkesin bakım, dondurma ve kilit durumunu (ve başka hiçbir şeyi) /umbraco/maintenance/status adresinden okumasına izin verir.",
  },
};
