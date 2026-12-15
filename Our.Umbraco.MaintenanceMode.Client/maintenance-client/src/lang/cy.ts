export default {
  maintenance: {
    title: "Modd Cynnal a Chadw",

    onMsg:
      "Mae'r wefan ym modd cynnal a chadw ar hyn o bryd<br /> Bydd ymwelwyr yn gweld y dudalen cynnal a chadw ar bob tudalen.",
    frozenMsg:
      "Mae diweddariadau Cynnwys a Chyfryngau ar y wefan hon wedi'u rhewi ar hyn o bryd<br /> ni all unrhyw un gadw/diweddaru na dileu cynnwys na chyfryngau.",
    siteLockedMsg:
      "Mae'r wefan hon wedi'i chloi<br /> ni all unrhyw un gadw, diweddaru, symud na dileu cynnwys, cyfryngau na gosodiadau.",

    btnModeOn: "Troi modd cynnal a chadw ymlaen",
    btnModeOff: "Troi modd cynnal a chadw i ffwrdd",

    btnFreezeOn: "Rhewi Cynnwys/Cyfryngau",
    btnFreezeOff: "Dadrewi Cynnwys/Cyfryngau",

    btnLockSiteOn: "Cloi'r Wefan",
    btnLockSiteOff: "Datgloi'r Wefan",

    btnAdvanced: "Dewisiadau uwch",

    webConfigWarn:
      "Mae Modd Cynnal a Chadw wedi'i alluogi yn appsettings.json, felly ni allwch ei droi ymlaen nac i ffwrdd drwy'r dangosfwrdd.",

    labelTemplate: "Enw'r Templed",
    labelTemplateDesc: "Y templed i'w ddefnyddio ar y dudalen cynnal a chadw.",

    labelUnfreeze: "Defnyddwyr heb eu rhewi/cloi",
    labelUnfreezeDesc:
      "Defnyddwyr sy'n dal i allu golygu pan fo'r cynnwys wedi'i rewi neu ei gloi. Allweddi defnyddwyr, enwau defnyddwyr neu gyfeiriadau e-bost wedi'u gwahanu gan atalnodau.",

    labelPageTitle: "Teitl y dudalen",
    labelPageTitleDesc: "Teitl y dudalen cynnal a chadw yn eich porwr.",

    labelTitle: "Teitl",
    labelTitleDesc: "Y teitl ar y dudalen cynnal a chadw.",

    labelText: "Testun",
    labelTextDesc: "Y testun ar y dudalen cynnal a chadw.",

    labelUrlWhitelist: "Rhestr Wen URLau",
    labelUrlWhitelistDesc:
      "Llwybrau wedi'u gwahanu gan atalnodau sy'n hepgor y dudalen cynnal a chadw, e.e. /health,/robots. Rhaid i lwybrau gyfateb yn union. Caniateir /umbraco a /umbraco-signin-oidc (mewngofnodi Umbraco Cloud) bob amser.",

    labelIpWhitelist: "Rhestr Wen IP",
    labelIpWhitelistDesc:
      "Cyfeiriadau IP neu ystodau CIDR wedi'u gwahanu gan atalnodau sy'n hepgor y dudalen cynnal a chadw, e.e. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL statws cyhoeddus",
    labelPublicStatusDesc:
      "Caniatáu i unrhyw un ddarllen y cyflwr cynnal a chadw, rhewi a chloi (a dim byd arall) yn /umbraco/maintenance/status, ar gyfer dangosfyrddau monitro.",
  },
};
