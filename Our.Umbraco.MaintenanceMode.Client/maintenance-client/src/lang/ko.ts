export default {
  maintenance: {
    title: "유지 관리 모드",

    onMsg:
      "사이트가 현재 유지 관리 모드입니다<br /> 방문자는 모든 페이지에서 유지 관리 페이지를 보게 됩니다.",
    frozenMsg:
      "이 사이트의 콘텐츠 및 미디어 업데이트가 현재 동결되었습니다<br /> 아무도 콘텐츠나 미디어를 저장/업데이트하거나 삭제할 수 없습니다.",
    siteLockedMsg:
      "이 사이트는 잠겨 있습니다<br /> 아무도 콘텐츠, 미디어 또는 설정을 저장, 업데이트, 이동 또는 삭제할 수 없습니다.",

    btnModeOn: "유지 관리 모드 켜기",
    btnModeOff: "유지 관리 모드 끄기",

    btnFreezeOn: "콘텐츠/미디어 동결",
    btnFreezeOff: "콘텐츠/미디어 동결 해제",

    btnLockSiteOn: "사이트 잠금",
    btnLockSiteOff: "사이트 잠금 해제",

    btnAdvanced: "고급 옵션",

    webConfigWarn:
      "유지 관리 모드가 appsettings.json에서 활성화되어 있으므로 대시보드에서 켜거나 끌 수 없습니다.",

    labelTemplate: "템플릿 이름",
    labelTemplateDesc: "유지 관리 페이지에 사용할 템플릿입니다.",

    labelUnfreeze: "동결/잠금 제외 사용자",
    labelUnfreezeDesc:
      "콘텐츠가 동결되거나 잠겨 있어도 계속 편집할 수 있는 사용자입니다. 사용자 키, 사용자 이름 또는 이메일을 쉼표로 구분하세요.",

    labelPageTitle: "페이지 제목",
    labelPageTitleDesc: "브라우저에 표시되는 유지 관리 페이지의 제목입니다.",

    labelTitle: "제목",
    labelTitleDesc: "유지 관리 페이지에 표시되는 제목입니다.",

    labelText: "텍스트",
    labelTextDesc: "유지 관리 페이지에 표시되는 텍스트입니다.",

    labelUrlWhitelist: "URL 허용 목록",
    labelUrlWhitelistDesc:
      "유지 관리 페이지를 건너뛰는 경로를 쉼표로 구분하세요(예: /health,/robots). 경로는 정확히 일치해야 합니다. /umbraco와 /umbraco-signin-oidc(Umbraco Cloud 로그인)는 항상 허용됩니다.",

    labelIpWhitelist: "IP 허용 목록",
    labelIpWhitelistDesc:
      "유지 관리 페이지를 건너뛰는 IP 주소 또는 CIDR 범위를 쉼표로 구분하세요(예: 203.0.113.7,10.0.0.0/24).",

    labelPublicStatus: "공개 상태 URL",
    labelPublicStatusDesc:
      "모니터링 대시보드용으로, 누구나 /umbraco/maintenance/status에서 유지 관리, 동결 및 잠금 상태(그 외 정보는 제외)를 읽을 수 있도록 허용합니다.",
  },
};
