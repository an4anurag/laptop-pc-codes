import { useState } from 'react'
import './App.css'

// import { captureImage  } from './native/CameraCapture';
import { takeAndSavePhoto, getSavedPhotos } from './native/Camera';
// import { saveImage, readImage, saveTextFile, readTextFile, saveImage } from './native/Filesystem';
// import { pickImageFromGallery } from './native/GalleryPicker';

// import { startRecording, stopRecording } from './native/AudioRecorder'

// import { getLocation } from './native/GeoLocation';
// import { initializeBluetooth } from './native/Bluetooth';



  
function App() {
  const [count, setCount] = useState(0)
  const [imgSrc, setImgSrc] = useState('');

  // const loadImage = async () => {
  //   const dataUrl = await readImageFile('camera123.jpg');
  //   if (dataUrl) setImgSrc(dataUrl);
  // };
  
  // const handlePick = async () => {
  //   const image = await pickImageFromGallery();
  //   if (image) setImgSrc(image);
  // };

  
  // const handleTakePhoto = async () => {
  //   const img = await takePhoto();
  //   if (img) {
  //     setImgSrc(img);
  //     await saveImage(img, 'camera1.jpg');
  //   }
  // };
  
  // const handleReadImage = async () => {
  //   const img = await readImage(`camera${count}.jpg`);
  //   if (img) setImgSrc(img);
  // };


  // const [images, setImages] = useState([]);

  // const handleCapture = async () => {
  //   const photo = await takeAndSavePhoto();
  //   if (photo) {
  //     setImages((prev) => [...prev, photo]);
  //   }
  // };

  // const handleLoadGallery = async () => {
  //   const galleryImages = await getSavedPhotos();
  //   setImages(galleryImages);
  // };
  return (
    <div style={{display:"flex", flexDirection:"column", gap:'5px'}}>
      <h2>Native Features Test</h2>
      <button onClick={() => setCount((count) => count + 1)}> count is {count} </button>

      {/* <button onClick={captureImage}> Take Photo </button> */}
      {/* <button onClick={handleTakePhoto}> Take Photo </button>

      <button onClick={loadImage}>Load Image</button>
      <button onClick={handlePick}>Pick Image from Gallery</button>
      <button onClick={handleReadImage}>Read Saved Image</button>

      <button onClick={saveTextFile}>Save File</button>
      <button onClick={readTextFile}>Read File</button> */}


      {/* <button onClick={handleCapture}>Take Photo & Save</button>
      <button onClick={handleLoadGallery} style={{ marginLeft: 10 }}>Load Saved Photos</button>

      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap' }}>
        {images.map((img, idx) => (
          <img
            key={idx}
            src={`data:image/jpeg;base64,${img.base64}`}
            alt={`Captured ${idx}`}
            style={{ width: 150, height: 150, margin: 10, objectFit: 'cover' }}
          />
        ))}
      </div> */}

      {/* <button onClick={startRecording}>Start Recording</button>
      <button onClick={stopRecording}>Stop Recording</button>

      <button onClick={initializeBluetooth}>Init Bluetooth</button>
      <button onClick={getLocation}>Get Location</button> */}

      <div style={{ marginTop: 20 }}>
        {imgSrc && <img src={imgSrc} style={{ width: 300 }} />}
      </div>
    </div>
  )
}

export default App
