export default {
  maintenance: {
    title: "メンテナンスモード",

    onMsg:
      "サイトは現在メンテナンスモードです<br /> 訪問者にはすべてのページでメンテナンスページが表示されます。",
    frozenMsg:
      "このサイトのコンテンツとメディアの更新は現在凍結されています<br /> コンテンツやメディアの保存・更新・削除はできません。",
    siteLockedMsg:
      "このサイトはロックされています<br /> コンテンツ、メディア、設定の保存、更新、移動、削除はできません。",

    btnModeOn: "メンテナンスモードをオンにする",
    btnModeOff: "メンテナンスモードをオフにする",

    btnFreezeOn: "コンテンツ/メディアを凍結",
    btnFreezeOff: "コンテンツ/メディアの凍結を解除",

    btnLockSiteOn: "サイトをロック",
    btnLockSiteOff: "サイトのロックを解除",

    btnAdvanced: "詳細オプション",

    webConfigWarn:
      "メンテナンスモードは appsettings.json で有効になっているため、ダッシュボードからオン/オフを切り替えることはできません。",

    labelTemplate: "テンプレート名",
    labelTemplateDesc: "メンテナンスページで使用するテンプレート。",

    labelUnfreeze: "凍結/ロックの対象外ユーザー",
    labelUnfreezeDesc:
      "コンテンツが凍結またはロックされていても編集できるユーザー。ユーザーキー、ユーザー名、またはメールアドレスをカンマ区切りで指定します。",

    labelPageTitle: "ページタイトル",
    labelPageTitleDesc: "ブラウザーに表示されるメンテナンスページのタイトル。",

    labelTitle: "タイトル",
    labelTitleDesc: "メンテナンスページに表示されるタイトル。",

    labelText: "テキスト",
    labelTextDesc: "メンテナンスページに表示されるテキスト。",

    labelUrlWhitelist: "URL ホワイトリスト",
    labelUrlWhitelistDesc:
      "メンテナンスページをスキップするパスをカンマ区切りで指定します（例: /health,/robots）。パスは完全に一致する必要があります。/umbraco と /umbraco-signin-oidc（Umbraco Cloud ログイン）は常に許可されます。",

    labelIpWhitelist: "IP ホワイトリスト",
    labelIpWhitelistDesc:
      "メンテナンスページをスキップする IP アドレスまたは CIDR 範囲をカンマ区切りで指定します（例: 203.0.113.7,10.0.0.0/24）。",

    labelPublicStatus: "公開ステータス URL",
    labelPublicStatusDesc:
      "監視ダッシュボード向けに、/umbraco/maintenance/status でメンテナンス、凍結、ロックの状態（それ以外は含みません）を誰でも読み取れるようにします。",
  },
};
