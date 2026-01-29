// src/plugins/ImageHandler.js
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';

const IMAGE_DIR = 'captured-images';

/**
 * Capture image from device camera and save to Filesystem.
 */
export async function captureImageAndSave() {
  try {
    const photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
    });

    const fileName = `${new Date().getTime()}.jpeg`;

    await Filesystem.writeFile({
      path: `${IMAGE_DIR}/${fileName}`,
      data: photo.base64String,
      directory: Directory.Data,
    });

    return {
      fileName,
      dataUrl: `data:image/jpeg;base64,${photo.base64String}`,
    };
  } catch (error) {
    console.error('Camera error:', error);
    return null;
  }
}

/**
 * Load all saved images from Filesystem.
 */
export async function loadSavedImages() {
  try {
    const dirResult = await Filesystem.readdir({
      path: IMAGE_DIR,
      directory: Directory.Data,
    });

    const photos = [];

    for (const file of dirResult.files) {
      const fileData = await Filesystem.readFile({
        path: `${IMAGE_DIR}/${file.name}`,
        directory: Directory.Data,
      });

      photos.push({
        fileName: file.name,
        dataUrl: `data:image/jpeg;base64,${fileData.data}`,
      });
    }

    return photos;
  } catch (error) {
    console.error('Load images error:', error);
    return [];
  }
}

/**
 * Pick an image from gallery.
 */
export async function pickFromGallery() {
  try {
    const photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Photos,
    });

    return {
      dataUrl: `data:image/jpeg;base64,${photo.base64String}`,
    };
  } catch (error) {
    console.error('Gallery pick error:', error);
    return null;
  }
}

/**
 * Delete image by filename.
 */
export async function deleteImage(fileName) {
  try {
    await Filesystem.deleteFile({
      path: `${IMAGE_DIR}/${fileName}`,
      directory: Directory.Data,
    });
    return true;
  } catch (error) {
    console.error('Delete image error:', error);
    return false;
  }
}
