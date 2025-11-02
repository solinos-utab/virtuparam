// ALIJAYA-NET ONU WAN Service List Virtual Parameter
// Nama: ONUWANServiceList
// Description: Membaca daftar layanan koneksi WAN ONU dengan dukungan multi-path

let m = "N/A";

// ZTE WAN Service List paths
let zte1 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.2.WANPPPConnection.1.X_CT-COM_ServiceList", {value: Date.now()});

// Huawei WAN Service List paths
let huawei1 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.X_HW_ServiceList", {value: Date.now()});

// FiberHome WAN Service List paths
let fiberhome1 = declare("Device.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.X_FH_ServiceList", {value: Date.now()});

// Additional common paths
let common1 = declare("InternetGatewayDevice.WANDevice.1.WANConnectionDevice.3.WANPPPConnection.1.X_CT-COM_ServiceList", {value: Date.now()});
let common2 = declare("Device.WANDevice.1.WANConnectionDevice.2.WANPPPConnection.1.X_CT-COM_ServiceList", {value: Date.now()});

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