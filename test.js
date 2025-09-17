// test.js
const systemInfo = require('./index.js');

async function runSystemInfo() {
  await systemInfo.logAllInfo();
}

runSystemInfo();