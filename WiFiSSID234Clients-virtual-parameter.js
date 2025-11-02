// ALIJAYA-NET WiFi SSID 2, 3, 4 Clients Virtual Parameter
// Nama: WiFiSSID234Clients
// Description: Membaca jumlah total client yang terhubung ke SSID 2, SSID 3, dan SSID 4

let m = "N/A";
let totalClients = 0;
let hasValidData = false;

// ZTE SSID 2 Clients paths
let zte2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.2.TotalAssociations", {value: Date.now()});
let zte2Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.2.AssociatedDevice", {value: Date.now()});

// ZTE SSID 3 Clients paths
let zte3 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.3.TotalAssociations", {value: Date.now()});
let zte3Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.3.AssociatedDevice", {value: Date.now()});

// ZTE SSID 4 Clients paths
let zte4 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.4.TotalAssociations", {value: Date.now()});
let zte4Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.4.AssociatedDevice", {value: Date.now()});

// Huawei SSID 2 Clients paths
let huawei2 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.2.TotalAssociations", {value: Date.now()});
let huawei2Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.2.AssociatedDevice", {value: Date.now()});

// Huawei SSID 3 Clients paths
let huawei3 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.3.TotalAssociations", {value: Date.now()});
let huawei3Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.3.AssociatedDevice", {value: Date.now()});

// Huawei SSID 4 Clients paths
let huawei4 = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.4.TotalAssociations", {value: Date.now()});
let huawei4Assoc = declare("InternetGatewayDevice.LANDevice.1.WLANConfiguration.4.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 2 Clients paths
let fiberhome2 = declare("Device.WiFi.SSID.2.Stats.Associations", {value: Date.now()});
let fiberhome2Assoc = declare("Device.WiFi.AccessPoint.2.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 3 Clients paths
let fiberhome3 = declare("Device.WiFi.SSID.3.Stats.Associations", {value: Date.now()});
let fiberhome3Assoc = declare("Device.WiFi.AccessPoint.3.AssociatedDevice", {value: Date.now()});

// FiberHome SSID 4 Clients paths
let fiberhome4 = declare("Device.WiFi.SSID.4.Stats.Associations", {value: Date.now()});
let fiberhome4Assoc = declare("Device.WiFi.AccessPoint.4.AssociatedDevice", {value: Date.now()});

// Other brands SSID 2 Clients paths
let other2 = declare("Device.LANDevice.1.WLANConfiguration.2.TotalAssociations", {value: Date.now()});
let other2Assoc = declare("Device.LANDevice.1.WLANConfiguration.2.AssociatedDevice", {value: Date.now()});

// Other brands SSID 3 Clients paths
let other3 = declare("Device.LANDevice.1.WLANConfiguration.3.TotalAssociations", {value: Date.now()});
let other3Assoc = declare("Device.LANDevice.1.WLANConfiguration.3.AssociatedDevice", {value: Date.now()});

// Other brands SSID 4 Clients paths
let other4 = declare("Device.LANDevice.1.WLANConfiguration.4.TotalAssociations", {value: Date.now()});
let other4Assoc = declare("Device.LANDevice.1.WLANConfiguration.4.AssociatedDevice", {value: Date.now()});

// Calculate clients for SSID 2
let ssid2Clients = 0;
if (zte2.size && zte2.value[0] && !isNaN(parseInt(zte2.value[0]))) {
  ssid2Clients = parseInt(zte2.value[0]);
  hasValidData = true;
} else if (huawei2.size && huawei2.value[0] && !isNaN(parseInt(huawei2.value[0]))) {
  ssid2Clients = parseInt(huawei2.value[0]);
  hasValidData = true;
} else if (fiberhome2.size && fiberhome2.value[0] && !isNaN(parseInt(fiberhome2.value[0]))) {
  ssid2Clients = parseInt(fiberhome2.value[0]);
  hasValidData = true;
} else if (other2.size && other2.value[0] && !isNaN(parseInt(other2.value[0]))) {
  ssid2Clients = parseInt(other2.value[0]);
  hasValidData = true;
} else if (zte2Assoc.size) {
  ssid2Clients = zte2Assoc.size;
  hasValidData = true;
} else if (huawei2Assoc.size) {
  ssid2Clients = huawei2Assoc.size;
  hasValidData = true;
} else if (fiberhome2Assoc.size) {
  ssid2Clients = fiberhome2Assoc.size;
  hasValidData = true;
} else if (other2Assoc.size) {
  ssid2Clients = other2Assoc.size;
  hasValidData = true;
}

// Calculate clients for SSID 3
let ssid3Clients = 0;
if (zte3.size && zte3.value[0] && !isNaN(parseInt(zte3.value[0]))) {
  ssid3Clients = parseInt(zte3.value[0]);
  hasValidData = true;
} else if (huawei3.size && huawei3.value[0] && !isNaN(parseInt(huawei3.value[0]))) {
  ssid3Clients = parseInt(huawei3.value[0]);
  hasValidData = true;
} else if (fiberhome3.size && fiberhome3.value[0] && !isNaN(parseInt(fiberhome3.value[0]))) {
  ssid3Clients = parseInt(fiberhome3.value[0]);
  hasValidData = true;
} else if (other3.size && other3.value[0] && !isNaN(parseInt(other3.value[0]))) {
  ssid3Clients = parseInt(other3.value[0]);
  hasValidData = true;
} else if (zte3Assoc.size) {
  ssid3Clients = zte3Assoc.size;
  hasValidData = true;
} else if (huawei3Assoc.size) {
  ssid3Clients = huawei3Assoc.size;
  hasValidData = true;
} else if (fiberhome3Assoc.size) {
  ssid3Clients = fiberhome3Assoc.size;
  hasValidData = true;
} else if (other3Assoc.size) {
  ssid3Clients = other3Assoc.size;
  hasValidData = true;
}

// Calculate clients for SSID 4
let ssid4Clients = 0;
if (zte4.size && zte4.value[0] && !isNaN(parseInt(zte4.value[0]))) {
  ssid4Clients = parseInt(zte4.value[0]);
  hasValidData = true;
} else if (huawei4.size && huawei4.value[0] && !isNaN(parseInt(huawei4.value[0]))) {
  ssid4Clients = parseInt(huawei4.value[0]);
  hasValidData = true;
} else if (fiberhome4.size && fiberhome4.value[0] && !isNaN(parseInt(fiberhome4.value[0]))) {
  ssid4Clients = parseInt(fiberhome4.value[0]);
  hasValidData = true;
} else if (other4.size && other4.value[0] && !isNaN(parseInt(other4.value[0]))) {
  ssid4Clients = parseInt(other4.value[0]);
  hasValidData = true;
} else if (zte4Assoc.size) {
  ssid4Clients = zte4Assoc.size;
  hasValidData = true;
} else if (huawei4Assoc.size) {
  ssid4Clients = huawei4Assoc.size;
  hasValidData = true;
} else if (fiberhome4Assoc.size) {
  ssid4Clients = fiberhome4Assoc.size;
  hasValidData = true;
} else if (other4Assoc.size) {
  ssid4Clients = other4Assoc.size;
  hasValidData = true;
}

// Calculate total clients for SSID 2, 3, and 4
if (hasValidData) {
  totalClients = ssid2Clients + ssid3Clients + ssid4Clients;
  m = totalClients.toString();
}

return {writable: false, value: [m, "xsd:string"]};