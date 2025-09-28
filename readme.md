
# 📊 System Info Library

[![npm version](https://img.shields.io/npm/v/@peaseernest/system-info.svg)](https://www.npmjs.com/package/@peaseernest/system-info)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D14.0-green.svg)](https://nodejs.org/)
[![Made with ❤️ by Pease](https://img.shields.io/badge/made%20by-Pease%20Ernest-orange.svg)](https://github.com/peaseernest)

A simple, Node.js-based utility for logging system, memory, CPU, disk, battery, and network information to the console with styled, emoji-filled logs. It's perfect for quick diagnostics, developer dashboards, and expressive system introspection.

---

## ✨ Features

- **System Info:** Logs platform, architecture, hostname, uptime, and CPU count.
- **Memory Info:** Shows total, used, and free memory with percentage breakdown.
- **CPU Info:** Displays CPU model, core count, and speed.
- **Network Latency:** Pings a specified host and reports latency.
- **Disk Usage:** Logs disk space stats using native system commands.
- **Battery Info:** Displays battery charge and charging status.
- **Network Interfaces:** Lists IP addresses and interface names.
- **Plugin Support:** Inject custom modules to extend functionality.
- **JSON Output:** Access structured data from any module via `.toJSON()` methods.
- **Styled Logs:** Uses `ernest-logger` for emoji-rich, color-coded output.

---

## 📦 Installation

```bash
npm install @peaseernest/system-info
```

---

## 🚀 Quick Start

```javascript
const systemInfo = require('@peaseernest/system-info');

async function runDiagnostics() {
  await systemInfo.logAllInfo(); // Logs everything
}
runDiagnostics();
```

---

## 🎯 API Reference

### 🔍 Logging Methods

| Method | Description |
| :--- | :--- |
| `logBasicInfo()` | Logs OS, architecture, hostname, uptime, and CPU count. |
| `logMemoryInfo()` | Logs total, used, and free memory with percentage. |
| `logCpuInfo()` | Logs CPU model, core count, and speed. |
| `logLatency(host)` | Logs latency to a host (default: `'google.com'`). |
| `logDiskInfo()` | Logs disk usage using `df -h`. |
| `logBatteryInfo()` | Logs battery charge and charging status. |
| `logNetworkInfo()` | Logs IP addresses and interface names. |
| `logAllInfo(host)` | Logs all of the above in one go. |

### 📦 JSON Access

Each module exposes a `.toJSON()` method for structured data:

```javascript
const info = systemInfo.toJSON.memory();
console.log(info.FreePercentage); // e.g. "42.18%"
```

| Method | Returns |
| :--- | :--- |
| `toJSON.basic()` | `{ Platform, Architecture, Hostname, Uptime, CPUs }` |
| `toJSON.memory()` | `{ Total Memory, Free Memory, Used Memory, Free Percentage }` |
| `toJSON.cpu()` | `{ CPU Model, Core Count, Speed }` |
| `toJSON.latency(host)` | `{ Host, Latency }` or `{ error }` |
| `toJSON.disk()` | `{ output }` or `{ error }` |
| `toJSON.battery()` | `{ Charge, Status }` or `{ error }` |
| `toJSON.network()` | `[{ name, family, address }]` |

---

## 🔌 Plugin System

You can inject custom plugins using `use(fn)`:

```javascript
const systemInfo = require('@peaseernest/system-info');

// Example plugin
systemInfo.use(async () => {
  console.log("Custom Plugin ✅");
});

await systemInfo.logAllInfo(); // Runs built-in + plugins
```

Plugins can log anything, fetch data, or extend diagnostics.

---

## 🧪 Example Use Case

```javascript
const systemInfo = require('@peaseernest/system-info');

async function getStats() {
  const cpu = systemInfo.toJSON.cpu();
  const battery = await systemInfo.toJSON.battery();
  console.log({ cpu, battery });
}
getStats();
```

---

## 🛠️ Contributing

Only **bug fixes** and **new feature proposals** will be accepted via pull requests. Please open an issue first if you're unsure whether your contribution fits.

---

## 📜 License

MIT License

---

## 👨‍💻 Coded By

**Ernest Tech House** in collaboration with **Pease Ernest** — blending diagnostics with expressive joy.

