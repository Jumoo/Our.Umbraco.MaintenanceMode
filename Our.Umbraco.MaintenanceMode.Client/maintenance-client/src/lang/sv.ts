export default {
  maintenance: {
    title: "Underhållsläge",

    onMsg:
      "Webbplatsen är för närvarande i underhållsläge<br /> Besökare ser underhållssidan på alla sidor.",
    frozenMsg:
      "Uppdateringar av innehåll och media på den här webbplatsen är för närvarande frysta<br /> ingen kan spara/uppdatera eller ta bort innehåll eller media.",
    siteLockedMsg:
      "Den här webbplatsen är låst<br /> ingen kan spara, uppdatera, flytta eller ta bort innehåll, media eller inställningar.",

    btnModeOn: "Aktivera underhållsläge",
    btnModeOff: "Inaktivera underhållsläge",

    btnFreezeOn: "Frys innehåll/media",
    btnFreezeOff: "Tina innehåll/media",

    btnLockSiteOn: "Lås webbplatsen",
    btnLockSiteOff: "Lås upp webbplatsen",

    btnAdvanced: "Avancerade alternativ",

    webConfigWarn:
      "Underhållsläge har aktiverats i appsettings.json, så du kan inte slå på eller av det via instrumentpanelen.",

    labelTemplate: "Mallnamn",
    labelTemplateDesc: "Mallen som ska användas på underhållssidan.",

    labelUnfreeze: "Ofrysta/olåsta användare",
    labelUnfreezeDesc:
      "Användare som fortfarande kan redigera när innehåll är fryst eller låst. Användarnycklar, användarnamn eller e-postadresser separerade med kommatecken.",

    labelPageTitle: "Sidtitel",
    labelPageTitleDesc: "Titeln på underhållssidan i webbläsaren.",

    labelTitle: "Titel",
    labelTitleDesc: "Titeln på underhållssidan.",

    labelText: "Text",
    labelTextDesc: "Texten på underhållssidan.",

    labelUrlWhitelist: "Vitlista för URL:er",
    labelUrlWhitelistDesc:
      "Kommaseparerade sökvägar som hoppar över underhållssidan, t.ex. /health,/robots. Sökvägarna måste matcha exakt. /umbraco och /umbraco-signin-oidc (inloggning till Umbraco Cloud) är alltid tillåtna.",

    labelIpWhitelist: "Vitlista för IP-adresser",
    labelIpWhitelistDesc:
      "Kommaseparerade IP-adresser eller CIDR-intervall som hoppar över underhållssidan, t.ex. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Offentlig status-URL",
    labelPublicStatusDesc:
      "Låt vem som helst läsa status för underhåll, frysning och låsning (och inget annat) på /umbraco/maintenance/status, för övervakningspaneler.",
  },
};
