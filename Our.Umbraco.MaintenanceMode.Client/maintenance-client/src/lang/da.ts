export default {
  maintenance: {
    title: "Vedligeholdelsestilstand",

    onMsg:
      "Siden er i øjeblikket i vedligeholdelsestilstand<br /> Besøgende vil se vedligeholdelsessiden på alle sider.",
    frozenMsg:
      "Opdateringer af indhold og medier på dette site er i øjeblikket frosset<br /> ingen kan gemme/opdatere eller slette indhold eller medier.",
    siteLockedMsg:
      "Dette site er låst<br /> ingen kan gemme, opdatere, flytte eller slette indhold, medier eller indstillinger.",

    btnModeOn: "Slå vedligeholdelsestilstand til",
    btnModeOff: "Slå vedligeholdelsestilstand fra",

    btnFreezeOn: "Frys indhold/medier",
    btnFreezeOff: "Optø indhold/medier",

    btnLockSiteOn: "Lås site",
    btnLockSiteOff: "Lås site op",

    btnAdvanced: "Avancerede indstillinger",

    webConfigWarn:
      "Vedligeholdelsestilstand er aktiveret i appsettings.json, så du kan ikke slå den til eller fra via dashboardet.",

    labelTemplate: "Skabelonnavn",
    labelTemplateDesc: "Skabelon der bruges på vedligeholdelsessiden.",

    labelUnfreeze: "Ikke-frosne/ulåste brugere",
    labelUnfreezeDesc:
      "Brugere der stadig kan redigere, når indhold er frosset eller låst. Brugernøgler, brugernavne eller e-mailadresser adskilt af kommaer.",

    labelPageTitle: "Sidetitel",
    labelPageTitleDesc: "Titlen på vedligeholdelsessiden i din browser.",

    labelTitle: "Titel",
    labelTitleDesc: "Titlen på vedligeholdelsessiden.",

    labelText: "Tekst",
    labelTextDesc: "Teksten på vedligeholdelsessiden.",

    labelUrlWhitelist: "Url-hvidliste",
    labelUrlWhitelistDesc:
      "Kommaseparerede stier, der springer vedligeholdelsessiden over, f.eks. /health,/robots. Stier skal matche præcist. /umbraco og /umbraco-signin-oidc (Umbraco Cloud-login) er altid tilladt.",

    labelIpWhitelist: "IP-hvidliste",
    labelIpWhitelistDesc:
      "Kommaseparerede IP-adresser eller CIDR-intervaller, der springer vedligeholdelsessiden over, f.eks. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Offentlig status-url",
    labelPublicStatusDesc:
      "Tillad at alle kan læse tilstanden for vedligeholdelse, frysning og låsning (og intet andet) på /umbraco/maintenance/status, til overvågningsdashboards.",
  },
};
