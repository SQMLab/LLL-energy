# Descriptions of Theme Categories and Sub-themes

**Dataset size:** 216 PRs

This document summarizes the taxonomy themes and sub-themes shown in the paper figure, and provides representative PR examples for each sub-theme.

## Overview


| Theme | # PRs | % of PRs | # Sub-themes in RQ1 |
|-------|:-----:|:--------:|--------------------:|
| Insight | 79 | 36.57% | 4 |
| Setup | 18 | 8.33% | 2 |
| Optimization | 79 | 36.57% | Described in RQ2 |
| Trade-off | 5 | 2.31% | 0 |
| Maintenance | 35 | 16.20% | 4 |


## Insight (79 PRs, 36.57%)

**Definition:** PRs that make energy behavior observable by tracking, quantifying, profiling hotspots, or simulating energy/power usage.

**Number of sub-themes:** 4

### 1. Energy Profiling (7 PRs, 3.24%)

**Definition:** Adds profiling or instrumentation to locate energy/power hotspots and attribute where energy is spent.

**Representative PR example:**
**[Add FLoRa energy profile](https://github.com/rot226/simulateur_lora_sfrd_3.0/pull/61)**
   - Excerpt: ## Summary - use a dataclass for energy profile constants - default to FLoRa profile for node energy accounting - compute RX window energy using the node profile - document the new behaviour ## Testing - `pytest -q` ------ https://chatgpt.com/codex/task…

### 2. Monitoring (45 PRs, 20.83%)

**Definition:** Introduces ongoing tracking/telemetry/logging of energy, power, battery, or closely related runtime signals to observe trends over time.

**Representative PR example:**
 **[Release v0.1.0](https://github.com/maginawin/ha-dali-center/pull/2)** 
   - Excerpt:…### Release Features (v0.1.0) **Core Integration**:Complete DALI Center integration implementation Automatic gateway discovery via network scanning Support for DALI lighting devices, groups, and scenes Energy monitoring and device status sensors  Real-time MQTT communication Multi-platform support (Light, Sensor, Button entities)### Available Entities `light.DEVICE_NAME` - Individual DALI lighting devices with brightness control `light.GROUP_NAME` - DALI group entities for controlling multiple devices `sensor.DEVICE_NAME_current_hour_energy` - Energy consumption tracking…


### 3. Measurement (26 PRs, 12.04%)

**Definition:** Quantifies energy/power/battery through metrics or benchmarks and reports numeric results that can be compared across versions or settings.

**Representative PR example:**
 **[Fix missing CSV rows by handling null energy streams and ensuring proper consumption recalculation](https://github.com/SchmidtDSE/kigali-sim/pull/292)**
   - Excerpt: …version worked correctly. ## Root Cause Analysis The issue was caused by multiple interconnected problems: 1. **Missing consumption recalculation**: The Java `equals()` method was not triggering consumption recalculation after setting GHG/energy intensity, unlike the JavaScript version 2. **Null energy stream handling…


### 4. Simulation (1 PRs, 0.46%)

**Definition:** Estimates or simulates energy/power behavior without direct device measurement (e.g., model-based or emulated estimation).

**Representative PR example:**
 **[Add per-node airtime and energy metrics](https://github.com/rot226/simulateur_lora_sfrd_5.0/pull/174)** 
   - Excerpt: ## Summary - track cumulative airtime for each node - expose `energy_by_node` and `airtime_by_node` in simulator metrics - include airtime in node export data - test that per-node metrics are reported correctly ## Testing - `pytest -q` ------ https://chatgpt.com/codex/tasks/task_e_…

## Setup (18 PRs, 8.33%)

**Definition:** PRs that prepare or tune energy-related behavior through settings and parameter/rule updates, without mentioning any energy-saving intent.

**Number of sub-themes:** 2

### 1. Configuration (13 PRs, 6.02%)

**Definition:** Adds or modifies energy-related configuration options (flags, settings, defaults) that control low-power behavior or power-related features.

**Representative PR example:**
 **[fix: remove WiFi settings power restriction](https://github.com/daqifi/daqifi-nyquist-firmware/pull/47)** 
   - Excerpt: ### **User description** ## Summary - Removed power state check from `wifi_manager_UpdateNetworkSettings()` to allow WiFi configuration while device is unpowered - Settings are now always saved regardless of power state - WiFi reinit only triggered when both WiFi is…

### 2. Adjustment (5 PRs, 2.31%)

**Definition:** Tunes thresholds/parameters/rules (rates, timeouts, limits) that influence energy-related behavior, typically without explicitly claiming energy savings.

**Representative PR example:**
 **[Adjust battery discharge efficiency for preview](https://github.com/Techathon-2025-G5/smart-energy-community-platform/pull/164)**
   - Excerpt: ## Summary - include battery efficiency when calculating manual preview flows - adjust preview battery and energy balance calculations ## Testing - `pytest -q` ------ https://chatgpt.com/codex/tasks/task_e_6878dee30aac8324bea0bcee6ab3b059

## Optimization (79 PRs, 36.57%)

**Definition:** PRs that explicitly aim to reduce energy, power, or battery usage through efficiency improvements (e.g., reduced computation, batching, memory efficiency, lower FPS).

**Number of sub-themes :** Described in **RQ2** as optimization techniques.

**Representative PR example:**
 **[Comprehensive power consumption optimization for ESP32 hookah controller](https://github.com/schrecknetuser/esp32-hookah/pull/2)** 
   - Excerpt: This PR implements comprehensive power consumption optimizations for the ESP32 hookah controller while maintaining all existing functionality and user experience. ## Power Consumption Issues Identified The original implementation had several power-hungr…

## Trade-off (5 PRs, 2.31%)

**Definition:** PRs that mention compromises of energy efficiency to improve other factors, including accuracy, and code quality.

**Number of sub-themes:** 0

**Representative PR example:**
 **[Fix Windows trackball jerkiness while preserving Mac smooth operation](https://github.com/phimphy/zmk-config-zonkey-new/pull/2)** 
   - Excerpt: …he issue stemmed from how Windows handles high-frequency BLE mouse input differently than Mac, combined with aggressive power-saving features causing intermittent data loss during wireless transmission. ## Solution Made targeted optimizations to the PMW3610 trackball sensor configuration in `config/boards/shields/zonk…

## Maintenance (35 PRs, 16.20%)

**Definition:** PRs that sustain energy-aware behavior over time via documentation, validation, fixing energy-related defects, or code restructuring for maintainability.

**Number of sub-themes:** 4

### 1. Documentation (20 PRs, 9.26%)

**Definition:** Adds or updates documentation describing energy-related behavior, settings, or guidance for energy-aware usage.

**Representative PR example:**
 **[Add comprehensive inline documentation for key classes and methods](https://github.com/Tonyslogic/comparetout/pull/20)** 
   - Excerpt: … sensor discovery, and background worker management - **AbstractGenerationWorker**: Comprehensive documentation for the energy system data generation workflow with detailed explanations of each processing step ### Utility Classes - **JsonTools**: Documentation for JSON serialization/deserialization operations between …


### 2. Testing (8 PRs, 3.70%)

**Definition:** Adds tests or validation to prevent energy regressions or verify energy-related behavior (e.g., power-related invariants, performance checks tied to energy concerns).

**Representative PR example:**
 **[Test PR for workflow verification](https://github.com/kotinos/GymRestTimer/pull/3)** 
   - Excerpt: … clockwise and white knob moves counterclockwise from top position as timer counts down - [ ] **Performance testing** - Monitor for lag, battery drain, or memory issues with the complex new UI containing 60 individual tick mark elements and multiple layered animations - [ ] **Test app icon implementation** - Check tha…

### 3. Energy Bug Fix (4 PRs, 1.85%)

**Definition:** Fixes defects that cause unnecessary energy use, battery drain, or incorrect power management behavior.

**Representative PR example:**
**[Enable scheduled notifications while preserving App Nap](https://github.com/eplatonoff/pilorama/pull/90)**
   - Excerpt: …eAfter` - schedule next segment notifications from QML and clear when stopping - remove `disableAppNap()` call so macOS energy saving is preserved ## Testing - `cmake -DCMAKE_BUILD_TYPE=Release ../src` *(fails: Could not find Qt6)* ------ https://chatgpt.com/codex/tasks/task_e_6861c1cb37808330b3be3536ab904fc1


### 4. Refactoring (3 PRs, 1.39%)

**Definition:** Restructures code to keep energy-aware behavior maintainable and easier to evolve, without necessarily claiming direct runtime energy savings.

**Representative PR example:**
**[Refactor: Separate Headers from Implementation Files ($500 Bounty)](https://github.com/aaryouz/panda/pull/1)** 
   - Excerpt: …ts()` implementations - `board/faults.h` - Contains `fault_occurred()` and `fault_recovered()` implementations - `board/power_saving.h` - Has power management function implementations - `board/early_init.h` - Contains `jump_to_bootloader()` and `early_initialization()` implementations - `board/flasher.h` - Has the ent…
