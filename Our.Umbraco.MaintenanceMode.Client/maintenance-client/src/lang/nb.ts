export default {
  maintenance: {
    title: "Vedlikeholdsmodus",

    onMsg:
      "Nettstedet er for øyeblikket i vedlikeholdsmodus<br /> Besøkende vil se vedlikeholdssiden på alle sider.",
    frozenMsg:
      "Oppdateringer av innhold og medier på dette nettstedet er for øyeblikket fryst<br /> ingen kan lagre/oppdatere eller slette innhold eller medier.",
    siteLockedMsg:
      "Dette nettstedet er låst<br /> ingen kan lagre, oppdatere, flytte eller slette innhold, medier eller innstillinger.",

    btnModeOn: "Slå på vedlikeholdsmodus",
    btnModeOff: "Slå av vedlikeholdsmodus",

    btnFreezeOn: "Frys innhold/medier",
    btnFreezeOff: "Tin innhold/medier",

    btnLockSiteOn: "Lås nettstedet",
    btnLockSiteOff: "Lås opp nettstedet",

    btnAdvanced: "Avanserte alternativer",

    webConfigWarn:
      "Vedlikeholdsmodus er aktivert i appsettings.json, så du kan ikke slå den på eller av via dashbordet.",

    labelTemplate: "Malnavn",
    labelTemplateDesc: "Malen som brukes på vedlikeholdssiden.",

    labelUnfreeze: "Ikke-frosne/opplåste brukere",
    labelUnfreezeDesc:
      "Brukere som fortsatt kan redigere når innhold er fryst eller låst. Brukernøkler, brukernavn eller e-postadresser atskilt med komma.",

    labelPageTitle: "Sidetittel",
    labelPageTitleDesc: "Tittelen på vedlikeholdssiden i nettleseren din.",

    labelTitle: "Tittel",
    labelTitleDesc: "Tittelen på vedlikeholdssiden.",

    labelText: "Tekst",
    labelTextDesc: "Teksten på vedlikeholdssiden.",

    labelUrlWhitelist: "Hviteliste for URL-er",
    labelUrlWhitelistDesc:
      "Kommaseparerte stier som hopper over vedlikeholdssiden, f.eks. /health,/robots. Stiene må samsvare nøyaktig. /umbraco og /umbraco-signin-oidc (Umbraco Cloud-pålogging) er alltid tillatt.",

    labelIpWhitelist: "Hviteliste for IP-adresser",
    labelIpWhitelistDesc:
      "Kommaseparerte IP-adresser eller CIDR-områder som hopper over vedlikeholdssiden, f.eks. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Offentlig status-URL",
    labelPublicStatusDesc:
      "La alle lese tilstanden for vedlikehold, frysing og låsing (og ingenting annet) på /umbraco/maintenance/status, for overvåkingsdashbord.",
  },
};
