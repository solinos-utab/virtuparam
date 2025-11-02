// ALIJAYA-NET WiFi SSID 5 Clients Virtual Parameter
// Nama: WiFiSSID5Clients
// Description: Membaca jumlah client yang terhubung ke SSID 5

let m = "N/A";

// ZTE SSID 5 Clients paths
let zte1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// Huawei SSID 5 Clients paths
let huawei1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 5 Clients paths
let fiberhome1 = declare("Device.WiFi.SSID.5.Stats.Associations", {value: Date.now()});
let fiberhome2 = declare("Device.WiFi.AccessPoint.5.AssociatedDevice", {value: Date.now()});

// Other brands SSID 5 Clients paths
let other1 = declare("Device.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let other2 = declare("Device.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// Calculate total associations
if (zte1.size && zte1.value[0] && !isNaN(parseInt(zte1.value[0]))) {
  m = zte1.value[0];
} else if (huawei1.size && huawei1.value[0] && !isNaN(parseInt(huawei1.value[0]))) {
  m = huawei1.value[0];
} else if (fiberhome1.size && fiberhome1.value[0] && !isNaN(parseInt(fiberhome1.value[0]))) {
  m = fiberhome1.value[0];
} else if (other1.size && other1.value[0] && !isNaN(parseInt(other1.value[0]))) {
  m = other1.value[0];
} else if (zte2.size) {
  m = zte2.size.toString();
} else if (huawei2.size) {
  m = huawei2.size.toString();
} else if (fiberhome2.size) {
  m = fiberhome2.size.toString();
} else if (other2.size) {
  m = other2.size.toString();
}

return {writable: false, value: [m, "xsd:string"]};