# 🏫 UNITEN Smart Campus — Workflow Diagram

> How the system works from the moment someone opens the dashboard to exploring every smart feature.

---

## 🗺️ Big Picture

```mermaid
graph TB
    USER["👤 Campus Manager / Admin"]

    subgraph FRONTEND["🖥️ Frontend — 3D Campus Dashboard"]
        MAP["🌍 3D Campus Map\nCesiumJS Digital Twin"]
        SB["📋 Department Sidebar\n15 Smart Modules"]
        PANELS["📊 Detail Panels\nBuilding · Pipeline · Meter info"]
        WEATHER["🌦️ Weather Overlay\nParticle effects on map"]
    end

    subgraph BACKEND["⚙️ Backend Server — Port 8081"]
        REST["🔌 REST API\nData on demand"]
        WS["📡 WebSocket\nLive data every 5 sec"]
        ESIM["⚡ Energy Simulator"]
        DSIM["🌪️ Disaster Engine"]
    end

    subgraph DATA["📁 Campus Data"]
        GJ["GeoJSON Files\nBuildings · Roads · Pipelines\nManholes · Smart Meters · Boundary"]
        EXT["🌐 OpenWeatherMap API\nLive & Historical Weather"]
    end

    USER --> MAP
    MAP <--> SB
    SB --> PANELS
    MAP --> WEATHER

    SB <--> REST
    REST <--> ESIM
    DSIM --> WS
    ESIM --> WS
    WS --> SB

    GJ --> REST
    EXT --> REST
```

---

## 👤 User Journey — Step by Step

```mermaid
flowchart TD
    A([🏫 Open Campus Dashboard]) --> B[3D Globe Loads\nCampus centered on UNITEN, Kajang]
    B --> C[Map Data Fetched\nBuildings · Roads · Boundary · Landuse]
    C --> D[Campus Ready ✅]

    D --> E{What does the user want to do?}

    E --> F[🖱️ Explore the Map]
    E --> G[📋 Open a Department Module]
    E --> H[🌦️ Toggle Weather Layers]
    E --> I[🔧 Toggle Map Features]

    F --> F1[Click a Building\n→ See name, type, details]
    F --> F2[Click a Pipeline\n→ See drainage status & ID]
    F --> F3[Click a Manhole\n→ See GeoJSON metadata]
    F --> F4[Click a Smart Meter\n→ See energy readings]

    G --> SIDEBAR

    H --> H1[Rain · Clouds · Snow · Fog\nParticle animations on globe]

    I --> I1[Show/Hide: Roads\nBuildings · Heatmaps · CCTV\nPipelines · Smart Meters]

    subgraph SIDEBAR["📋 Department Modules"]
        M1["⚡ Energy"]
        M2["🚦 Traffic"]
        M3["🔒 Security"]
        M4["🌪️ Disaster"]
        M5["📡 Sensors"]
        M6["🌤️ Weather"]
        M7["🏗️ Infrastructure"]
        M8["🔥 Fire Safety"]
        M9["🏥 Health"]
        M10["🗑️ Waste"]
        M11["☀️ Solar"]
        M12["🌿 Urban"]
        M13["💰 Economy"]
        M14["🚌 Public Services"]
        M15["📋 General"]
    end
```

---

## 📋 What Each Module Does

| Module | What the User Sees |
|---|---|
| ⚡ **Energy** | Live kWh usage per building, solar generation, carbon footprint, AI savings tips, anomaly alerts |
| 🚦 **Traffic** | Live vehicle count, shuttle positions, traffic light status, accident alerts |
| 🔒 **Security** | CCTV camera locations, crowd density, surveillance status |
| 🌪️ **Disaster** | Simulate Flood / Fire / Tornado / Earthquake / Wind on the map |
| 📡 **Sensors** | Smart meter pin locations on map, live meter readings when clicked |
| 🌤️ **Weather** | Historical weather at login time — temperature, humidity, wind, pressure |
| 🏗️ **Infrastructure** | Roads, pipelines, manholes, drainage system overview |
| 🔥 **Fire Safety** | Fire risk zones, safety compliance data |
| 🏥 **Health** | Campus health service locations and status |
| 🗑️ **Waste** | Waste management points and collection routes |
| ☀️ **Solar** | Solar panel output and coverage on campus |
| 🌿 **Urban** | Green spaces, natural features, land use zones |
| 💰 **Economy** | Campus economic indicators and resource costs |
| 🚌 **Public Services** | Transit stops, shuttle routes, public facilities |
| 📋 **General** | Campus-wide summary and system status |

---

## 🌪️ Disaster Simulation — How it Works

```mermaid
sequenceDiagram
    actor User as 👤 Campus Manager
    participant UI as 🖥️ Dashboard
    participant BE as ⚙️ Backend
    participant ENG as 🌪️ Disaster Engine
    participant MAP as 🌍 3D Map

    User->>UI: Opens Disaster Module
    User->>UI: Picks a disaster type\n(Flood / Fire / Tornado / Earthquake / Wind)
    User->>UI: Clicks "Start Simulation"

    UI->>BE: Send: Start this disaster
    BE->>ENG: Activate chosen engine
    BE->>BE: Stop any other running simulation

    loop Every few seconds
        ENG->>BE: Generate next wave of disaster data
        BE->>UI: Stream live update via WebSocket
        UI->>MAP: Draw/animate disaster on map
    end

    User->>UI: Clicks "Stop"
    UI->>BE: Send: Stop simulation
    BE->>ENG: Shut down engine
    MAP->>MAP: Clear disaster visuals
```

---

## ⚡ Energy Monitoring — How it Works

```mermaid
flowchart LR
    A["⚡ Energy Simulator\nStarts when server boots"] --> B["Generates data for\nevery campus building\n24 hours of history"]

    B --> C{Two ways to get data}

    C --> D["📥 On Request\nFrontend asks for current\nenergy stats"]
    C --> E["📡 Auto Push\nServer sends update\nevery 5 seconds"]

    D --> F["Energy Dashboard"]
    E --> F

    F --> G["📊 Building Charts\nkWh · Cost · Solar"]
    F --> H["🤖 AI Recommendations\nWhere to save energy"]
    F --> I["🚨 Anomaly Alerts\nUnusual energy spikes"]
    F --> J["⏰ Schedules\nAuto shut off HVAC & Lights"]

    I --> K["User marks alert resolved"]
    J --> L["User adjusts operating hours"]
```

---

## 🔌 Backend — Data Sources at a Glance

```mermaid
flowchart TD
    subgraph FILES["📁 GeoJSON Data Files"]
        B1["buildings_polygon.geojson"]
        B2["roads_linestring.geojson"]
        B3["pipeline_uniten.geojson"]
        B4["manholes_uniten.geojson"]
        B5["smartmeter_uniten_1.geojson"]
        B6["boundary.geojson"]
        B7["landuse_polygon.geojson"]
        B8["natural_polygon.geojson"]
    end

    subgraph APIS["🔌 API Endpoints Served"]
        A1["/api/campus/buildings"]
        A2["/api/campus/roads"]
        A3["/api/campus/pipelines"]
        A4["/api/campus/manholes"]
        A5["/api/campus/smartmeters"]
        A6["/api/energy/live"]
        A7["/api/energy/history"]
        A8["/api/energy/recommendations"]
        A9["/api/weather"]
        A10["/simulate/:type"]
    end

    B1 --> A1
    B2 --> A2
    B3 --> A3
    B4 --> A4
    B5 --> A5
    OWM["🌐 OpenWeatherMap"] --> A9
    ESIM["⚡ Energy Simulator"] --> A6
    ESIM --> A7
    ESIM --> A8
    DSIM["🌪️ Disaster Engines"] --> A10

    APIS --> MAP["🌍 3D Campus Map\nRenders everything"]
```
