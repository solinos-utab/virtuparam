// ALIJAYA-NET Unified MAC Virtual Parameter
// Nama: UnifiedMAC
// Description: Membaca alamat MAC perangkat secara terpadu dari berbagai path yang tersedia

let m = "00:00:00:00:00:00";

// ZTE MAC Address paths
let zte1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.MACAddress", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.MACAddress", {value: Date.now()});

// Huawei MAC Address paths
let huawei1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.MACAddress", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.MACAddress", {value: Date.now()});

// FiberHome MAC Address paths
let fiberhome1 = declare("InternetGatewayDevice.WANDevice.*.WANConnectionDevice.*.WANPPPConnection.*.MACAddress", {value: Date.now()});
let fiberhome2 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.MACAddress", {value: Date.now()});

// Other brands MAC Address paths
let other1 = declare("Device.Ethernet.Interface.*.MACAddress", {value: Date.now()});
let other2 = declare("Device.WiFi.AccessPoint.*.AssociatedDevice.*.MACAddress", {value: Date.now()});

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
} else if (other2.size) {
  for (let p of other2) {
    if (p.value[0]) {
      m = p.value[0];
      break;
    }
  }
}

return {writable: false, value: [m, "xsd:string"]};