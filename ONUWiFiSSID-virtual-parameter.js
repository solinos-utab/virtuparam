// ALIJAYA-NET ONU WiFi SSID Virtual Parameter
// Nama: ONUWiFiSSID
// Description: Membaca SSID WiFi ONU dengan dukungan multi-path

let m = "N/A";

// ZTE WiFi SSID paths
let zte1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.SSID", {value: Date.now()});

// Huawei WiFi SSID paths
let huawei1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.SSID", {value: Date.now()});

// FiberHome WiFi SSID paths
let fiberhome1 = declare("Device.LANDevice.1.WLANConfiguration.1.SSID", {value: Date.now()});

// Additional common paths
let common1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.2.SSID", {value: Date.now()});
let common2 = declare("Device.LANDevice.1.WLANConfiguration.2.SSID", {value: Date.now()});

if (zte1.size && zte1.value[0] && zte1.value[0] !== "") {
  m = zte1.value[0];
} else if (huawei1.size && huawei1.value[0] && huawei1.value[0] !== "") {
  m = huawei1.value[0];
} else if (fiberhome1.size && fiberhome1.value[0] && fiberhome1.value[0] !== "") {
  m = fiberhome1.value[0];
} else if (common1.size && common1.value[0] && common1.value[0] !== "") {
  m = common1.value[0];
} else if (common2.size && common2.value[0] && common2.value[0] !== "") {
  m = common2.value[0];
}

return {writable: true, value: [m, "xsd:string"]};