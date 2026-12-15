export default {
  maintenance: {
    title: "維護模式",

    onMsg:
      "網站目前處於維護模式<br /> 訪客在所有頁面上都會看到維護頁面。",
    frozenMsg:
      "此網站的內容和媒體更新目前已凍結<br /> 任何人都無法儲存/更新或刪除內容或媒體。",
    siteLockedMsg:
      "此網站已鎖定<br /> 任何人都無法儲存、更新、移動或刪除內容、媒體或設定。",

    btnModeOn: "開啟維護模式",
    btnModeOff: "關閉維護模式",

    btnFreezeOn: "凍結內容/媒體",
    btnFreezeOff: "解凍內容/媒體",

    btnLockSiteOn: "鎖定網站",
    btnLockSiteOff: "解鎖網站",

    btnAdvanced: "進階選項",

    webConfigWarn:
      "維護模式已在 appsettings.json 中啟用，因此無法透過儀表板開啟或關閉。",

    labelTemplate: "範本名稱",
    labelTemplateDesc: "維護頁面所使用的範本。",

    labelUnfreeze: "不受凍結/鎖定限制的使用者",
    labelUnfreezeDesc:
      "在內容被凍結或鎖定時仍可編輯的使用者。以逗號分隔使用者金鑰、使用者名稱或電子郵件。",

    labelPageTitle: "頁面標題",
    labelPageTitleDesc: "瀏覽器中顯示的維護頁面標題。",

    labelTitle: "標題",
    labelTitleDesc: "維護頁面上的標題。",

    labelText: "文字",
    labelTextDesc: "維護頁面上的文字。",

    labelUrlWhitelist: "URL 白名單",
    labelUrlWhitelistDesc:
      "略過維護頁面的路徑，以逗號分隔，例如 /health,/robots。路徑必須完全相符。/umbraco 和 /umbraco-signin-oidc（Umbraco Cloud 登入）一律允許存取。",

    labelIpWhitelist: "IP 白名單",
    labelIpWhitelistDesc:
      "略過維護頁面的 IP 位址或 CIDR 範圍，以逗號分隔，例如 203.0.113.7,10.0.0.0/24。",

    labelPublicStatus: "公開狀態 URL",
    labelPublicStatusDesc:
      "允許任何人在 /umbraco/maintenance/status 讀取維護、凍結和鎖定狀態（不包含其他任何資訊），用於監控儀表板。",
  },
};
