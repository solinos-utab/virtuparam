// ALIJAYA-NET ONU Serial Number Virtual Parameter
// Nama: ONUSerialNumber
// Description: Membaca serial number ONU dengan dukungan multi-merek

let m = "Unknown";

// ZTE Serial Number paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.SerialNumber", {value: Date.now()});
let zte2 = declare("Device.DeviceInfo.SerialNumber", {value: Date.now()});

// Huawei Serial Number paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.SerialNumber", {value: Date.now()});
let huawei2 = declare("Device.DeviceInfo.SerialNumber", {value: Date.now()});

// FiberHome Serial Number paths
let fiberhome1 = declare("InternetGatewayDevice.DeviceInfo.SerialNumber", {value: Date.now()});
let fiberhome2 = declare("Device.Optical.SerialNumber", {value: Date.now()});

// Other brands Serial Number paths
let other1 = declare("Device.ManagementServer.ManufacturerOUI", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.ManagementServer.ManufacturerOUI", {value: Date.now()});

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