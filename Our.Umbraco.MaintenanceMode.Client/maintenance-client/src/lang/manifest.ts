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
];

export const manifests = [...localizations];