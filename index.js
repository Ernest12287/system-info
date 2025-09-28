const logBasicInfo = require('./modules/basic');
const logMemoryInfo = require('./modules/memory');
const logCpuInfo = require('./modules/cpu');
const logLatency = require('./modules/latency');
const logDiskInfo = require('./modules/disk');
const logBatteryInfo = require('./modules/battery');
const logNetworkInfo = require('./modules/network');

const SystemInfo = {
  logBasicInfo,
  logMemoryInfo,
  logCpuInfo,
  logLatency,
  logDiskInfo,
  logBatteryInfo,
  logNetworkInfo,
  logAllInfo: async (host = 'google.com') => {
    logBasicInfo();
    logMemoryInfo();
    logCpuInfo();
    await logLatency(host);
    logDiskInfo();
    await logBatteryInfo();
    logNetworkInfo();
    if (SystemInfo._plugins.length) {
      for (const fn of SystemInfo._plugins) await fn();
    }
  },
  toJSON: {
    basic: logBasicInfo.toJSON,
    memory: logMemoryInfo.toJSON,
    cpu: logCpuInfo.toJSON,
    latency: logLatency.toJSON,
    disk: logDiskInfo.toJSON,
    battery: logBatteryInfo.toJSON,
    network: logNetworkInfo.toJSON
  },
  use: (pluginFn) => {
    if (typeof pluginFn === 'function') SystemInfo._plugins.push(pluginFn);
  },
  _plugins: []
};

module.exports = SystemInfo;
