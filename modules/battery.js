const si = require('systeminformation');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logBatteryInfo = async () => {
  ernest.log.info.blue("--- Battery Info 🔋 ---");
  const info = await toJSON();
  if (info.error) {
    ernest.log.error.red(info.error);
  } else {
    ernest.log.info.yellow(`Charge: ${info.Charge}`);
    ernest.log.info.yellow(`Status: ${info.Status}`);
  }
};

const toJSON = async () => {
  try {
    const battery = await si.battery();
    return {
      Charge: `${battery.percent}%`,
      Status: battery.isCharging ? 'Charging ⚡' : 'Discharging 🔋'
    };
  } catch (err) {
    return { error: `Battery info error: ${err.message}` };
  }
};

module.exports = logBatteryInfo;
module.exports.toJSON = toJSON;
