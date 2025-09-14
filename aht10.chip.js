let temperature = 25.0;
let humidity = 60.0;

function readSensor() {
  temperature += (Math.random() - 0.5) * 0.2;
  humidity += (Math.random() - 0.5) * 0.5;
  return {
    temperature: parseFloat(temperature.toFixed(1)),
    humidity: parseFloat(humidity.toFixed(1))
  };
}

export function onI2CRead(addr, reg, length) {
  const data = readSensor();
  const tempRaw = Math.round(data.temperature * 100);
  const humRaw = Math.round(data.humidity * 100);

  return [
    (humRaw >> 8) & 0xFF,
    humRaw & 0xFF,
    (tempRaw >> 8) & 0xFF,
    tempRaw & 0xFF
  ];
}
