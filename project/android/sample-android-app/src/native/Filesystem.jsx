import { Filesystem, Directory } from '@capacitor/filesystem';

export const saveTextFile = async () => {
  await Filesystem.writeFile({
    path: 'demo.txt',
    data: 'Hello from Capacitor!',
    directory: Directory.Documents,
  });

  alert('File saved');
};

export const readTextFile = async () => {
  const result = await Filesystem.readFile({
    path: 'demo.txt',
    directory: Directory.Documents,
  });

  alert('Read: ' + result.data);
};



export const saveImage = async (base64Data, fileName = 'myPhoto.jpg') => {
  try {
    await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Documents,
    });
    alert('Image saved to Documents');
  } catch (err) {
    alert('Save error: ' + err.message);
  }
};
