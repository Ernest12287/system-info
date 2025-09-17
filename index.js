// index.js

const os = require('os');
const ping = require('ping');
const createLogger = require('ernest-logger');

// Initialize the logger
const ernest = createLogger({
  time: true,
  emoji: true
});

// Helper functions (omitted for brevity)
const formatBytes = (bytes) => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return `${bytes.toFixed(2)} ${units[i]}`;
};

const formatUptime = (seconds) => {
  const d = Math.floor(seconds / (3600 * 24));
  const h = Math.floor(seconds % (3600 * 24) / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  const s = Math.floor(seconds % 60);

  let parts = [];
  if (d > 0) parts.push(`${d} day${d > 1 ? 's' : ''}`);
  if (h > 0) parts.push(`${h} hour${h > 1 ? 's' : ''}`);
  if (m > 0) parts.push(`${m} minute${m > 1 ? 's' : ''}`);
  if (s > 0) parts.push(`${s} second${s > 1 ? 's' : ''}`);

  return parts.length > 0 ? parts.join(', ') : 'less than a second';
};

// Our main module object
const SystemInfo = {
  // Method to get and log basic system information
  logBasicInfo: () => {
    // We'll use blue instead of cyan to test the hypothesis
    ernest.log.info.blue("--- Basic System Info 💙 ---");
    ernest.log.info.blue(`Platform: ${os.platform()}`);
    ernest.log.info.blue(`Architecture: ${os.arch()}`);
    ernest.log.info.blue(`Hostname: ${os.hostname()}`);
    ernest.log.info.blue(`Uptime: ${formatUptime(os.uptime())}`);
    ernest.log.info.blue(`Number of CPUs: ${os.cpus().length}`);
  },

  // Method to get and log memory information
  logMemoryInfo: () => {
    ernest.log.info.blue("--- Memory Information 🧠 ---");
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;
    const freePercentage = ((freeMem / totalMem) * 100).toFixed(2);
    
    ernest.log.info.blue(`Total Memory: ${formatBytes(totalMem)}`);
    ernest.log.info.blue(`Free Memory: ${formatBytes(freeMem)}`);
    ernest.log.info.blue(`Used Memory: ${formatBytes(usedMem)}`);
    ernest.log.info.green(`Free Percentage: ${freePercentage}% ✅`);
  },

  // Method to get and log CPU information
  logCpuInfo: () => {
    ernest.log.info.blue("--- CPU Information 💻 ---");
    const cpus = os.cpus();
    if (cpus.length > 0) {
      ernest.log.info.blue(`CPU Model: ${cpus[0].model}`);
      ernest.log.info.blue(`Core Count: ${cpus.length}`);
      ernest.log.info.blue(`Speed: ${cpus[0].speed} MHz`);
    } else {
      ernest.log.error.red("CPU information not available ❌");
    }
  },

  // Method to get and log network latency
  logLatency: async (host = 'google.com') => {
    ernest.log.info.blue(`--- Network Latency to ${host} ⚡ ---`);
    try {
      const res = await ping.promise.probe(host);
      if (res.alive) {
        ernest.log.success.green(`Latency: ${res.time} ms ✅`);
      } else {
        ernest.log.error.red(`Could not reach ${host}. Latency information not available ❌`);
      }
    } catch (error) {
      ernest.log.error.red(`An error occurred while checking latency: ${error.message} ❌`);
    }
  },

  // Method to get and log all information at once
  logAllInfo: async (host = 'google.com') => {
    ernest.log.info.blue("--- Fetching All System Info... 📊 ---");
    SystemInfo.logBasicInfo();
    console.log();
    SystemInfo.logMemoryInfo();
    console.log();
    SystemInfo.logCpuInfo();
    console.log();
    await SystemInfo.logLatency(host);
    ernest.log.success.green("--- All System Info Fetched Successfully! ✅ ---");
  }
};

module.exports = SystemInfo;