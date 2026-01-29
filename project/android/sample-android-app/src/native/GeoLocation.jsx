import { Geolocation } from '@capacitor/geolocation';

export const getLocation = async () => {
  try {
    const coordinates = await Geolocation.getCurrentPosition();
    alert(`Lat: ${coordinates.coords.latitude}, Lon: ${coordinates.coords.longitude}`);
  } catch (err) {
    alert('Error getting location: ' + err.message);
  }
};
