export const initializeBluetooth = () => {
  const ble = window.bluetoothle;

  if (!ble) {
    alert('BluetoothLE plugin not available.');
    return;
  }

  ble.initialize(
    result => {
      console.log('Bluetooth initialized:', result);
      alert('Bluetooth ready: ' + result.status);
    },
    error => {
      console.error('Init error:', error);
      alert('Bluetooth init failed');
    },
    { request: true }
  );
};
