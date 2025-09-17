
# 📊 System Info Library

A simple, Node.js-based utility for logging system, memory, CPU, and network information to the console with styled, emoji-filled logs. It's perfect for quick diagnostics and creating clear, consistent output in your development environment.

## ✨ Features

  * **System Info:** Logs details like platform, architecture, hostname, and uptime.
  * **Memory Info:** Provides a breakdown of total, used, and free memory in a human-readable format.
  * **CPU Info:** Displays CPU model, core count, and speed.
  * **Network Latency:** Pings a specified host (e.g., Google) and reports the latency.
  * **Styled Logs:** Uses `ernest-logger` to ensure all output is clean, color-coded, and includes emojis.
  * **Simple API:** All functions are named clearly to describe their purpose.

## 📦 Installation

To use this library in your project, simply install it using npm:

```bash
npm install @peaseernest/system-info
```

## 🚀 Quick Start

Here's a simple example of how to use the library in your code.

```javascript
// example.js
const systemInfo = require('./index.js');

async function runSystemInfo() {
  console.log("Starting System Info Demonstration...");
  
  // Log all system information at once
  await systemInfo.logAllInfo(); 
  
  console.log("Demonstration Complete!");
}

runSystemInfo();
```

## 🎯 API Reference

The library provides several easy-to-use methods for logging different types of information. All methods print directly to the console using the integrated logger.

| Method | Description |
| :--- | :--- |
| `systemInfo.logBasicInfo()` | Logs the operating system, architecture, hostname, and uptime. |
| `systemInfo.logMemoryInfo()` | Logs total, used, and free memory. |
| `systemInfo.logCpuInfo()` | Logs the CPU model, core count, and speed. |
| `systemInfo.logLatency(host)` | Asynchronously logs the network latency to a specified `host` (e.g., `'google.com'`). Defaults to `google.com`. |
| `systemInfo.logAllInfo(host)` | Asynchronously logs all system information in a single, comprehensive report. Defaults to `google.com`. |

## 🛠️ Contributing

If you find a bug or have an idea for a new feature, feel free to open an issue or submit a pull request on the GitHub repository.

## 📜 License

This project is licensed under the MIT License.


## 👨‍💻 Coded By

**Ernest Tech House** in conjunction with programmer **Peasse Ernest**.