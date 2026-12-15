export default {
  maintenance: {
    title: "Način održavanja",

    onMsg:
      "Web-mjesto je trenutačno u načinu održavanja<br /> Posjetitelji će na svim stranicama vidjeti stranicu održavanja.",
    frozenMsg:
      "Ažuriranja sadržaja i medija na ovom web-mjestu trenutačno su zamrznuta<br /> nitko ne može spremiti/ažurirati ili izbrisati sadržaj ili medije.",
    siteLockedMsg:
      "Ovo web-mjesto je zaključano<br /> nitko ne može spremiti, ažurirati, premjestiti ili izbrisati sadržaj, medije ili postavke.",

    btnModeOn: "Uključi način održavanja",
    btnModeOff: "Isključi način održavanja",

    btnFreezeOn: "Zamrzni sadržaj/medije",
    btnFreezeOff: "Odmrzni sadržaj/medije",

    btnLockSiteOn: "Zaključaj web-mjesto",
    btnLockSiteOff: "Otključaj web-mjesto",

    btnAdvanced: "Napredne opcije",

    webConfigWarn:
      "Način održavanja omogućen je u appsettings.json pa ga ne možete uključiti ni isključiti putem nadzorne ploče.",

    labelTemplate: "Naziv predloška",
    labelTemplateDesc: "Predložak koji će se koristiti na stranici održavanja.",

    labelUnfreeze: "Odmrznuti/otključani korisnici",
    labelUnfreezeDesc:
      "Korisnici koji i dalje mogu uređivati kada je sadržaj zamrznut ili zaključan. Ključevi korisnika, korisnička imena ili e-adrese odvojeni zarezima.",

    labelPageTitle: "Naslov stranice",
    labelPageTitleDesc: "Naslov stranice održavanja u vašem pregledniku.",

    labelTitle: "Naslov",
    labelTitleDesc: "Naslov na stranici održavanja.",

    labelText: "Tekst",
    labelTextDesc: "Tekst na stranici održavanja.",

    labelUrlWhitelist: "Popis dopuštenih URL-ova",
    labelUrlWhitelistDesc:
      "Putanje odvojene zarezima koje zaobilaze stranicu održavanja, npr. /health,/robots. Putanje se moraju točno podudarati. /umbraco i /umbraco-signin-oidc (prijava u Umbraco Cloud) uvijek su dopušteni.",

    labelIpWhitelist: "Popis dopuštenih IP adresa",
    labelIpWhitelistDesc:
      "IP adrese ili CIDR rasponi odvojeni zarezima koji zaobilaze stranicu održavanja, npr. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Javni URL statusa",
    labelPublicStatusDesc:
      "Omogućuje svima čitanje stanja održavanja, zamrzavanja i zaključavanja (i ničega drugog) na /umbraco/maintenance/status, za nadzorne ploče.",
  },
};
