export default {
  maintenance: {
    title: "Modo de manutenção",

    onMsg:
      "O site está atualmente em modo de manutenção<br /> Os visitantes verão a página de manutenção em todas as páginas.",
    frozenMsg:
      "As atualizações de conteúdo e mídia neste site estão atualmente congeladas<br /> ninguém pode salvar/atualizar nem excluir conteúdo ou mídia.",
    siteLockedMsg:
      "Este site está bloqueado<br /> ninguém pode salvar, atualizar, mover nem excluir conteúdo, mídia ou configurações.",

    btnModeOn: "Ativar o modo de manutenção",
    btnModeOff: "Desativar o modo de manutenção",

    btnFreezeOn: "Congelar conteúdo/mídia",
    btnFreezeOff: "Descongelar conteúdo/mídia",

    btnLockSiteOn: "Bloquear o site",
    btnLockSiteOff: "Desbloquear o site",

    btnAdvanced: "Opções avançadas",

    webConfigWarn:
      "O modo de manutenção foi ativado em appsettings.json, portanto não é possível ativá-lo nem desativá-lo pelo painel.",

    labelTemplate: "Nome do template",
    labelTemplateDesc: "Template a ser usado na página de manutenção.",

    labelUnfreeze: "Usuários não congelados/desbloqueados",
    labelUnfreezeDesc:
      "Usuários que ainda podem editar quando o conteúdo está congelado ou bloqueado. Chaves de usuário, nomes de usuário ou e-mails separados por vírgulas.",

    labelPageTitle: "Título da página",
    labelPageTitleDesc: "O título da página de manutenção no seu navegador.",

    labelTitle: "Título",
    labelTitleDesc: "O título na página de manutenção.",

    labelText: "Texto",
    labelTextDesc: "O texto na página de manutenção.",

    labelUrlWhitelist: "Lista de permissões de URL",
    labelUrlWhitelistDesc:
      "Caminhos separados por vírgulas que ignoram a página de manutenção, p. ex. /health,/robots. Os caminhos devem corresponder exatamente. /umbraco e /umbraco-signin-oidc (login do Umbraco Cloud) são sempre permitidos.",

    labelIpWhitelist: "Lista de permissões de IP",
    labelIpWhitelistDesc:
      "Endereços IP ou intervalos CIDR separados por vírgulas que ignoram a página de manutenção, p. ex. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL de status público",
    labelPublicStatusDesc:
      "Permite que qualquer pessoa leia o estado de manutenção, congelamento e bloqueio (e nada mais) em /umbraco/maintenance/status, para painéis de monitoramento.",
  },
};
