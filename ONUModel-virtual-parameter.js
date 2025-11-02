// ALIJAYA-NET ONU Model Virtual Parameter
// Nama: ONUModel
// Description: Membaca model ONU dengan pendekatan yang komprehensif

let m = "Unknown";

// ZTE Model paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.ModelName", {value: Date.now()});
let zte2 = declare("Device.DeviceInfo.ModelName", {value: Date.now()});

// Huawei Model paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.ModelName", {value: Date.now()});
let huawei2 = declare("Device.DeviceInfo.ModelName", {value: Date.now()});

// FiberHome Model paths
let fiberhome1 = declare("InternetGatewayDevice.DeviceInfo.ModelName", {value: Date.now()});
let fiberhome2 = declare("Device.ManagementServer.ManufacturerOUI", {value: Date.now()});

// Other brands Model paths
let other1 = declare("Device.DeviceInfo.ProductClass", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.DeviceInfo.ProductClass", {value: Date.now()});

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
} else if (other1.size && other1.value[0]) {
  m = other1.value[0];
} else if (other2.size && other2.value[0]) {
  m = other2.value[0];
}

return {writable: false, value: [m, "xsd:string"]};