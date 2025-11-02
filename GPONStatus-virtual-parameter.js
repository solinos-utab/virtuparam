// ALIJAYA-NET GPON Status Virtual Parameter
// Nama: GPONStatus
// Description: Membaca status koneksi GPON dengan dukungan multi-path

let m = "Unknown";

// ZTE GPON Status paths
let zte1 = declare("InternetGatewayDevice.WANDevice.*.X_ZTE-COM_WANPONInterfaceConfig.Status", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.WANDevice.1.X_ZTE-COM_WANPONInterfaceConfig.Status", {value: Date.now()});

// Huawei GPON Status paths
let huawei1 = declare("InternetGatewayDevice.WANDevice.*.X_GponInterafceConfig.Status", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.WANDevice.1.X_GponInterafceConfig.Status", {value: Date.now()});

// FiberHome GPON Status paths
let fiberhome1 = declare("InternetGatewayDevice.WANDevice.*.X_FH_GponInterfaceConfig.Status", {value: Date.now()});
let fiberhome2 = declare("InternetGatewayDevice.WANDevice.1.X_FH_GponInterfaceConfig.Status", {value: Date.now()});

// Other brands GPON Status paths
let other1 = declare("Device.EPON.ONU.EPONVirtualInterface.*.OperStatus", {value: Date.now()});
let other2 = declare("Device.Optical.Interface.*.Status", {value: Date.now()});

if (zte1.size && zte1.value[0]) {
  m = zte1.value[0];
} else if (zte2.size && zte2.value[0]) {
  m = zte2.value[0];
} else if (huawei1.size && huawei1.value[0]) {
  m = huawei1.value[0];
} else if (huawei2.size && huawei2.value[0]) {
  m = huawei2.value[0];
} else if (fiberhome1.size && fiberhome1.value[0]) {
  m = fiberhome1.value[0];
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