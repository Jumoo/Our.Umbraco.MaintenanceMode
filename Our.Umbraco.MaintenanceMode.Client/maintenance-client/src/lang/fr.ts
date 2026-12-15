export default {
  maintenance: {
    title: "Mode maintenance",

    onMsg:
      "Le site est actuellement en mode maintenance<br /> Les visiteurs verront la page de maintenance sur toutes les pages.",
    frozenMsg:
      "Les mises à jour du contenu et des médias de ce site sont actuellement gelées<br /> personne ne peut enregistrer, mettre à jour ou supprimer du contenu ou des médias.",
    siteLockedMsg:
      "Ce site est verrouillé<br /> personne ne peut enregistrer, mettre à jour, déplacer ou supprimer du contenu, des médias ou des paramètres.",

    btnModeOn: "Activer le mode maintenance",
    btnModeOff: "Désactiver le mode maintenance",

    btnFreezeOn: "Geler le contenu/les médias",
    btnFreezeOff: "Dégeler le contenu/les médias",

    btnLockSiteOn: "Verrouiller le site",
    btnLockSiteOff: "Déverrouiller le site",

    btnAdvanced: "Options avancées",

    webConfigWarn:
      "Le mode maintenance a été activé dans appsettings.json, vous ne pouvez donc pas l'activer ou le désactiver depuis le tableau de bord.",

    labelTemplate: "Nom du modèle",
    labelTemplateDesc: "Modèle à utiliser sur la page de maintenance.",

    labelUnfreeze: "Utilisateurs non gelés/déverrouillés",
    labelUnfreezeDesc:
      "Utilisateurs pouvant toujours modifier lorsque le contenu est gelé ou verrouillé. Clés d'utilisateur, noms d'utilisateur ou e-mails séparés par des virgules.",

    labelPageTitle: "Titre de la page",
    labelPageTitleDesc: "Le titre de la page de maintenance dans votre navigateur.",

    labelTitle: "Titre",
    labelTitleDesc: "Le titre affiché sur la page de maintenance.",

    labelText: "Texte",
    labelTextDesc: "Le texte affiché sur la page de maintenance.",

    labelUrlWhitelist: "Liste blanche d'URL",
    labelUrlWhitelistDesc:
      "Chemins séparés par des virgules qui contournent la page de maintenance, p. ex. /health,/robots. Les chemins doivent correspondre exactement. /umbraco et /umbraco-signin-oidc (connexion à Umbraco Cloud) sont toujours autorisés.",

    labelIpWhitelist: "Liste blanche d'IP",
    labelIpWhitelistDesc:
      "Adresses IP ou plages CIDR séparées par des virgules qui contournent la page de maintenance, p. ex. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL d'état public",
    labelPublicStatusDesc:
      "Autorise n'importe qui à lire l'état de maintenance, de gel et de verrouillage (et rien d'autre) sur /umbraco/maintenance/status, pour les tableaux de bord de supervision.",
  },
};
