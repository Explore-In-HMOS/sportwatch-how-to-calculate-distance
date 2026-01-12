> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS-Wearable Index](https://github.com/Explore-In-HMOS-Wearable/hmos-index).

# How to Implement a Distance Calculator Based On Gps Coordinates

This example shows how to implement a locations list and calculate their distances periodically on lite wearable devices.

# Preview

<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
  <div style="width: 25%;"> <img src="screenshots/1_lite.gif"/></div>
  <div style="width: 25%;"> <img src="screenshots/2_lite.png"/></div>
  <div style="width: 25%;"> <img src="screenshots/3_lite.png"/></div>
</div>


# Use Cases

- **Location Monitoring:** Pinpoint locations and keep track of their distances.
- **Outdoor Activities:** Track distances of key waypoints during hiking, running, or cycling
- **Training:** Track distance-based training goals by monitoring distance from reference points

# Technology

## Stack

- **Platform:** Huawei LiteOS (Lite Wearable)
- **Language:** Javascript
- **Framework:** Huawei Lite Wearable JS Framework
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
