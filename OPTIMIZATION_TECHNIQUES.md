# Optimization Technique Descriptions with Examples

## Research Backed Techniques

1. **Avoid Unnecessary Work**
   Reducing energy by removing redundant computations, unnecessary re-renders, repeated checks, or duplicated logic.
   *Example:* Memoizing expensive UI calculations so they are not recomputed on every user interaction or state update.

2. **Efficient Data Structure/Library**
    These techniques reduce energy consumption by replacing an expensive data structure or library with a more energy-efficient one.
    *Example:* Using a heap or priority queue instead of a linear scan for faster selection or scheduling operations.

3. **Avoid Extraneous Graphics and Animations**
   Cutting GPU and CPU overhead by disabling, simplifying, or removing visual effects that are not essential to functionality.
   *Example:* Adding a user-facing toggle to disable background particle effects, transitions, or decorative animations.

4. **Decrease Rate**
   These techniques save energy by reducing how often updates happen (events, rendering, syncing, refresh).
   *Example:* Throttling touch or pointer event handlers so input is processed at a lower, controlled frequency.

5. **Power Save Mode**
   Introducing an explicit low-power mode that reduces visual quality, background activity, or computation intensity when enabled.
   *Example:* Switching to reduced-motion animations or simplified UI effects when the system or application enters power-saving mode.

6. **Avoid Polling**
   These reduce energy by replacing frequent periodic checks with event-driven, conditional, or less frequent updates (i.e., pushing rather than pulling).
   *Example:* Increasing a dashboard’s polling interval and refreshing data only when the view is visible or when events occur.

7. **Disabling Features or Devices**
   Turning off energy-intensive features, components, or hardware when they are not required for current functionality.
   *Example:* Disabling an OLED-specific display feature or sensor when it provides little benefit in a given context.

8. **Low Power Idling**
   Lowering energy consumption during idle periods by pausing updates, reducing background work, or transitioning to reduced-activity states.
   *Example:* Lowering FPS or stopping animations entirely when an application or game window is not visible.

9. **Caching**
    These techniques store computed results to avoid repeated expensive operations.
    *Example:* Caching layout bounds or bounding-box calculations to reduce repeated DOM queries during rendering.

10. **Optimizing Wake Locks**
    Mainly in Android systems, these techniques keep the wake locks only when needed and release them immediately after the work is done.
    *Example:* Acquiring a wake lock only during critical background work and releasing it immediately after completion.

11. **Display and UI Tuning**
    Applying UI-level adjustments to reduce energy usage without removing core functionality or usability.
    *Example:* Lowering background animation frame rates and reducing visual effects to improve battery life.

12. **No Screen Interaction**
    Reducing or suspending work when the user is not actively interacting with the screen or when the UI is not foregrounded.
    *Example:* Pausing rendering, timers, or updates when a browser tab becomes hidden.

13. **Keep I/O to a Minimum**
    Reducing energy consumption by minimizing network, disk, logging, or sensor input/output operations.
    *Example:* Reducing the frequency of synchronization requests and limiting verbose or write-heavy logging.

14. **Reduced Resolution**
    Lowering energy use by decreasing computational workload through reduced quality or resolution rather than maximum fidelity.
    *Example:* Rendering at a lower resolution or using simplified quality presets on resource-constrained devices.

15. **Concurrent Programming**
    Concurrency to reduce active time or avoid blocking, potentially enabling faster completion and earlier idle states.
    *Example:* Separating camera capture and image processing into concurrent tasks or threads to improve throughput and reduce waiting.

16. **Lazy Initialization**
    Deferring the initialization of components, modules, or resources until they are actually required.
    *Example:* Loading heavy libraries or UI components only when the corresponding feature is opened.

17. **Hardware Coordination**
    Techniques to coordinate hardware components or sensors to avoid conflicts and unnecessary use.
    *Example:* Disabling or suspending hardware units that interfere with system-level power management mechanisms.

18. **Dynamic Scaling and Adaptive Throttling**
    Dynamically adjusts quality, frequency, or workload based on runtime context (e.g., device capability, system load, visibility, and thermal state), including selecting different throttle intervals or performance tiers.
    *Example:* Dynamically lowering animation complexity on low-end devices or selecting different throttle intervals for low-, medium-, and high-performance tiers.

19. **Timing Out**
    Preventing indefinite or runaway background execution by enforcing explicit time limits on operations.
    *Example:* Applying timeouts to long-running background tasks to ensure they terminate if progress stalls.

20. **Batch Operations**
    Groups multiple operations (e.g., bundle view updates, bundled network operations) to reduce repeated overhead, wake-ups, and tail energy leaks.
    *Example:* Batching multiple UI updates to minimize repeated reflows and repaints.

---

## Unexplored Techniques

21. **Not Specified**
    PRs that claim reduced energy consumption but do not explain what specific techniques are applied.
    *Example:* A commit message stating “improves battery life” without describing the underlying mechanism.

22. **Optimized Sampling**
    Lowers energy use by collecting or processing data less often (or only when needed).
    *Example:* Using windowed sensor sampling or reducing GPS update frequency instead of continuous tracking.

---