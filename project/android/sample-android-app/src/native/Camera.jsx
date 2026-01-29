// import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

// export const takePhoto = async () => {
//   try {
//     const photo = await Camera.getPhoto({
//       quality: 90,
//       allowEditing: false,
//       resultType: CameraResultType.Base64,
//       source: CameraSource.Camera
//     });

//     return 'data:image/jpeg;base64,' + photo.base64String;
//   } catch (err) {
//     alert("Camera error: " + err.message);
//     return null;
//   }
// };

import { Camera, CameraResultType, CameraSource, GalleryPhoto } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';

export const takeAndSavePhoto = async () => {
  try {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      quality: 90,
    });

    const fileName = `photo_${Date.now()}.jpeg`;

    await Filesystem.writeFile({
      path: fileName,
      data: photo.base64String,
      directory: Directory.External,
    });

    return {
      path: fileName,
      base64: photo.base64String,
    };
  } catch (error) {
    console.error('Camera capture failed:', error);
    return null;
  }
};

export const getSavedPhotos = async () => {
  try {
    const files = await Filesystem.readdir({
      directory: Directory.External,
      path: ''
    });

    const images = await Promise.all(
      files.files.map(async (file) => {
        const readResult = await Filesystem.readFile({
          path: file,
          directory: Directory.External,
        });
        return {
          path: file,
          base64: readResult.data,
        };
      })
    );

    return images;
  } catch (error) {
    console.error('Reading saved photos failed:', error);
    return [];
  }
};
