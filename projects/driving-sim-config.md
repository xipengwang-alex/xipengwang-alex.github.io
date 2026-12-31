---
layout: project
type: project
image: img/driving-sim-config/cover.svg
title: "DrivingSimConfig"
date: "May – Jun 2024"
sort_date: "2024-06-05"
published: true
repo_url: "https://github.com/xipengwang-alex/DrivingSimConfig"
labels:
  - Python
  - OpenCV
  - Tkinter
  - Unreal Engine 5
  - Data Processing
summary: "An interactive Python desktop tool for configuring autonomous driving simulator routes and per-waypoint experimental stimuli for human-subject trials."
---

<figure class="my-4 text-center">
  <img class="img-fluid mx-auto d-block rounded shadow-sm" src="/img/driving-sim-config/cover.svg" alt="DrivingSimConfig interactive city waypoint map and experimental stimulus configuration panel illustration" loading="lazy">
</figure>

**DrivingSimConfig** is a companion scenario-configuration tool built to streamline experimental trial design for our <a href="{{ '/projects/cognitive-state-modeling.html' | prepend: site.baseurl }}">SAE Level III autonomous driving simulator</a> in Unreal Engine 5. Rather than hand-editing raw JSON trial files, researchers can visually construct directed city driving routes and assign per-waypoint experimental stimuli directly on a top-down map.

### Key Features

- **World-to-Map Coordinate Projection**: Loads 302 Unreal Engine simulator waypoints from `WayPointLog.csv` and projects 3D simulator coordinates onto the top-down city map image (`SmallCityLvl_1.png`) using a 4-point OpenCV perspective transformation (`cv2.getPerspectiveTransform` / `cv2.perspectiveTransform`).
- **Interactive Route Construction**: Built with Tkinter, OpenCV, NumPy, and Pillow, allowing researchers to hover over waypoints for index/name inspection, left-click to chain directed path segments with arrowed route overlays, right-click to inspect nodes, and use keyboard shortcuts (`s` save, `c` clear, `q` quit).
- **Experimental Stimulus Configuration**: Configures per-waypoint **Self-Report** prompts along with four independent human-factors variables—**Automation Transparency**, **Task Complexity**, **System Reliability**, and **Control Mode**—with change tracking exported under `special_functions`.
- **Simulator-Ready Export & Web Map**: Generates structured JSON route configurations (`InitConfig.json` / `route.json`) consumed directly by the Unreal Engine simulator, and includes an interactive Folium/Leaflet map export (`interactive_map.html`) for waypoint exploration.

### Tech Stack

- **Desktop GUI & Vision**: Python, Tkinter, OpenCV, NumPy, Pillow
- **Mapping & Serialization**: JSON, Folium / Leaflet

<p class="mt-4">
  <strong>Source:</strong>
  <a href="https://github.com/xipengwang-alex/DrivingSimConfig" target="_blank" rel="noopener noreferrer" class="d-inline-flex align-items-center gap-1">
    <svg class="tf-social tf-icon-inline" aria-hidden="true" focusable="false">
      <use xlink:href="{{ '/img/bootstrap-icons.svg' | prepend: site.baseurl }}#github"/>
    </svg>
    <span>xipengwang-alex/DrivingSimConfig</span>
  </a>
</p>
