# How to Implement a Distance Calculator Based On Gps Coordinates

SportWatch codelab that saves up to 10 GPS positions and shows the distance to each one. The list page sorts the saved locations by distance and refreshes every 10 seconds; a second page reads the current position, lets the user name it and saves it. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `entry/src/main/config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, `apiType: "faMode"`). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | compatible 5.0.0(12), target 5.1.0(18) (`build-profile.json5`) |
| System modules | `@system.geolocation` (`getLocation`), `@system.storage`, `@ohos.router` |
| Permissions | None declared, although the code reads the location (see Before it runs) |
| Tested on | Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate (supported devices listed in the README) |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, ability, page list, permissions |
| `entry/src/main/js/MainAbility/common/distance.js` | `calculateDistance` (Haversine, meters) and `formatDistance` (m or km) |
| `entry/src/main/js/MainAbility/pages/index/` | Location list, 10 s refresh timer, delete action |
| `entry/src/main/js/MainAbility/pages/addLocation/` | Reads the current position and saves it with a name |

## Before it runs

- `config.json` has no `reqPermissions`. Location access needs `ohos.permission.LOCATION`; add it there if `getLocation` fails.
- Location must be switched on, with a position fix available. Without one the add page shows "Failed to get location" and cannot save.

## Data model

| Storage key | Value |
|---|---|
| `loc_<id>` | `name\|latitude\|longitude`, separated by a pipe character |
| `locationKeys` | Comma-separated list of the `loc_<id>` keys |
| `nextId` | Id for the next location |

- A location name must not contain the pipe character, because the record is split on it.
- The limit of 10 is checked in both pages.
- Deleting is not saved: `deleteLocation()` in `index.js` uses the keys `loc<id>` and `locationsKeys` instead of `loc_<id>` and `locationKeys`, so a deleted location comes back on the next load.

## Build and run

1. Open the repository root in DevEco Studio 5.1 or later (`modelVersion` in `hvigor/hvigor-config.json5`) and let it sync.
2. Location needs a physical SportWatch or an emulator with a simulated position.
3. `signingConfigs` in `build-profile.json5` is empty. Configure signing locally before installing on a watch: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
4. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools. The repo has no automated tests.

## Conventions

- Lite JS project: modules are `@system.*`, except for `@ohos.router`, which both pages import. Do not add `@kit.*` imports or ArkUI components.
- Clear `updateInterval` in `onDestroy`.
- Write "SportWatch" in this repo. Keep `liteWearable` in `config.json` and the bundle name as they are: they are identifiers.
- Write "HarmonyOS" with no suffix or other spelling.
- The first line of `README.md` is the catalog index note; keep it first.
- How-to titles use "How To ..." with every word capitalized.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
