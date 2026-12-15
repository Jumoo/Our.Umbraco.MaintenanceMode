# Changelog

Notable changes to `Our.Umbraco.MaintenanceMode`. Earlier releases were not tracked in this file;
entries start from here.

## Unreleased

## [19.0.1] - 2026-12-15

Includes everything in 17.3.3.

### Changed

- The dashboard API now requires access to the Content section, the section the dashboard lives
  in. Before, any backoffice user could call it.

### Fixed

- The dashboard's text shows in every backoffice language. English is now registered as `en`,
  which Umbraco uses as the fallback, so users on other languages no longer see raw keys.
- Saving dashboard settings with an empty URL whitelist no longer breaks front-end pages.
  Empty settings values are stored as empty rather than missing.
- IP whitelist entries are compared as addresses: IPv6 entries now match, and an IPv6 client is
  no longer compared against IPv4 entries by its last 32 bits.
- With file system storage, the state file is replaced in one step, so a crash mid-save can't
  leave the site without its saved state. Two changes made at the same moment no longer
  overwrite each other.

## [19.0.0] - 2026-12-10

First stable release for Umbraco 19. Includes everything in 18.2.4. Use the 18.x releases on
Umbraco 18.

### Changed

- Targets .NET 11 and Umbraco 19.0.0.
- The backoffice dashboard is built against `@umbraco-cms/backoffice` 19.0.0.
- Includes the 19.0.0-rc2 fix for saving state and settings reliably when `StorageMode` is
  `Database`.

## [19.0.0-rc2] - 2026-11-23

Release candidate for Umbraco 19, still built against Umbraco 19.0.0-rc1.

### Fixed

- Turning maintenance mode, content freeze or the site lock on or off, and saving the dashboard
  settings, now save reliably when `StorageMode` is `Database`. If a save does fail, it is logged
  as an error and reported back to the dashboard, and the site keeps its previous state rather
  than acting on a change that was never stored.

## [19.0.0-rc1] - 2026-11-12

Release candidate for Umbraco 19.

### Changed

- Built against Umbraco 19.0.0-rc1. The backoffice dashboard is still built against
  `@umbraco-cms/backoffice` 19.0.0-beta1.

## [19.0.0-beta01] - 2026-11-10

First build for Umbraco 19, a prerelease against Umbraco 19.0.0-beta1.

### Changed

- Targets .NET 11 and Umbraco 19.0.0-beta1, and the backoffice dashboard is built against
  `@umbraco-cms/backoffice` 19.0.0-beta1. Use the 18.x releases on Umbraco 18.
- The cache-busting version on the backoffice entry point is updated for Umbraco 19, so browsers
  that cached the 18.x client pick up the new one after an upgrade.

## [18.2.4] - 2026-11-23

### Fixed

- Turning maintenance mode, content freeze or the site lock on or off, and saving the dashboard
  settings, now save reliably when `StorageMode` is `Database`. If a save does fail, it is logged
  as an error and reported back to the dashboard, and the site keeps its previous state rather
  than acting on a change that was never stored.

## [18.2.3] - 2026-11-16

### Fixed

- Elements in the backoffice Library section can no longer be saved, published, unpublished,
  copied, moved, trashed or deleted while content is frozen or the site is locked. Only content
  and media were blocked before; Elements now follow the same rules as content, including the
  "Unfrozen/unlocked users" list.

## [18.2.2] - 2026-11-09

### Fixed

- Users listed under "Unfrozen/unlocked users" can edit again while content is frozen or the site
  is locked. The backoffice only shows user keys, so the integer id it matched against couldn't be
  found, and the editor wasn't reliably identified. The current user now comes from Umbraco's own
  authentication, and the list accepts user ids, keys, usernames or emails, comma separated.

### Changed

- `IMaintenanceModeService` gains `AllowBackofficeUserThrough(IUser)`, and
  `IBackofficeUserAccessor` gains `CurrentUser`. Only code that implements these interfaces
  itself needs updating.
- The backoffice dashboard authenticates through Umbraco's `configureClient()`, which also adds
  Umbraco's 401 retry and error notifications. The API's swagger document now marks every
  operation as needing back office auth.
- The cache-busting version on the backoffice entry point is updated, so browsers pick up the new
  client after an upgrade.

## [18.2.1] - 2026-10-31

### Fixed

- The backoffice client registers as a `backofficeEntryPoint` instead of the deprecated
  `entryPoint`, so the deprecation warning no longer shows in the browser console on every
  backoffice load.
- The cache-busting version on the backoffice entry point is updated, so browsers pick up the new
  client after an upgrade.

### Security

- The dashboard's toggle endpoints (`ToggleMode`, `ToggleFrozen`, `ToggleSiteLock`, `ToggleAccess`)
  changed state on a GET. They are now PUTs that take a JSON body, so a link or an image tag can't
  trigger them for a logged in user.
- Line breaks are stripped from the request path before it is written to the debug log.

## [18.2.0] - 2026-10-26

### Added

- Opt-in anonymous status url, `/umbraco/maintenance/status`, returning only
  `isInMaintenanceMode`, `isContentFrozen` and `isSiteLocked` for monitoring dashboards. Turned on
  with the new **Public status url** option in the dashboard's advanced settings (#66).
- Documentation for the Url and IP whitelists, and for Umbraco Cloud's `/umbraco-signin-oidc` login
  callback. The dashboard descriptions now say both whitelists are comma-separated (#76).

### Fixed

- The unfreeze option's description showed a raw localization key, and the toggle repeated its
  label.

### Changed

- `IPNetwork2` updated from 4.3.0 to 5.0.1 (#115). IP whitelist matching behaves the same.
- Backoffice client dependency updates (vite).

## [18.1.1] - 2026-10-13

### Fixed

- The Maintenance Mode dashboard label is now consistent with other backoffice dashboard
  labels (#79).

### Changed

- Backoffice client dependencies updated: `lit` 3.3, `typescript` 5.9 and `vite` 8 (#105,
  #106, #108).
- Dependabot no longer bumps `@hey-api/*` on its own or moves `typescript` to v6+, since both
  have to line up with `@umbraco-cms/backoffice` (#104).
- CI builds and packs the Core and Client projects explicitly and pushes them as their own
  NuGet packages alongside the main package (#89, #92).

### Repository (#81)

- Repository standards: `LICENSE`, `CHANGELOG.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`,
  `.editorconfig`, `global.json`, `Directory.Build.props`, `GitVersion.yml`, dependabot, and
  issue and PR templates.
- CI workflows — PR build, package build, release, and CodeQL. The package build runs the
  backoffice client build before packing, so the produced package actually contains the
  `App_Plugins` assets.
- Releases publish to NuGet from a `v{version}` tag pushed on a release branch, gated behind
  the `nuget` GitHub environment and authenticated with trusted publishing (OIDC) rather than
  a stored API key.
- `packages.lock.json` for the shipped projects, so a transitive dependency update can't
  change a build without a commit.

## [18.1.0] - 2026-07-21

### Added

- Lock site: freezes all backoffice editing, not just content and media, with an optional
  `MaintenanceMode:LockPassword` required to unlock (#80).
- Locking and unlocking the site writes a log entry naming the backoffice user who did it.
- Changes to the `MaintenanceMode` appsettings section are picked up without restarting the
  site.

[Unreleased]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v19.0.0-beta01...HEAD
[19.0.0-beta01]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.2.2...v19.0.0-beta01
[18.2.3]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.2.2...v18.2.3
[18.2.2]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.2.1...v18.2.2
[18.2.1]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.2.0...v18.2.1
[18.2.0]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.1.1...v18.2.0
[18.1.1]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v18.1.0...v18.1.1
[18.1.0]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/tree/v18.1.0
