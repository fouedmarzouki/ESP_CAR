Markdown
# ESP_CAR

ESP32 Wi-Fi robot car with three operating modes (manual drive with failsafe timeout, autonomous obstacle avoidance, and ultrasonic follow mode), a built-in web controller interface, and a Capacitor/Vite mobile application.

## Features

- **ESP32 Soft-AP & Web Server:** Creates the `ESP32_Car` Wi-Fi access point (`12345678`) and serves a touch-friendly control page on port `80` along with HTTP endpoints (`/cmd`, `/mode`, `/follow`).
- **Manual Control & Failsafe:** Supports forward, backward, left, right, and stop commands with a `500 ms` command timeout (`CMD_TIMEOUT`) and a `200 ms` startup boost (`KICK_TIME`) when starting from rest.
- **Obstacle Avoidance Mode:** Uses an HC-SR04 ultrasonic sensor (`20.0 cm` threshold) to reverse (`600 ms`) and alternate left/right turns (`700 ms`) when an obstacle is detected.
- **Follow Mode:** Uses ultrasonic distance readings to maintain target spacing (reversing below `12 cm`, holding between `12–20 cm`, and moving forward up to `45 cm`).
- **Mobile App (`mobile-app/`):** Web/mobile client built with Vite (`vite.config.js`), `capacitor.config.ts`, and an `android/` project.

## Hardware & Wiring

| Component | Pin / Connection | Notes |
| :--- | :--- | :--- |
| **ESP32 Board** | GPIO `14`, `27`, `26`, `25` | L298N `IN1`, `IN2`, `IN3`, `IN4` |
| **ESP32 Board** | GPIO `33`, `32` | L298N `ENA`, `ENB` (`20 kHz` PWM, `8-bit`) |
| **HC-SR04 Ultrasonic** | `TRIG` -> GPIO `13`, `ECHO` -> GPIO `12` | Powered with `VCC` and `GND` (check voltage divider/level safety on `ECHO` if needed) |
| **L298N Motor Driver** | `OUT1`–`OUT4` | Left and right DC gear motors |
| **Power Supply** | Dual `18650` battery pack | Feeds motor driver/system power with common `GND` |

<img width="2141" height="1920" alt="image" src="https://github.com/user-attachments/assets/65f5cd0d-cd5a-484a-8261-09fe7ee73cd1" />

## Repository Structure

```text
ESP_CAR/
├── ISIROBOT_0.1.ino      # ESP32 firmware (Wi-Fi AP, HTTP server, motor & ultrasonic control)
└── mobile-app/           # Capacitor + Vite + Android mobile application
    ├── android/
    ├── patches/
    ├── src/
    ├── capacitor.config.ts
    ├── index.html
    ├── package.json
    └── vite.config.js

Setup & Usage
1. ESP32 Firmware (Arduino IDE)
Open ISIROBOT_0.1.ino in Arduino IDE with ESP32 board support installed.

Select your ESP32 board and COM/USB port, then click Upload.

Connect a phone or laptop to the ESP32_Car Wi-Fi network (password: 12345678) and open http://192.168.4.1 (or check Serial Monitor at 115200 baud).

2. Mobile App (mobile-app/)
Navigate to the app folder and install dependencies:

Bash
cd mobile-app
npm install
Build for web or sync with Android via Capacitor:

Bash
npm run build
npx cap sync android

To write it directly into `/tmp/ESP_CAR/README.md` and push it:

```bash
cat << 'EOF' > /tmp/ESP_CAR/README.md
# ESP_CAR

ESP32 Wi-Fi robot car with three operating modes (manual drive with failsafe timeout, autonomous obstacle avoidance, and ultrasonic follow mode), a built-in web controller interface, and a Capacitor/Vite mobile application.

## Features

- **ESP32 Soft-AP & Web Server:** Creates the `ESP32_Car` Wi-Fi access point (`12345678`) and serves a touch-friendly control page on port `80` along with HTTP endpoints (`/cmd`, `/mode`, `/follow`).
- **Manual Control & Failsafe:** Supports forward, backward, left, right, and stop commands with a `500 ms` command timeout (`CMD_TIMEOUT`) and a `200 ms` startup boost (`KICK_TIME`) when starting from rest.
- **Obstacle Avoidance Mode:** Uses an HC-SR04 ultrasonic sensor (`20.0 cm` threshold) to reverse (`600 ms`) and alternate left/right turns (`700 ms`) when an obstacle is detected.
- **Follow Mode:** Uses ultrasonic distance readings to maintain target spacing (reversing below `12 cm`, holding between `12–20 cm`, and moving forward up to `45 cm`).
- **Mobile App (`mobile-app/`):** Web/mobile client built with Vite (`vite.config.js`), `capacitor.config.ts`, and an `android/` project.

## Hardware & Wiring

| Component | Pin / Connection | Notes |
| :--- | :--- | :--- |
| **ESP32 Board** | GPIO `14`, `27`, `26`, `25` | L298N `IN1`, `IN2`, `IN3`, `IN4` |
| **ESP32 Board** | GPIO `33`, `32` | L298N `ENA`, `ENB` (`20 kHz` PWM, `8-bit`) |
| **HC-SR04 Ultrasonic** | `TRIG` -> GPIO `13`, `ECHO` -> GPIO `12` | Powered with `VCC` and `GND` (check voltage divider/level safety on `ECHO` if needed) |
| **L298N Motor Driver** | `OUT1`–`OUT4` | Left and right DC gear motors |
| **Power Supply** | Dual `18650` battery pack | Feeds motor driver/system power with common `GND` |

<img width="2141" height="1920" alt="image" src="https://github.com/user-attachments/assets/65f5cd0d-cd5a-484a-8261-09fe7ee73cd1" />

## Repository Structure

```text
ESP_CAR/
├── ISIROBOT_0.1.ino      # ESP32 firmware (Wi-Fi AP, HTTP server, motor & ultrasonic control)
└── mobile-app/           # Capacitor + Vite + Android mobile application
    ├── android/
    ├── patches/
    ├── src/
    ├── capacitor.config.ts
    ├── index.html
    ├── package.json
    └── vite.config.js

    Setup & Usage
1. ESP32 Firmware (Arduino IDE)
Open ISIROBOT_0.1.ino in Arduino IDE with ESP32 board support installed.

Select your ESP32 board and COM/USB port, then click Upload.

Connect a phone or laptop to the ESP32_Car Wi-Fi network (password: 12345678) and open http://192.168.4.1 (or check Serial Monitor at 115200 baud).

2. Mobile App (mobile-app/)
Navigate to the app folder and install dependencies:

Bash
cd mobile-app
npm install
Build for web or sync with Android via Capacitor:

Bash
npm run build
npx cap sync android
