// ALIJAYA-NET Firmware Version Virtual Parameter
// Nama: FirmwareVersion
// Description: Membaca versi firmware dengan pendekatan multi-path

let m = "Unknown";

// ZTE Firmware Version paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.SoftwareVersion", {value: Date.now()});
let zte2 = declare("Device.DeviceInfo.SoftwareVersion", {value: Date.now()});

// Huawei Firmware Version paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.SoftwareVersion", {value: Date.now()});
let huawei2 = declare("Device.DeviceInfo.SoftwareVersion", {value: Date.now()});

// FiberHome Firmware Version paths
let fiberhome1 = declare("InternetGatewayDevice.DeviceInfo.SoftwareVersion", {value: Date.now()});
let fiberhome2 = declare("Device.ManagementServer.SoftwareVersion", {value: Date.now()});

// Other brands Firmware Version paths
let other1 = declare("Device.DeviceInfo.AdditionalSoftwareVersion", {value: Date.now()});
let other2 = declare("InternetGatewayDevice.DeviceInfo.AdditionalSoftwareVersion", {value: Date.now()});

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