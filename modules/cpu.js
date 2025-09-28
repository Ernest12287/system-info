const os = require('os');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logCpuInfo = () => {
  ernest.log.info.blue("--- CPU Information 💻 ---");
  const info = toJSON();
  if (!info) {
    ernest.log.error.red("CPU information not available ❌");
    return;
  }
  Object.entries(info).forEach(([key, value]) => {
    ernest.log.info.blue(`${key}: ${value}`);
  });
};

const toJSON = () => {
  const cpus = os.cpus();
  if (!cpus.length) return null;
  return {
    'CPU Model': cpus[0].model,
    'Core Count': cpus.length,
    'Speed': `${cpus[0].speed} MHz`
  };
};

module.exports = logCpuInfo;
module.exports.toJSON = toJSON;
