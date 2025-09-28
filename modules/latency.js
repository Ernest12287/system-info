const ping = require('ping');
const ernest = require('ernest-logger')({ time: true, emoji: true });

const logLatency = async (host = 'google.com') => {
  ernest.log.info.blue(`--- Network Latency to ${host} ⚡ ---`);
  const info = await toJSON(host);
  if (info.error) {
    ernest.log.error.red(info.error);
  } else {
    ernest.log.success.green(`Latency: ${info.Latency} ✅`);
  }
};

const toJSON = async (host = 'google.com') => {
  try {
    const res = await ping.promise.probe(host);
    if (!res.alive) {
      return { error: `Could not reach ${host}. Latency info not available ❌` };
    }
    return { Host: host, Latency: `${res.time} ms` };
  } catch (err) {
    return { error: `Ping error: ${err.message}` };
  }
};

module.exports = logLatency;
module.exports.toJSON = toJSON;
