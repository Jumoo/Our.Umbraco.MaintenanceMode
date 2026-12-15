export default {
  maintenance: {
    title: "Tryb konserwacji",

    onMsg:
      "Witryna jest obecnie w trybie konserwacji<br /> Odwiedzający zobaczą stronę konserwacji na wszystkich stronach.",
    frozenMsg:
      "Aktualizacje treści i multimediów w tej witrynie są obecnie zamrożone<br /> nikt nie może zapisywać/aktualizować ani usuwać treści lub multimediów.",
    siteLockedMsg:
      "Ta witryna jest zablokowana<br /> nikt nie może zapisywać, aktualizować, przenosić ani usuwać treści, multimediów ani ustawień.",

    btnModeOn: "Włącz tryb konserwacji",
    btnModeOff: "Wyłącz tryb konserwacji",

    btnFreezeOn: "Zamroź treści/multimedia",
    btnFreezeOff: "Odmroź treści/multimedia",

    btnLockSiteOn: "Zablokuj witrynę",
    btnLockSiteOff: "Odblokuj witrynę",

    btnAdvanced: "Opcje zaawansowane",

    webConfigWarn:
      "Tryb konserwacji został włączony w appsettings.json, więc nie można go włączyć ani wyłączyć z poziomu pulpitu.",

    labelTemplate: "Nazwa szablonu",
    labelTemplateDesc: "Szablon używany na stronie konserwacji.",

    labelUnfreeze: "Użytkownicy niezamrożeni/odblokowani",
    labelUnfreezeDesc:
      "Użytkownicy, którzy nadal mogą edytować, gdy treści są zamrożone lub zablokowane. Klucze użytkowników, nazwy użytkowników lub adresy e-mail oddzielone przecinkami.",

    labelPageTitle: "Tytuł strony",
    labelPageTitleDesc: "Tytuł strony konserwacji w przeglądarce.",

    labelTitle: "Tytuł",
    labelTitleDesc: "Tytuł na stronie konserwacji.",

    labelText: "Tekst",
    labelTextDesc: "Tekst na stronie konserwacji.",

    labelUrlWhitelist: "Biała lista adresów URL",
    labelUrlWhitelistDesc:
      "Ścieżki oddzielone przecinkami, które pomijają stronę konserwacji, np. /health,/robots. Ścieżki muszą być dokładnie zgodne. /umbraco i /umbraco-signin-oidc (logowanie do Umbraco Cloud) są zawsze dozwolone.",

    labelIpWhitelist: "Biała lista adresów IP",
    labelIpWhitelistDesc:
      "Adresy IP lub zakresy CIDR oddzielone przecinkami, które pomijają stronę konserwacji, np. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Publiczny adres URL statusu",
    labelPublicStatusDesc:
      "Pozwala każdemu odczytać stan konserwacji, zamrożenia i blokady (i nic więcej) pod adresem /umbraco/maintenance/status, na potrzeby pulpitów monitorowania.",
  },
};
