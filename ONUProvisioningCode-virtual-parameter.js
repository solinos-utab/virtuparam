// ALIJAYA-NET ONU Provisioning Code Virtual Parameter
// Nama: ONUProvisioningCode
// Description: Membaca kode provisioning ONU dengan dukungan multi-path

let m = "N/A";

// ZTE Provisioning Code paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.ProvisioningCode", {value: Date.now()});

// Huawei Provisioning Code paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.X_HW_ProvisioningCode", {value: Date.now()});

// FiberHome Provisioning Code paths
let fiberhome1 = declare("Device.DeviceInfo.X_FH_ProvisioningCode", {value: Date.now()});

// Additional common paths
let common1 = declare("Device.DeviceInfo.ProvisioningCode", {value: Date.now()});

if (zte1.size && zte1.value[0] && zte1.value[0] !== "") {
  m = zte1.value[0];
} else if (common1.size && common1.value[0] && common1.value[0] !== "") {
  m = common1.value[0];
} else if (huawei1.size && huawei1.value[0] && huawei1.value[0] !== "") {
  m = huawei1.value[0];
} else if (fiberhome1.size && fiberhome1.value[0] && fiberhome1.value[0] !== "") {
  m = fiberhome1.value[0];
}

return {writable: true, value: [m, "xsd:string"]};