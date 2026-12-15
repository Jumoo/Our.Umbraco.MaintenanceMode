export default {
  maintenance: {
    title: "Mod de mentenanță",

    onMsg:
      "Site-ul este momentan în mod de mentenanță<br /> Vizitatorii vor vedea pagina de mentenanță pe toate paginile.",
    frozenMsg:
      "Actualizările de conținut și media de pe acest site sunt momentan înghețate<br /> nimeni nu poate salva/actualiza sau șterge conținut ori media.",
    siteLockedMsg:
      "Acest site este blocat<br /> nimeni nu poate salva, actualiza, muta sau șterge conținut, media sau setări.",

    btnModeOn: "Activează modul de mentenanță",
    btnModeOff: "Dezactivează modul de mentenanță",

    btnFreezeOn: "Îngheață conținutul/media",
    btnFreezeOff: "Dezgheață conținutul/media",

    btnLockSiteOn: "Blochează site-ul",
    btnLockSiteOff: "Deblochează site-ul",

    btnAdvanced: "Opțiuni avansate",

    webConfigWarn:
      "Modul de mentenanță a fost activat în appsettings.json, deci nu îl puteți activa sau dezactiva din panoul de control.",

    labelTemplate: "Numele șablonului",
    labelTemplateDesc: "Șablonul care va fi folosit pe pagina de mentenanță.",

    labelUnfreeze: "Utilizatori neînghețați/deblocați",
    labelUnfreezeDesc:
      "Utilizatori care pot edita în continuare când conținutul este înghețat sau blocat. Chei de utilizator, nume de utilizator sau adrese de e-mail, separate prin virgule.",

    labelPageTitle: "Titlul paginii",
    labelPageTitleDesc: "Titlul paginii de mentenanță în browserul dvs.",

    labelTitle: "Titlu",
    labelTitleDesc: "Titlul de pe pagina de mentenanță.",

    labelText: "Text",
    labelTextDesc: "Textul de pe pagina de mentenanță.",

    labelUrlWhitelist: "Listă albă de URL-uri",
    labelUrlWhitelistDesc:
      "Căi separate prin virgule care ocolesc pagina de mentenanță, de ex. /health,/robots. Căile trebuie să se potrivească exact. /umbraco și /umbraco-signin-oidc (autentificarea Umbraco Cloud) sunt întotdeauna permise.",

    labelIpWhitelist: "Listă albă de adrese IP",
    labelIpWhitelistDesc:
      "Adrese IP sau intervale CIDR separate prin virgule care ocolesc pagina de mentenanță, de ex. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL public de stare",
    labelPublicStatusDesc:
      "Permite oricui să citească starea de mentenanță, înghețare și blocare (și nimic altceva) la /umbraco/maintenance/status, pentru panourile de monitorizare.",
  },
};
