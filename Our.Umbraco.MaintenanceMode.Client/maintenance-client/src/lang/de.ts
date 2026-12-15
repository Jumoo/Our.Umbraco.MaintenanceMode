export default {
  maintenance: {
    title: "Wartungsmodus",

    onMsg:
      "Die Website befindet sich derzeit im Wartungsmodus<br /> Besucher sehen auf allen Seiten die Wartungsseite.",
    frozenMsg:
      "Aktualisierungen von Inhalten und Medien auf dieser Website sind derzeit eingefroren<br /> niemand kann Inhalte oder Medien speichern, aktualisieren oder löschen.",
    siteLockedMsg:
      "Diese Website ist gesperrt<br /> niemand kann Inhalte, Medien oder Einstellungen speichern, aktualisieren, verschieben oder löschen.",

    btnModeOn: "Wartungsmodus aktivieren",
    btnModeOff: "Wartungsmodus deaktivieren",

    btnFreezeOn: "Inhalte/Medien einfrieren",
    btnFreezeOff: "Inhalte/Medien freigeben",

    btnLockSiteOn: "Website sperren",
    btnLockSiteOff: "Website entsperren",

    btnAdvanced: "Erweiterte Optionen",

    webConfigWarn:
      "Der Wartungsmodus wurde in appsettings.json aktiviert, daher kann er nicht über das Dashboard ein- oder ausgeschaltet werden.",

    labelTemplate: "Name der Vorlage",
    labelTemplateDesc: "Vorlage, die auf der Wartungsseite verwendet wird.",

    labelUnfreeze: "Nicht eingefrorene/entsperrte Benutzer",
    labelUnfreezeDesc:
      "Benutzer, die bei eingefrorenen oder gesperrten Inhalten weiterhin bearbeiten können. Benutzerschlüssel, Benutzernamen oder E-Mail-Adressen, durch Kommas getrennt.",

    labelPageTitle: "Seitentitel",
    labelPageTitleDesc: "Der Titel der Wartungsseite im Browser.",

    labelTitle: "Titel",
    labelTitleDesc: "Der Titel auf der Wartungsseite.",

    labelText: "Text",
    labelTextDesc: "Der Text auf der Wartungsseite.",

    labelUrlWhitelist: "URL-Whitelist",
    labelUrlWhitelistDesc:
      "Durch Kommas getrennte Pfade, die die Wartungsseite umgehen, z. B. /health,/robots. Pfade müssen exakt übereinstimmen. /umbraco und /umbraco-signin-oidc (Umbraco-Cloud-Anmeldung) sind immer erlaubt.",

    labelIpWhitelist: "IP-Whitelist",
    labelIpWhitelistDesc:
      "Durch Kommas getrennte IP-Adressen oder CIDR-Bereiche, die die Wartungsseite umgehen, z. B. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Öffentliche Status-URL",
    labelPublicStatusDesc:
      "Erlaubt es jedem, den Wartungs-, Eingefroren- und Gesperrt-Status (und sonst nichts) unter /umbraco/maintenance/status abzurufen, z. B. für Überwachungs-Dashboards.",
  },
};
