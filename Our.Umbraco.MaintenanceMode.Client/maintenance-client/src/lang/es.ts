export default {
  maintenance: {
    title: "Modo de mantenimiento",

    onMsg:
      "El sitio está actualmente en modo de mantenimiento<br /> Los visitantes verán la página de mantenimiento en todas las páginas.",
    frozenMsg:
      "Las actualizaciones de contenido y multimedia de este sitio están congeladas actualmente<br /> nadie puede guardar, actualizar ni eliminar contenido o multimedia.",
    siteLockedMsg:
      "Este sitio está bloqueado<br /> nadie puede guardar, actualizar, mover ni eliminar contenido, multimedia o ajustes.",

    btnModeOn: "Activar el modo de mantenimiento",
    btnModeOff: "Desactivar el modo de mantenimiento",

    btnFreezeOn: "Congelar contenido/multimedia",
    btnFreezeOff: "Descongelar contenido/multimedia",

    btnLockSiteOn: "Bloquear el sitio",
    btnLockSiteOff: "Desbloquear el sitio",

    btnAdvanced: "Opciones avanzadas",

    webConfigWarn:
      "El modo de mantenimiento se ha activado en appsettings.json, por lo que no puede activarse ni desactivarse desde el panel.",

    labelTemplate: "Nombre de la plantilla",
    labelTemplateDesc: "Plantilla que se usará en la página de mantenimiento.",

    labelUnfreeze: "Usuarios no congelados/desbloqueados",
    labelUnfreezeDesc:
      "Usuarios que pueden seguir editando cuando el contenido está congelado o bloqueado. Claves de usuario, nombres de usuario o correos electrónicos separados por comas.",

    labelPageTitle: "Título de la página",
    labelPageTitleDesc: "El título de la página de mantenimiento en su navegador.",

    labelTitle: "Título",
    labelTitleDesc: "El título que aparece en la página de mantenimiento.",

    labelText: "Texto",
    labelTextDesc: "El texto que aparece en la página de mantenimiento.",

    labelUrlWhitelist: "Lista blanca de URL",
    labelUrlWhitelistDesc:
      "Rutas separadas por comas que omiten la página de mantenimiento, p. ej. /health,/robots. Las rutas deben coincidir exactamente. /umbraco y /umbraco-signin-oidc (inicio de sesión de Umbraco Cloud) siempre están permitidas.",

    labelIpWhitelist: "Lista blanca de IP",
    labelIpWhitelistDesc:
      "Direcciones IP o rangos CIDR separados por comas que omiten la página de mantenimiento, p. ej. 203.0.113.7,10.0.0.0/24.",

    labelPublicStatus: "URL de estado público",
    labelPublicStatusDesc:
      "Permite que cualquiera lea el estado de mantenimiento, congelación y bloqueo (y nada más) en /umbraco/maintenance/status, para paneles de supervisión.",
  },
};
