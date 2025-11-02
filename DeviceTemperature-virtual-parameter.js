// ALIJAYA-NET Device Temperature Virtual Parameter
// Nama: DeviceTemperature
// Description: Membaca suhu perangkat ONU dengan dukungan multi-path

let m = "N/A";

// ZTE Temperature paths
let zte1 = declare("InternetGatewayDevice.DeviceInfo.TemperatureSensor.*.Value", {value: Date.now()});
let zte2 = declare("InternetGatewayDevice.DeviceInfo.ProcessorTemperature", {value: Date.now()});

// Huawei Temperature paths
let huawei1 = declare("InternetGatewayDevice.DeviceInfo.TemperatureSensor.*.Value", {value: Date.now()});
let huawei2 = declare("InternetGatewayDevice.DeviceInfo.DeviceTemperature", {value: Date.now()});

// FiberHome Temperature paths
let fiberhome1 = declare("InternetGatewayDevice.DeviceInfo.TemperatureSensor.*.Value", {value: Date.now()});
let fiberhome2 = declare("Device.DeviceInfo.Temperature", {value: Date.now()});

// Additional common paths
let common1 = declare("Device.DeviceInfo.TemperatureSensor.*.Value", {value: Date.now()});
let common2 = declare("InternetGatewayDevice.DeviceInfo.TemperatureStatus.TemperatureSensor.*.Value", {value: Date.now()});
let common3 = declare("Device.DeviceInfo.ProcessorTemperature", {value: Date.now()});
let common4 = declare("InternetGatewayDevice.DeviceInfo.InternalDeviceTemperature", {value: Date.now()});

// More specific paths
let alt1 = declare("InternetGatewayDevice.DeviceInfo.TemperatureSensor.1.Value", {value: Date.now()});
let alt2 = declare("Device.DeviceInfo.TemperatureSensor.1.Value", {value: Date.now()});

if (zte1.size) {
  for (let p of zte1) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "°C";
      break;
    }
  }
} else if (huawei1.size) {
  for (let p of huawei1) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "°C";
      break;
    }
  }
} else if (fiberhome1.size) {
  for (let p of fiberhome1) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "°C";
      break;
    }
  }
} else if (common1.size) {
  for (let p of common1) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "°C";
      break;
    }
  }
} else if (common2.size) {
  for (let p of common2) {
    if (p.value[0] && p.value[0] !== "") {
      m = p.value[0] + "°C";
      break;
    }
  }
} else if (zte2.size && zte2.value[0] && zte2.value[0] !== "") {
  m = zte2.value[0] + "°C";
} else if (huawei2.size && huawei2.value[0] && huawei2.value[0] !== "") {
  m = huawei2.value[0] + "°C";
} else if (fiberhome2.size && fiberhome2.value[0] && fiberhome2.value[0] !== "") {
  m = fiberhome2.value[0] + "°C";
} else if (common3.size && common3.value[0] && common3.value[0] !== "") {
  m = common3.value[0] + "°C";
} else if (common4.size && common4.value[0] && common4.value[0] !== "") {
  m = common4.value[0] + "°C";
} else if (alt1.size && alt1.value[0] && alt1.value[0] !== "") {
  m = alt1.value[0] + "°C";
} else if (alt2.size && alt2.value[0] && alt2.value[0] !== "") {
  m = alt2.value[0] + "°C";
}

return {writable: false, value: [m, "xsd:string"]};