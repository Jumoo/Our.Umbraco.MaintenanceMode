const localizations: Array<UmbExtensionManifest> = [
    {
        type: 'localization',
        alias: 'time.lang.en',
        name: 'English',
        weight: 0,
        meta: {
            culture: 'en'
        },
        js: () => import('./en')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.ar',
        name: 'Arabic',
        weight: 0,
        meta: {
            culture: 'ar'
        },
        js: () => import('./ar')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.bs',
        name: 'Bosnian',
        weight: 0,
        meta: {
            culture: 'bs'
        },
        js: () => import('./bs')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.cs',
        name: 'Czech',
        weight: 0,
        meta: {
            culture: 'cs'
        },
        js: () => import('./cs')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.cy',
        name: 'Welsh',
        weight: 0,
        meta: {
            culture: 'cy'
        },
        js: () => import('./cy')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.da',
        name: 'Danish',
        weight: 0,
        meta: {
            culture: 'da'
        },
        js: () => import('./da')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.de',
        name: 'German',
        weight: 0,
        meta: {
            culture: 'de'
        },
        js: () => import('./de')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.es',
        name: 'Spanish',
        weight: 0,
        meta: {
            culture: 'es'
        },
        js: () => import('./es')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.fr',
        name: 'French',
        weight: 0,
        meta: {
            culture: 'fr'
        },
        js: () => import('./fr')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.he',
        name: 'Hebrew',
        weight: 0,
        meta: {
            culture: 'he'
        },
        js: () => import('./he')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.hr',
        name: 'Croatian',
        weight: 0,
        meta: {
            culture: 'hr'
        },
        js: () => import('./hr')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.it',
        name: 'Italian',
        weight: 0,
        meta: {
            culture: 'it'
        },
        js: () => import('./it')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.ja',
        name: 'Japanese',
        weight: 0,
        meta: {
            culture: 'ja'
        },
        js: () => import('./ja')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.ko',
        name: 'Korean',
        weight: 0,
        meta: {
            culture: 'ko'
        },
        js: () => import('./ko')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.nb',
        name: 'Norwegian Bokmål',
        weight: 0,
        meta: {
            culture: 'nb'
        },
        js: () => import('./nb')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.nl',
        name: 'Dutch',
        weight: 0,
        meta: {
            culture: 'nl'
        },
        js: () => import('./nl')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.pl',
        name: 'Polish',
        weight: 0,
        meta: {
            culture: 'pl'
        },
        js: () => import('./pl')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.pt',
        name: 'Portuguese',
        weight: 0,
        meta: {
            culture: 'pt'
        },
        js: () => import('./pt')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.pt-br',
        name: 'Portuguese (Brazil)',
        weight: 0,
        meta: {
            culture: 'pt-br'
        },
        js: () => import('./pt-br')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.ro',
        name: 'Romanian',
        weight: 0,
        meta: {
            culture: 'ro'
        },
        js: () => import('./ro')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.ru',
        name: 'Russian',
        weight: 0,
        meta: {
            culture: 'ru'
        },
        js: () => import('./ru')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.sv',
        name: 'Swedish',
        weight: 0,
        meta: {
            culture: 'sv'
        },
        js: () => import('./sv')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.tr',
        name: 'Turkish',
        weight: 0,
        meta: {
            culture: 'tr'
        },
        js: () => import('./tr')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.uk',
        name: 'Ukrainian',
        weight: 0,
        meta: {
            culture: 'uk'
        },
        js: () => import('./uk')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.vi',
        name: 'Vietnamese',
        weight: 0,
        meta: {
            culture: 'vi'
        },
        js: () => import('./vi')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.zh',
        name: 'Chinese',
        weight: 0,
        meta: {
            culture: 'zh'
        },
        js: () => import('./zh')
    },
    {
        type: 'localization',
        alias: 'maintenance.lang.zh-tw',
        name: 'Chinese (Taiwan)',
        weight: 0,
        meta: {
            culture: 'zh-tw'
        },
        js: () => import('./zh-tw')
    },
];

export const manifests = [...localizations];
