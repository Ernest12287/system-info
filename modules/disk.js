const { exec } = require('child_process');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logDiskInfo = () => {
  ernest.log.info.blue("--- Disk Usage 📦 ---");
  exec('df -h', (err, stdout) => {
    if (err) {
      ernest.log.error.red(`Disk info error: ${err.message}`);
    } else {
      ernest.log.info.blue(stdout);
    }
  });
};

const toJSON = () => {
  return new Promise((resolve) => {
    exec('df -h', (err, stdout) => {
      if (err) return resolve({ error: err.message });
      resolve({ output: stdout });
    });
  });
};

module.exports = logDiskInfo;
module.exports.toJSON = toJSON;
