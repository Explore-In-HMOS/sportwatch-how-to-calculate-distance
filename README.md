> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-how-to-calculate-distance/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# How to Implement a Distance Calculator Based On Gps Coordinates

This example shows how to implement a locations list and calculate their distances periodically on SportWatch devices.

# Preview

<div >
  <img src="screenshots/1_lite.gif" width="25%"/>
  <img src="screenshots/2_lite.png" width="25%"/>
  <img src="screenshots/3_lite.png" width="25%"/>
</div>


# Use Cases

- **Location Monitoring:** Pinpoint locations and keep track of their distances.
- **Outdoor Activities:** Track distances of key waypoints during hiking, running, or cycling
- **Training:** Track distance-based training goals by monitoring distance from reference points

# Technology

## Stack

- **Platform:** Huawei LiteOS (SportWatch)
- **Language:** Javascript
- **Framework:** Huawei SportWatch JS Framework
- **SDK Version:** 5.0.0(12) - 5.1.0(18)
- **APIs Used:**
  - `@system.geolocation` - GPS location tracking
  - `@system.storage` - Local data persistence
  - `@system.router` - Page navigation


## Features

- Distance calculation using Haversine formula
- Automatic distance updates every 10 seconds
- Support for up to 10 locations


# Directory Structure

```
DistanceCalculatorLite/
│
├── entry/
│   └── src/
│       └── main/
│           ├── js/
│           │   └── MainAbility/
│           │       ├── app.js                  # Application Lifecycle
│           │       ├── common/
│           │       │   └── distance.js         # Distance calculation (Haversine formula)
│           │       └── pages/
│           │           ├── index/              # Main Location List Page
│           │           │   ├── index.css
│           │           │   ├── index.hml
│           │           │   └── index.js
│           │           ├── addLocation/        # Add Location Page
│           │           │   ├── addLocation.css
│           │           │   ├── addLocation.hml
│           │           │   └── addLocation.js
│           ├── resources/
│           │   └── base/
│           │       ├── element/
│           │       │   └── string.json         # Resource Strings
│           │       └── media/
│           └── config.json                     # Entry config file
```

# Constraints and Restrictions

## Supported Devices;

- Huawei Sport (Lite) Watch GT 4/5/6
- Huawei Sport (Lite) GT4/5 Pro
- Huawei Sport (Lite) Fit 3/4
- Huawei Sport (Lite) D2
- Huawei Sport (Lite) Ultimate

# License

**DistanceCalculatorLite** is distributed under the terms of the MIT license. See the [LICENSE](LICENSE) for more information.
