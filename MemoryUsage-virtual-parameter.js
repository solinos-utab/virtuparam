// ALIJAYA-NET Memory Usage Virtual Parameter
// Nama: MemoryUsage
// Description: Membaca penggunaan memori perangkat dengan dukungan multi-path

let m = "N/A";

// ZTE Memory Usage paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.MemoryStatus.Total", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.DeviceInfo.MemoryStatus.Free", {value: Date.now()});

// Huawei Memory Usage paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.MemoryStatus.Total", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.DeviceInfo.MemoryStatus.Free", {value: Date.now()});

// FiberHome Memory Usage paths
let fiberhome1 = declare("Device.DeviceInfo.MemoryStatus.Total", {value: Date.now()});
let fiberhome2 = declare("Device.DeviceInfo.MemoryStatus.Free", {value: Date.now()});

// Additional common paths
let common1 = declare("Device.DeviceInfo.MemoryStatus.Total", {value: Date.now()});
let common2 = declare("Device.DeviceInfo.MemoryStatus.Free", {value: Date.now()});
let common3 = declare("InternetGatewayDevice.DeviceInfo.ProcessorMemoryTotal", {value: Date.now()});
let common4 = declare("InternetGatewayDevice.DeviceInfo.ProcessorMemoryFree", {value: Date.now()});

// Calculate memory usage percentage
let total = 0;
let free = 0;

// Check for valid total memory values
if (zte1.size && zte1.value[0] && !isNaN(parseInt(zte1.value[0])) && parseInt(zte1.value[0]) > 0) {
  total = parseInt(zte1.value[0]);
} else if (huawei1.size && huawei1.value[0] && !isNaN(parseInt(huawei1.value[0])) && parseInt(huawei1.value[0]) > 0) {
  total = parseInt(huawei1.value[0]);
} else if (fiberhome1.size && fiberhome1.value[0] && !isNaN(parseInt(fiberhome1.value[0])) && parseInt(fiberhome1.value[0]) > 0) {
  total = parseInt(fiberhome1.value[0]);
} else if (common1.size && common1.value[0] && !isNaN(parseInt(common1.value[0])) && parseInt(common1.value[0]) > 0) {
  total = parseInt(common1.value[0]);
} else if (common3.size && common3.value[0] && !isNaN(parseInt(common3.value[0])) && parseInt(common3.value[0]) > 0) {
  total = parseInt(common3.value[0]);
}

// Check for valid free memory values
if (zte2.size && zte2.value[0] && !isNaN(parseInt(zte2.value[0]))) {
  free = parseInt(zte2.value[0]);
} else if (huawei2.size && huawei2.value[0] && !isNaN(parseInt(huawei2.value[0]))) {
  free = parseInt(huawei2.value[0]);
} else if (fiberhome2.size && fiberhome2.value[0] && !isNaN(parseInt(fiberhome2.value[0]))) {
  free = parseInt(fiberhome2.value[0]);
} else if (common2.size && common2.value[0] && !isNaN(parseInt(common2.value[0]))) {
  free = parseInt(common2.value[0]);
} else if (common4.size && common4.value[0] && !isNaN(parseInt(common4.value[0]))) {
  free = parseInt(common4.value[0]);
}

// Calculate percentage only if we have valid values
if (total > 0 && !isNaN(free) && free >= 0) {
  let used = total - free;
  if (used >= 0) {
    m = Math.round((used / total) * 100) + "%";
  }
}

return {writable: false, value: [m, "xsd:string"]};