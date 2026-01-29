export const captureImage = () => {
  if (!window.navigator || !window.navigator.device || !window.navigator.device.capture) {
    alert("Camera capture plugin is not available. Make sure you're running this on a real device.");
    return;
  }

  window.navigator.device.capture.captureImage(
    (mediaFiles) => {
      const file = mediaFiles[0];
      alert("Image captured: " + file.fullPath);
      console.log("Captured File: ", file);
    },
    (error) => {
      alert("Capture failed: " + error.message);
      console.error("Capture Error:", error);
    },
    { limit: 1 }
  );
};
