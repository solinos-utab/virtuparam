// ALIJAYA-NET WiFi SSID 5 Password Virtual Parameter
// Nama: WiFiSSID5Password
// Description: Membaca password SSID 5 (hanya untuk perangkat yang memungkinkan)

let m = "N/A";

// ZTE SSID 5 Password paths
let zte1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.KeyPassphrase", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.PreSharedKey.1.KeyPassphrase", {value: Date.now()});

// Huawei SSID 5 Password paths
let huawei1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.KeyPassphrase", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.PreSharedKey.1.KeyPassphrase", {value: Date.now()});

// FiberHome SSID 5 Password paths
let fiberhome1 = declare("Device.WiFi.AccessPoint.5.Security.KeyPassphrase", {value: Date.now()});
let fiberhome2 = declare("Device.WiFi.AccessPoint.5.Security.PreSharedKey.1.KeyPassphrase", {value: Date.now()});

// Other brands SSID 5 Password paths
let other1 = declare("Device.LANDevice.1.WLANConfiguration.5.KeyPassphrase", {value: Date.now()});
let other2 = declare("Device.LANDevice.1.WLANConfiguration.5.PreSharedKey.1.KeyPassphrase", {value: Date.now()});

// Get password value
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
} else if (other1.size && other1.value[0] && other1.value[0] !== "") {
  m = other1.value[0];
} else if (other2.size && other2.value[0] && other2.value[0] !== "") {
  m = other2.value[0];
}

return {writable: true, value: [m, "xsd:string"]};