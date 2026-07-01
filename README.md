# ITMS System

Integrated Transportation Monitoring and Safety system scaffold.

This repository is organized for a dual-camera vehicle safety pipeline:

- Team A: front-camera road scene understanding.
- Team B: cabin-camera driver behavior monitoring.
- Decision engine: risk fusion, alert rules, and temporal smoothing.
- Dashboard: backend APIs and frontend monitoring UI.
- Deployment: Jetson, TensorRT, DeepStream, and Docker assets.

## Quick Start

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

Run entry points:

```powershell
py src/main.py
py src/run_front_only.py
py src/run_cabin_only.py
py src/run_dual_camera.py
```

## Docker

Start the dashboard stack:

```powershell
docker compose -f deployment/docker/docker-compose.yml up --build
```

Open:

- Frontend: `http://127.0.0.1:5173`
- Backend health: `http://127.0.0.1:8000/api/health`

Start the Jetson/runtime profile when camera devices and model artifacts are available:

```powershell
docker compose -f deployment/docker/docker-compose.yml --profile runtime up --build
```

## Repository Layout

- `configs/`: runtime, camera, model, dashboard, and alert-rule configuration.
- `datasets/`: raw datasets, processed datasets, and split files.
- `models/`: trained PyTorch, ONNX, and TensorRT model artifacts.
- `scripts/`: preprocessing, training, export, and test utilities.
- `src/`: production runtime code.
- `deployment/`: Jetson, TensorRT, DeepStream, and Docker deployment assets.
- `dashboard/`: monitoring dashboard backend and frontend.
- `logs/`: event, snapshot, performance, and debug logs.
- `tests/`: automated tests.
- `docs/`: architecture and operating documentation.
