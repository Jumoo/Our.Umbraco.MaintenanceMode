# Changelog

Notable changes to `Our.Umbraco.MaintenanceMode`. Earlier releases were not tracked in this file;
entries start from here.

## Unreleased

## [17.3.3] - 2026-12-15

### Changed

- The dashboard API now requires access to the Content section, the section the dashboard lives
  in. Before, any backoffice user could call it.
- On Umbraco 10-13, the dashboard API now validates the backoffice anti-forgery token.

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

## [17.3.2] - 2026-11-23

### Fixed

- Turning maintenance mode, content freeze or the site lock on or off, and saving the dashboard
  settings, now save reliably when `StorageMode` is `Database`. If a save does fail, it is logged
  as an error and reported back to the dashboard, and the site keeps its previous state rather
  than acting on a change that was never stored.

## [17.3.1] - 2026-11-03

### Fixed

- Users listed under "Unfrozen/unlocked users" can edit again while content is frozen or the site
  is locked. On Umbraco 17 the setting let nobody through: the backoffice only shows user keys, so
  the integer id it matched against couldn't be found, and the editor wasn't reliably identified.
  The current user now comes from Umbraco's own authentication, and the list accepts user ids,
  keys, usernames or emails, comma separated.

### Changed

- `IMaintenanceModeService` gains `AllowBackofficeUserThrough(IUser)`, and
  `IBackofficeUserAccessor` gains `CurrentUser`. Only code that implements these interfaces
  itself needs updating.

## [17.3.0] - 2026-11-02

### Removed

- Umbraco 16 (`net9.0`) is no longer supported. The package now targets Umbraco 10-13 (`net6.0`)
  and Umbraco 17 (`net10.0`). Umbraco 16 sites should stay on 17.2.1.

### Changed

- Umbraco 17 installs need Umbraco 17.3.0 or later.
- The backoffice dashboard authenticates through Umbraco's `configureClient()`, which also adds
  Umbraco's 401 retry and error notifications. The API's swagger document now marks every
  operation as needing back office auth.

## [17.2.1] - 2026-10-31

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

## [17.2.0] - 2026-10-26

### Added

- Opt-in anonymous status url, `/umbraco/maintenance/status`, returning only
  `isInMaintenanceMode`, `isContentFrozen` and `isSiteLocked` for monitoring dashboards. Turned on
  with the new **Public status url** option in the dashboard's advanced settings (#66).
- Documentation for the Url and IP whitelists, and for Umbraco Cloud's `/umbraco-signin-oidc` login
  callback. The dashboard descriptions now say both whitelists are comma-separated (#76).

### Fixed

- The Maintenance Mode dashboard label is now consistent with other backoffice dashboard
  labels (#79).
- The unfreeze option's description showed a raw localization key, and the toggle repeated its
  label.

### Changed

- `IPNetwork2` updated from 3.6.0 to 5.0.1 (#115). IP whitelist matching behaves the same.
- Backoffice client dependency updates (vite, markdown-it, prosemirror-view and the
  npm-dependencies group). Dependabot no longer moves `typescript` to v6+ or bumps `@hey-api/*`.

## [17.1.4] - 2026-08-25

### Repository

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

[Unreleased]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v17.2.1...HEAD
[17.2.1]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v17.2.0...v17.2.1
[17.2.0]: https://github.com/Jumoo/Our.Umbraco.MaintenanceMode/compare/v17.1.4...v17.2.0
