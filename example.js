// example.js
// This file demonstrates how to use the 'system-info' library.

// Require the system-info library we created.
const systemInfo = require('systeminfo');

// An asynchronous main function to demonstrate all features.
async function demonstrateSystemInfo() {
  console.log("🚀 Starting System Info Demonstration...");

  // Demonstrate logging basic system information.
  console.log("\n--- Logging Basic System Info ---");
  systemInfo.logBasicInfo();

  // Demonstrate logging memory information.
  console.log("\n--- Logging Memory Info ---");
  systemInfo.logMemoryInfo();

  // Demonstrate logging CPU information.
  console.log("\n--- Logging CPU Info ---");
  systemInfo.logCpuInfo();

  // Demonstrate logging network latency.
  console.log("\n--- Logging Network Latency ---");
  await systemInfo.logLatency(); // The `await` keyword is crucial here!

  // Demonstrate logging all information at once.
  console.log("\n--- Logging All Info at Once ---");
  await systemInfo.logAllInfo(); // The `await` keyword is crucial here!

  console.log("\n✅ Demonstration Complete!");
}

// Run the main function.
demonstrateSystemInfo();