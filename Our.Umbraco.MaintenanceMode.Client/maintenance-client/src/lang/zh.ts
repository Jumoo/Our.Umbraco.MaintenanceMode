export default {
  maintenance: {
    title: "维护模式",

    onMsg:
      "网站当前处于维护模式<br /> 访问者在所有页面上都将看到维护页面。",
    frozenMsg:
      "此网站的内容和媒体更新当前已冻结<br /> 任何人都无法保存/更新或删除内容或媒体。",
    siteLockedMsg:
      "此网站已锁定<br /> 任何人都无法保存、更新、移动或删除内容、媒体或设置。",

    btnModeOn: "开启维护模式",
    btnModeOff: "关闭维护模式",

    btnFreezeOn: "冻结内容/媒体",
    btnFreezeOff: "解冻内容/媒体",

    btnLockSiteOn: "锁定网站",
    btnLockSiteOff: "解锁网站",

    btnAdvanced: "高级选项",

    webConfigWarn:
      "维护模式已在 appsettings.json 中启用，因此无法通过仪表板开启或关闭。",

    labelTemplate: "模板名称",
    labelTemplateDesc: "维护页面所使用的模板。",

    labelUnfreeze: "不受冻结/锁定限制的用户",
    labelUnfreezeDesc:
      "在内容被冻结或锁定时仍可编辑的用户。使用逗号分隔用户密钥、用户名或电子邮件。",

    labelPageTitle: "页面标题",
    labelPageTitleDesc: "浏览器中显示的维护页面标题。",

    labelTitle: "标题",
    labelTitleDesc: "维护页面上的标题。",

    labelText: "文本",
    labelTextDesc: "维护页面上的文本。",

    labelUrlWhitelist: "URL 白名单",
    labelUrlWhitelistDesc:
      "跳过维护页面的路径，以逗号分隔，例如 /health,/robots。路径必须完全匹配。/umbraco 和 /umbraco-signin-oidc（Umbraco Cloud 登录）始终允许访问。",

    labelIpWhitelist: "IP 白名单",
    labelIpWhitelistDesc:
      "跳过维护页面的 IP 地址或 CIDR 范围，以逗号分隔，例如 203.0.113.7,10.0.0.0/24。",

    labelPublicStatus: "公开状态 URL",
    labelPublicStatusDesc:
      "允许任何人在 /umbraco/maintenance/status 读取维护、冻结和锁定状态（不包含其他任何信息），用于监控仪表板。",
  },
};
