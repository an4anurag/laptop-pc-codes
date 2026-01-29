import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export const pickImageFromGallery = async () => {
  try {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      source: CameraSource.Photos,
    });

    return 'data:image/jpeg;base64,' + photo.base64String;
  } catch (err) {
    alert('Gallery access error: ' + err.message);
    return null;
  }
};
