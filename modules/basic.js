const os = require('os');
const { formatUptime } = require('../utils/format');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logBasicInfo = () => {
  ernest.log.info.blue("--- Basic System Info 💙 ---");
  const info = toJSON();
  Object.entries(info).forEach(([key, value]) => {
    ernest.log.info.blue(`${key}: ${value}`);
  });
};

const toJSON = () => ({
  Platform: os.platform(),
  Architecture: os.arch(),
  Hostname: os.hostname(),
  Uptime: formatUptime(os.uptime()),
  CPUs: os.cpus().length
});

module.exports = logBasicInfo;
module.exports.toJSON = toJSON;
