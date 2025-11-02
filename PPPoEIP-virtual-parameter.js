// ALIJAYA-NET PPPoE IP Virtual Parameter
// Nama: PPPoEIP
// Description: Membaca IP PPPoE yang aktif dengan dukungan untuk berbagai merek ONU

let m = "N/A";

// ZTE PPPoE IP paths
let zte1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.ExternalIPAddress", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.ExternalIPAddress", {value: Date.now()});

// Huawei PPPoE IP paths
let huawei1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.ExternalIPAddress", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.ExternalIPAddress", {value: Date.now()});

// FiberHome PPPoE IP paths
let fiberhome1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.ExternalIPAddress", {value: Date.now()});
let fiberhome2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.ExternalIPAddress", {value: Date.now()});

// Other brands PPPoE IP paths
let other1 = declare("Device.PPP.Interface.*.PPPoE.ExternalIPAddress", {value: Date.now()});
let other2 = declare("Device.WAN.WANConnection.*.PPPoE.ExternalIPAddress", {value: Date.now()});

if (zte1.size) {
  for (let p of zte1) {
    if (p.value[0]) {
      m = p.value[0];
      break;
    }
  }
} else if (zte2.size && zte2.value[0]) {
  m = zte2.value[0];
} else if (huawei1.size) {
  for (let p of huawei1) {
    if (p.value[0]) {
      m = p.value[0];
      break;
    }
  }
} else if (huawei2.size && huawei2.value[0]) {
  m = huawei2.value[0];
} else if (fiberhome1.size) {
  for (let p of fiberhome1) {
    if (p.value[0]) {
      m = p.value[0];
      break;
    }
  }
} else if (fiberhome2.size && fiberhome2.value[0]) {
  m = fiberhome2.value[0];
} else if (other1.size) {
  for (let p of other1) {
    if (p.value[0]) {
      m = p.value[0];
      break;
    }
  }
} else if (other2.size && other2.value[0]) {
  m = other2.value[0];
}

return {writable: false, value: [m, "xsd:string"]};