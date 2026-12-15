export default {
  maintenance: {
    title: "Modo de manutenção",

    onMsg:
      "O site está atualmente em modo de manutenção<br /> Os visitantes verão a página de manutenção em todas as páginas.",
    frozenMsg:
      "As atualizações de conteúdo e multimédia neste site estão atualmente congeladas<br /> ninguém pode guardar/atualizar nem eliminar conteúdo ou multimédia.",
    siteLockedMsg:
      "Este site está bloqueado<br /> ninguém pode guardar, atualizar, mover nem eliminar conteúdo, multimédia ou definições.",

    btnModeOn: "Ativar o modo de manutenção",
    btnModeOff: "Desativar o modo de manutenção",

    btnFreezeOn: "Congelar conteúdo/multimédia",
    btnFreezeOff: "Descongelar conteúdo/multimédia",

    btnLockSiteOn: "Bloquear o site",
    btnLockSiteOff: "Desbloquear o site",

    btnAdvanced: "Opções avançadas",

    webConfigWarn:
      "O modo de manutenção foi ativado em appsettings.json, pelo que não pode ser ativado nem desativado através do dashboard.",

    labelTemplate: "Nome do modelo",
    labelTemplateDesc: "Modelo a utilizar na página de manutenção.",

    labelUnfreeze: "Utilizadores não congelados/desbloqueados",
    labelUnfreezeDesc:
      "Utilizadores que podem continuar a editar quando o conteúdo está congelado ou bloqueado. Chaves de utilizador, nomes de utilizador ou e-mails separados por vírgulas.",

    labelPageTitle: "Título da página",
    labelPageTitleDesc: "O título da página de manutenção no seu navegador.",

    labelTitle: "Título",
    labelTitleDesc: "O título na página de manutenção.",

    labelText: "Texto",
    labelTextDesc: "O texto na página de manutenção.",

    labelUrlWhitelist: "Lista de permissões de URL",
    labelUrlWhitelistDesc:
      "Caminhos separados por vírgulas que ignoram a página de manutenção, p. ex. /health,/robots. Os caminhos têm de corresponder exatamente. /umbraco e /umbraco-signin-oidc (início de sessão do Umbraco Cloud) são sempre permitidos.",

    labelIpWhitelist: "Lista de permissões de IP",
    labelIpWhitelistDesc:
      "Endereços IP ou intervalos CIDR separados por vírgulas que ignoram a página de manutenção, p. ex. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL de estado público",
    labelPublicStatusDesc:
      "Permite que qualquer pessoa leia o estado de manutenção, congelamento e bloqueio (e nada mais) em /umbraco/maintenance/status, para dashboards de monitorização.",
  },
};
