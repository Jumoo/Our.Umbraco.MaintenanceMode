export default {
  maintenance: {
    title: "Režim údržby",

    onMsg:
      "Web je aktuálně v režimu údržby<br /> Návštěvníci uvidí na všech stránkách stránku údržby.",
    frozenMsg:
      "Aktualizace obsahu a médií na tomto webu jsou aktuálně zmrazeny<br /> nikdo nemůže ukládat/aktualizovat ani mazat obsah nebo média.",
    siteLockedMsg:
      "Tento web je uzamčen<br /> nikdo nemůže ukládat, aktualizovat, přesouvat ani mazat obsah, média nebo nastavení.",

    btnModeOn: "Zapnout režim údržby",
    btnModeOff: "Vypnout režim údržby",

    btnFreezeOn: "Zmrazit obsah/média",
    btnFreezeOff: "Rozmrazit obsah/média",

    btnLockSiteOn: "Uzamknout web",
    btnLockSiteOff: "Odemknout web",

    btnAdvanced: "Pokročilé možnosti",

    webConfigWarn:
      "Režim údržby byl povolen v appsettings.json, proto jej nelze zapnout ani vypnout z dashboardu.",

    labelTemplate: "Název šablony",
    labelTemplateDesc: "Šablona, která se použije na stránce údržby.",

    labelUnfreeze: "Nezmrazení/neuzamčení uživatelé",
    labelUnfreezeDesc:
      "Uživatelé, kteří mohou stále upravovat, když je obsah zmrazen nebo uzamčen. Klíče uživatelů, uživatelská jména nebo e-maily oddělené čárkami.",

    labelPageTitle: "Titulek stránky",
    labelPageTitleDesc: "Titulek stránky údržby v prohlížeči.",

    labelTitle: "Nadpis",
    labelTitleDesc: "Nadpis na stránce údržby.",

    labelText: "Text",
    labelTextDesc: "Text na stránce údržby.",

    labelUrlWhitelist: "Povolené adresy URL",
    labelUrlWhitelistDesc:
      "Cesty oddělené čárkami, které přeskočí stránku údržby, např. /health,/robots. Cesty se musí shodovat přesně. /umbraco a /umbraco-signin-oidc (přihlášení do Umbraco Cloud) jsou povoleny vždy.",

    labelIpWhitelist: "Povolené IP adresy",
    labelIpWhitelistDesc:
      "IP adresy nebo rozsahy CIDR oddělené čárkami, které přeskočí stránku údržby, např. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "Veřejná adresa stavu",
    labelPublicStatusDesc:
      "Umožní komukoli číst stav údržby, zmrazení a uzamčení (a nic dalšího) na /umbraco/maintenance/status, například pro monitorovací dashboardy.",
  },
};
