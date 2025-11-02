// ALIJAYA-NET IPTR069 Virtual Parameter
// Nama: IPTR069
// Description: Membaca parameter IPTR069 perangkat dengan dukungan multi-path

let m = "";

// ZTE IPTR069 paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.X_ZTE-COM_IPTR069", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.DeviceInfo.IPTR069", {value: Date.now()});

// Huawei IPTR069 paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.X_HW_IPTR069", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.DeviceInfo.IPTR069", {value: Date.now()});

// FiberHome IPTR069 paths
let fiberhome1 = declare("Device.DeviceInfo.X_FH_IPTR069", {value: Date.now()});
let fiberhome2 = declare("Device.DeviceInfo.IPTR069", {value: Date.now()});

// Additional common paths
let common1 = declare("InternetGatewayDevice.DeviceInfo.AdditionalIdentification.IPTR069", {value: Date.now()});
let common2 = declare("Device.DeviceInfo.AdditionalIdentification.IPTR069", {value: Date.now()});

if (zte1.size && zte1.value[0] && zte1.value[0] !== "") {
  m = zte1.value[0];
} else if (zte2.size && zte2.value[0] && zte2.value[0] !== "") {
  m = zte2.value[0];
} else if (huawei1.size && huawei1.value[0] && huawei1.value[0] !== "") {
  m = huawei1.value[0];
} else if (huawei2.size && huawei2.value[0] && huawei2.value[0] !== "") {
  m = huawei2.value[0];
} else if (fiberhome1.size && fiberhome1.value[0] && fiberhome1.value[0] !== "") {
  m = fiberhome1.value[0];
} else if (fiberhome2.size && fiberhome2.value[0] && fiberhome2.value[0] !== "") {
  m = fiberhome2.value[0];
} else if (common1.size && common1.value[0] && common1.value[0] !== "") {
  m = common1.value[0];
} else if (common2.size && common2.value[0] && common2.value[0] !== "") {
  m = common2.value[0];
}

// Jika tidak ada nilai yang ditemukan, kembalikan string kosong sesuai dengan data CSV
if (m === "") {
  m = "";
}

return {writable: false, value: [m, "xsd:string"]};