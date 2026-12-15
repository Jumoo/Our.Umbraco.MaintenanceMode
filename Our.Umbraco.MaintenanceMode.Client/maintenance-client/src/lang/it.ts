export default {
  maintenance: {
    title: "Modalità manutenzione",

    onMsg:
      "Il sito è attualmente in modalità manutenzione<br /> I visitatori vedranno la pagina di manutenzione su tutte le pagine.",
    frozenMsg:
      "Gli aggiornamenti di contenuti e media su questo sito sono attualmente bloccati<br /> nessuno può salvare, aggiornare o eliminare contenuti o media.",
    siteLockedMsg:
      "Questo sito è bloccato<br /> nessuno può salvare, aggiornare, spostare o eliminare contenuti, media o impostazioni.",

    btnModeOn: "Attiva la modalità manutenzione",
    btnModeOff: "Disattiva la modalità manutenzione",

    btnFreezeOn: "Blocca contenuti/media",
    btnFreezeOff: "Sblocca contenuti/media",

    btnLockSiteOn: "Blocca il sito",
    btnLockSiteOff: "Sblocca il sito",

    btnAdvanced: "Opzioni avanzate",

    webConfigWarn:
      "La modalità manutenzione è stata abilitata in appsettings.json, quindi non è possibile attivarla o disattivarla dalla dashboard.",

    labelTemplate: "Nome del template",
    labelTemplateDesc: "Template da usare nella pagina di manutenzione.",

    labelUnfreeze: "Utenti non bloccati/sbloccati",
    labelUnfreezeDesc:
      "Utenti che possono ancora modificare quando i contenuti sono bloccati. Chiavi utente, nomi utente o e-mail separati da virgole.",

    labelPageTitle: "Titolo della pagina",
    labelPageTitleDesc: "Il titolo della pagina di manutenzione nel browser.",

    labelTitle: "Titolo",
    labelTitleDesc: "Il titolo nella pagina di manutenzione.",

    labelText: "Testo",
    labelTextDesc: "Il testo nella pagina di manutenzione.",

    labelUrlWhitelist: "Whitelist URL",
    labelUrlWhitelistDesc:
      "Percorsi separati da virgole che saltano la pagina di manutenzione, ad es. /health,/robots. I percorsi devono corrispondere esattamente. /umbraco e /umbraco-signin-oidc (accesso a Umbraco Cloud) sono sempre consentiti.",

    labelIpWhitelist: "Whitelist IP",
    labelIpWhitelistDesc:
      "Indirizzi IP o intervalli CIDR separati da virgole che saltano la pagina di manutenzione, ad es. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL pubblico dello stato",
    labelPublicStatusDesc:
      "Consente a chiunque di leggere lo stato di manutenzione, blocco e blocco totale (e nient'altro) su /umbraco/maintenance/status, per le dashboard di monitoraggio.",
  },
};
