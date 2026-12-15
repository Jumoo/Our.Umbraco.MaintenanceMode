export default {
  maintenance: {
    title: "Onderhoudsmodus",

    onMsg:
      "De site staat momenteel in onderhoudsmodus<br /> Bezoekers zien op alle pagina's de onderhoudspagina.",
    frozenMsg:
      "Updates van content en media op deze site zijn momenteel bevroren<br /> niemand kan content of media opslaan/bijwerken of verwijderen.",
    siteLockedMsg:
      "Deze site is vergrendeld<br /> niemand kan content, media of instellingen opslaan, bijwerken, verplaatsen of verwijderen.",

    btnModeOn: "Onderhoudsmodus inschakelen",
    btnModeOff: "Onderhoudsmodus uitschakelen",

    btnFreezeOn: "Content/media bevriezen",
    btnFreezeOff: "Content/media ontdooien",

    btnLockSiteOn: "Site vergrendelen",
    btnLockSiteOff: "Site ontgrendelen",

    btnAdvanced: "Geavanceerde opties",

    webConfigWarn:
      "Onderhoudsmodus is ingeschakeld in appsettings.json, dus u kunt deze niet in- of uitschakelen via het dashboard.",

    labelTemplate: "Sjabloonnaam",
    labelTemplateDesc: "Sjabloon dat wordt gebruikt op de onderhoudspagina.",

    labelUnfreeze: "Niet-bevroren/ontgrendelde gebruikers",
    labelUnfreezeDesc:
      "Gebruikers die nog kunnen bewerken wanneer content is bevroren of vergrendeld. Gebruikerssleutels, gebruikersnamen of e-mailadressen, gescheiden door komma's.",

    labelPageTitle: "Paginatitel",
    labelPageTitleDesc: "De titel van de onderhoudspagina in uw browser.",

    labelTitle: "Titel",
    labelTitleDesc: "De titel op de onderhoudspagina.",

    labelText: "Tekst",
    labelTextDesc: "De tekst op de onderhoudspagina.",

    labelUrlWhitelist: "URL-whitelist",
    labelUrlWhitelistDesc:
      "Door komma's gescheiden paden die de onderhoudspagina overslaan, bijv. /health,/robots. Paden moeten exact overeenkomen. /umbraco en /umbraco-signin-oidc (Umbraco Cloud-aanmelding) zijn altijd toegestaan.",

    labelIpWhitelist: "IP-whitelist",
    labelIpWhitelistDesc:
      "Door komma's gescheiden IP-adressen of CIDR-bereiken die de onderhoudspagina overslaan, bijv. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Openbare status-URL",
    labelPublicStatusDesc:
      "Sta iedereen toe de onderhouds-, bevroren- en vergrendeld-status (en niets anders) te lezen op /umbraco/maintenance/status, voor monitoringdashboards.",
  },
};
