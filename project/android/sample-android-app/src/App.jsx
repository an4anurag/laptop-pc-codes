

import { useState, useEffect } from 'react'
import './App.css'


import {
  captureImageAndSave,
  loadSavedImages,
  pickFromGallery,
  deleteImage,
} from './native/ImageHandler';

import { startRecording, stopRecording } from './native/AudioRecorder'

import { getLocation } from './native/GeoLocation';
import { initializeBluetooth } from './native/Bluetooth';

  
function App() {
  const [count, setCount] = useState(0)
  const [images, setImages] = useState([]);

  useEffect(() => {
    (async () => {
      const imgs = await loadSavedImages();
      setImages(imgs);
    })();
  }, []);

  const handleCapture = async () => {
    const photo = await captureImageAndSave();
    if (photo) setImages(prev => [photo, ...prev]);
  };

  const handleGallery = async () => {
    const photo = await pickFromGallery();
    if (photo) setImages(prev => [photo, ...prev]);
  };

  const handleDelete = async (fileName) => {
    const success = await deleteImage(fileName);
    if (success) setImages(prev => prev.filter(img => img.fileName !== fileName));
  };

  return (
    <div style={{display:"flex", flexDirection:"column", gap:'5px'}}>
        <img src={'./images/ecg.jpg'} alt='ecg'/>
        <img src={'./images/electrocardiogram.jpg'} alt='ecg'/>
        <h1>Plugings</h1>
        <button onClick={handleCapture}>Capture Image</button>
        <button onClick={handleGallery}>Pick from Gallery</button>

        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {images.map((img, idx) => (
                <div key={idx} style={{ margin: 10 }}>
                <img src={img.dataUrl} alt="Captured" width={100} />
                {img.fileName && (
                    <button onClick={() => handleDelete(img.fileName)}>Delete</button>
                )}
                </div>
            ))}
        </div>
        <button onClick={startRecording}>Start Recording</button>
        <button onClick={stopRecording}>Stop Recording</button>

        <button onClick={initializeBluetooth}>Init Bluetooth</button>
        <button onClick={getLocation}>Get Location</button>
    </div>
  )
}

export default App
