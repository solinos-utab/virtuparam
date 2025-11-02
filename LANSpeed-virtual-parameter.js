// ALIJAYA-NET LAN Speed Virtual Parameter
// Nama: LANSpeed
// Description: Membaca kecepatan koneksi LAN dengan dukungan multi-path

let m = "Unknown";

// ZTE LAN Speed paths
let zte1 = declare("InternetGatewayDevice.LANDevice.*.LANEthernetInterfaceConfig.*.MaxBitRate", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.LANDevice.1.LANEthernetInterfaceConfig.1.MaxBitRate", {value: Date.now()});

// Huawei LAN Speed paths
let huawei1 = declare("InternetGatewayDevice.LANDevice.*.LANEthernetInterfaceConfig.*.MaxBitRate", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.LANDevice.1.LANEthernetInterfaceConfig.1.MaxBitRate", {value: Date.now()});

// FiberHome LAN Speed paths
let fiberhome1 = declare("Device.Ethernet.Interface.*.MaxBitRate", {value: Date.now()});
let fiberhome2 = declare("Device.Ethernet.Interface.1.MaxBitRate", {value: Date.now()});

// Other brands LAN Speed paths
let other1 = declare("Device.LANDevice.*.LANHostConfigManagement.LANEthernetInterfaceConfig.*.MaxBitRate", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.LANDevice.*.WLANConfiguration.*.MaxBitRate", {value: Date.now()});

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