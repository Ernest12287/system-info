const os = require('os');
const { formatBytes } = require('../utils/format');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logMemoryInfo = () => {
  ernest.log.info.blue("--- Memory Information 🧠 ---");
  const info = toJSON();
  Object.entries(info).forEach(([key, value]) => {
    const color = key === 'Free Percentage' ? 'green' : 'blue';
    ernest.log.info[color](`${key}: ${value}`);
  });
};

const toJSON = () => {
  const total = os.totalmem();
  const free = os.freemem();
  const used = total - free;
  const percent = ((free / total) * 100).toFixed(2);
  return {
    'Total Memory': formatBytes(total),
    'Free Memory': formatBytes(free),
    'Used Memory': formatBytes(used),
    'Free Percentage': `${percent}%`
  };
};

module.exports = logMemoryInfo;
module.exports.toJSON = toJSON;
