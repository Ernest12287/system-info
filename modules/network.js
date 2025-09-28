const os = require('os');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logNetworkInfo = () => {
  ernest.log.info.blue("--- Network Interfaces 🌐 ---");
  const info = toJSON();
  info.forEach(({ name, family, address }) => {
    ernest.log.info.blue(`${name} - ${family} - ${address}`);
  });
};

const toJSON = () => {
  const nets = os.networkInterfaces();
  const result = [];
  Object.entries(nets).forEach(([name, infos]) => {
    infos.forEach(info => {
      result.push({ name, family: info.family, address: info.address });
    });
  });
  return result;
};

module.exports = logNetworkInfo;
module.exports.toJSON = toJSON;
