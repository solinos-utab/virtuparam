// ALIJAYA-NET Uptime Virtual Parameter
// Nama: Uptime
// Description: Membaca waktu aktif perangkat dengan dukungan untuk berbagai merek

let m = "0";

// ZTE Uptime paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.UpTime", {value: Date.now()});
let zte2 = declare("Device.DeviceInfo.UpTime", {value: Date.now()});

// Huawei Uptime paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.UpTime", {value: Date.now()});
let huawei2 = declare("Device.DeviceInfo.UpTime", {value: Date.now()});

// FiberHome Uptime paths
let fiberhome1 = declare("InternetGatewayDevice.DeviceInfo.UpTime", {value: Date.now()});
let fiberhome2 = declare("Device.ManagementServer.UpTime", {value: Date.now()});

// Other brands Uptime paths
let other1 = declare("Device.DeviceInfo.LastBootUpTime", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.DeviceInfo.LastBootUpTime", {value: Date.now()});

// Fungsi untuk mengkonversi uptime ke format yang mudah dibaca
function formatUptime(seconds) {
  if (isNaN(seconds) || seconds <= 0) return "0d 0h 0m";
  
  let days = Math.floor(seconds / 86400);
  seconds %= 86400;
  let hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  let minutes = Math.floor(seconds / 60);
  
  return days + "d " + hours + "h " + minutes + "m";
}

let uptimeSeconds = 0;

if (zte1.size && zte1.value[0]) {
  uptimeSeconds = parseInt(zte1.value[0]);
} else if (zte2.size && zte2.value[0]) {
  uptimeSeconds = parseInt(zte2.value[0]);
} else if (huawei1.size && huawei1.value[0]) {
  uptimeSeconds = parseInt(huawei1.value[0]);
} else if (huawei2.size && huawei2.value[0]) {
  uptimeSeconds = parseInt(huawei2.value[0]);
} else if (fiberhome1.size && fiberhome1.value[0]) {
  uptimeSeconds = parseInt(fiberhome1.value[0]);
} else if (fiberhome2.size && fiberhome2.value[0]) {
  uptimeSeconds = parseInt(fiberhome2.value[0]);
} else if (other1.size && other1.value[0]) {
  uptimeSeconds = parseInt(other1.value[0]);
} else if (other2.size && other2.value[0]) {
  uptimeSeconds = parseInt(other2.value[0]);
}

// Konversi uptime ke format yang mudah dibaca
m = formatUptime(uptimeSeconds);

return {writable: false, value: [m, "xsd:string"]};