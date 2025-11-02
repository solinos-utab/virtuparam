// ALIJAYA-NET CPU Usage Virtual Parameter
// Nama: CPUUsage
// Description: Membaca penggunaan CPU perangkat dengan dukungan multi-path

let m = "N/A";

// ZTE CPU Usage paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.ProcessorUsage", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.DeviceInfo.CPUUsage", {value: Date.now()});

// Huawei CPU Usage paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.ProcessorUsage", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.DeviceInfo.CPUUtilization", {value: Date.now()});

// FiberHome CPU Usage paths
let fiberhome1 = declare("Device.DeviceInfo.ProcessorUsage", {value: Date.now()});
let fiberhome2 = declare("Device.DeviceInfo.CPUUsage", {value: Date.now()});

// Additional common paths
let common1 = declare("InternetGatewayDevice.DeviceInfo.ProcessorUtilization", {value: Date.now()});
let common2 = declare("Device.DeviceInfo.CPUUtilization", {value: Date.now()});
let common3 = declare("InternetGatewayDevice.DeviceInfo.ResourceUsageCPUUtilization", {value: Date.now()});
let common4 = declare("Device.DeviceInfo.ResourceUsage.CPUUtilization", {value: Date.now()});

// More specific paths for different device models
let alt1 = declare("InternetGatewayDevice.DeviceInfo.TemperatureStatus.Processor.*.Utilization", {value: Date.now()});
let alt2 = declare("Device.DeviceInfo.TemperatureStatus.Processor.*.Utilization", {value: Date.now()});

if (zte1.size && zte1.value[0] && zte1.value[0] !== "") {
  m = zte1.value[0] + "%";
} else if (zte2.size && zte2.value[0] && zte2.value[0] !== "") {
  m = zte2.value[0] + "%";
} else if (huawei1.size && huawei1.value[0] && huawei1.value[0] !== "") {
  m = huawei1.value[0] + "%";
} else if (huawei2.size && huawei2.value[0] && huawei2.value[0] !== "") {
  m = huawei2.value[0] + "%";
} else if (fiberhome1.size && fiberhome1.value[0] && fiberhome1.value[0] !== "") {
  m = fiberhome1.value[0] + "%";
} else if (fiberhome2.size && fiberhome2.value[0] && fiberhome2.value[0] !== "") {
  m = fiberhome2.value[0] + "%";
} else if (common1.size && common1.value[0] && common1.value[0] !== "") {
  m = common1.value[0] + "%";
} else if (common2.size && common2.value[0] && common2.value[0] !== "") {
  m = common2.value[0] + "%";
} else if (common3.size && common3.value[0] && common3.value[0] !== "") {
  m = common3.value[0] + "%";
} else if (common4.size && common4.value[0] && common4.value[0] !== "") {
  m = common4.value[0] + "%";
} else if (alt1.size) {
  // Handle wildcard paths
  for (let p of alt1) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "%";
      break;
    }
  }
} else if (alt2.size) {
  // Handle wildcard paths
  for (let p of alt2) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "%";
      break;
    }
  }
}

return {writable: false, value: [m, "xsd:string"]};