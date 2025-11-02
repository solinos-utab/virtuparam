// ALIJAYA-NET WiFi Total Clients Virtual Parameter
// Nama: WiFiTotalClients
// Description: Membaca jumlah total client yang terhubung ke SSID 1 dan SSID 5 (2.4G dan 5G)

let m = "N/A";
let totalClients = 0;
let hasValidData = false;

// ZTE SSID 1 Clients paths
let zte1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.TotalAssociations", {value: Date.now()});
let zte1Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.AssociatedDevice", {value: Date.now()});

// ZTE SSID 5 Clients paths
let zte5 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let zte5Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// Huawei SSID 1 Clients paths
let huawei1 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.TotalAssociations", {value: Date.now()});
let huawei1Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.AssociatedDevice", {value: Date.now()});

// Huawei SSID 5 Clients paths
let huawei5 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let huawei5Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 1 Clients paths
let fiberhome1 = declare("Device.WiFi.SSID.1.Stats.Associations", {value: Date.now()});
let fiberhome1Assoc = declare("Device.WiFi.AccessPoint.1.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 5 Clients paths
let fiberhome5 = declare("Device.WiFi.SSID.5.Stats.Associations", {value: Date.now()});
let fiberhome5Assoc = declare("Device.WiFi.AccessPoint.5.AssociatedDevice", {value: Date.now()});

// Other brands SSID 1 Clients paths
let other1 = declare("Device.LANDevice.1.WLANConfiguration.1.TotalAssociations", {value: Date.now()});
let other1Assoc = declare("Device.LANDevice.1.WLANConfiguration.1.AssociatedDevice", {value: Date.now()});

// Other brands SSID 5 Clients paths
let other5 = declare("Device.LANDevice.1.WLANConfiguration.5.TotalAssociations", {value: Date.now()});
let other5Assoc = declare("Device.LANDevice.1.WLANConfiguration.5.AssociatedDevice", {value: Date.now()});

// Calculate clients for SSID 1
let ssid1Clients = 0;
if (zte1.size && zte1.value[0] && !isNaN(parseInt(zte1.value[0]))) {
  ssid1Clients = parseInt(zte1.value[0]);
  hasValidData = true;
} else if (huawei1.size && huawei1.value[0] && !isNaN(parseInt(huawei1.value[0]))) {
  ssid1Clients = parseInt(huawei1.value[0]);
  hasValidData = true;
} else if (fiberhome1.size && fiberhome1.value[0] && !isNaN(parseInt(fiberhome1.value[0]))) {
  ssid1Clients = parseInt(fiberhome1.value[0]);
  hasValidData = true;
} else if (other1.size && other1.value[0] && !isNaN(parseInt(other1.value[0]))) {
  ssid1Clients = parseInt(other1.value[0]);
  hasValidData = true;
} else if (zte1Assoc.size) {
  ssid1Clients = zte1Assoc.size;
  hasValidData = true;
} else if (huawei1Assoc.size) {
  ssid1Clients = huawei1Assoc.size;
  hasValidData = true;
} else if (fiberhome1Assoc.size) {
  ssid1Clients = fiberhome1Assoc.size;
  hasValidData = true;
} else if (other1Assoc.size) {
  ssid1Clients = other1Assoc.size;
  hasValidData = true;
}

// Calculate clients for SSID 5
let ssid5Clients = 0;
if (zte5.size && zte5.value[0] && !isNaN(parseInt(zte5.value[0]))) {
  ssid5Clients = parseInt(zte5.value[0]);
  hasValidData = true;
} else if (huawei5.size && huawei5.value[0] && !isNaN(parseInt(huawei5.value[0]))) {
  ssid5Clients = parseInt(huawei5.value[0]);
  hasValidData = true;
} else if (fiberhome5.size && fiberhome5.value[0] && !isNaN(parseInt(fiberhome5.value[0]))) {
  ssid5Clients = parseInt(fiberhome5.value[0]);
  hasValidData = true;
} else if (other5.size && other5.value[0] && !isNaN(parseInt(other5.value[0]))) {
  ssid5Clients = parseInt(other5.value[0]);
  hasValidData = true;
} else if (zte5Assoc.size) {
  ssid5Clients = zte5Assoc.size;
  hasValidData = true;
} else if (huawei5Assoc.size) {
  ssid5Clients = huawei5Assoc.size;
  hasValidData = true;
} else if (fiberhome5Assoc.size) {
  ssid5Clients = fiberhome5Assoc.size;
  hasValidData = true;
} else if (other5Assoc.size) {
  ssid5Clients = other5Assoc.size;
  hasValidData = true;
}

// Calculate total clients
if (hasValidData) {
  totalClients = ssid1Clients + ssid5Clients;
  m = totalClients.toString();
}

return {writable: false, value: [m, "xsd:string"]};