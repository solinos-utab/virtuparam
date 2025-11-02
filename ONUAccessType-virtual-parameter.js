// ALIJAYA-NET ONU Access Type Virtual Parameter
// Nama: ONUAccessType
// Description: Membaca tipe akses ONU (EPON/GPON) dengan dukungan multi-path

let m = "N/A";

// ZTE Access Type paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.AccessType", {value: Date.now()});

// Huawei Access Type paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.X_HW_AccessType", {value: Date.now()});

// FiberHome Access Type paths
let fiberhome1 = declare("Device.DeviceInfo.X_FH_AccessType", {value: Date.now()});

// Additional common paths
let common1 = declare("InternetGatewayDevice.WANDevice.1.WANCommonInterfaceConfig.WANAccessType", {value: Date.now()});
let common2 = declare("Device.WANDevice.1.WANCommonInterfaceConfig.WANAccessType", {value: Date.now()});

if (zte1.size && zte1.value[0] && zte1.value[0] !== "") {
  m = zte1.value[0];
} else if (common1.size && common1.value[0] && common1.value[0] !== "") {
  m = common1.value[0];
} else if (common2.size && common2.value[0] && common2.value[0] !== "") {
  m = common2.value[0];
} else if (huawei1.size && huawei1.value[0] && huawei1.value[0] !== "") {
  m = huawei1.value[0];
} else if (fiberhome1.size && fiberhome1.value[0] && fiberhome1.value[0] !== "") {
  m = fiberhome1.value[0];
}

return {writable: false, value: [m, "xsd:string"]};