export default {
  maintenance: {
    title: "Način održavanja",

    onMsg:
      "Stranica je trenutno u načinu održavanja<br /> Posjetitelji će na svim stranicama vidjeti stranicu održavanja.",
    frozenMsg:
      "Ažuriranja sadržaja i medija na ovoj stranici su trenutno zamrznuta<br /> niko ne može spremiti/ažurirati ili izbrisati sadržaj ili medije.",
    siteLockedMsg:
      "Ova stranica je zaključana<br /> niko ne može spremiti, ažurirati, premjestiti ili izbrisati sadržaj, medije ili postavke.",

    btnModeOn: "Uključi način održavanja",
    btnModeOff: "Isključi način održavanja",

    btnFreezeOn: "Zamrzni sadržaj/medije",
    btnFreezeOff: "Odmrzni sadržaj/medije",

    btnLockSiteOn: "Zaključaj stranicu",
    btnLockSiteOff: "Otključaj stranicu",

    btnAdvanced: "Napredne opcije",

    webConfigWarn:
      "Način održavanja je uključen u appsettings.json, pa ga ne možete uključiti ili isključiti putem nadzorne ploče.",

    labelTemplate: "Naziv predloška",
    labelTemplateDesc: "Predložak koji će se koristiti na stranici održavanja.",

    labelUnfreeze: "Odmrznuti/otključani korisnici",
    labelUnfreezeDesc:
      "Korisnici koji i dalje mogu uređivati kada je sadržaj zamrznut ili zaključan. Ključevi korisnika, korisnička imena ili e-mail adrese odvojeni zarezima.",

    labelPageTitle: "Naslov stranice",
    labelPageTitleDesc: "Naslov stranice održavanja u vašem pregledniku.",

    labelTitle: "Naslov",
    labelTitleDesc: "Naslov na stranici održavanja.",

    labelText: "Tekst",
    labelTextDesc: "Tekst na stranici održavanja.",

    labelUrlWhitelist: "Bijela lista URL-ova",
    labelUrlWhitelistDesc:
      "Putanje odvojene zarezima koje preskaču stranicu održavanja, npr. /health,/robots. Putanje se moraju tačno podudarati. /umbraco i /umbraco-signin-oidc (prijava na Umbraco Cloud) su uvijek dozvoljeni.",

    labelIpWhitelist: "Bijela lista IP adresa",
    labelIpWhitelistDesc:
      "IP adrese ili CIDR rasponi odvojeni zarezima koji preskaču stranicu održavanja, npr. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Javni URL statusa",
    labelPublicStatusDesc:
      "Dozvolite svima da čitaju stanje održavanja, zamrzavanja i zaključavanja (i ništa drugo) na /umbraco/maintenance/status, za nadzorne ploče.",
  },
};
