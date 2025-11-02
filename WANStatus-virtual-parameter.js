// ALIJAYA-NET WAN Status Virtual Parameter
// Nama: WANStatus
// Description: Membaca status koneksi WAN dengan dukungan multi-path

let m = "Unknown";

// ZTE WAN Status paths
let zte1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.ConnectionStatus", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.ConnectionStatus", {value: Date.now()});

// Huawei WAN Status paths
let huawei1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANIPConnection.*.ConnectionStatus", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANIPConnection.1.ConnectionStatus", {value: Date.now()});

// FiberHome WAN Status paths
let fiberhome1 = declare("Device.WAN.WANConnection.*.PPPConnection.*.ConnectionStatus", {value: Date.now()});
let fiberhome2 = declare("Device.WAN.WANConnection.1.PPPConnection.1.ConnectionStatus", {value: Date.now()});

// Other brands WAN Status paths
let other1 = declare("Device.PPP.Interface.*.PPPoE.ConnectionStatus", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANEthernetInterfaceConfig.ConnectionStatus", {value: Date.now()});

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