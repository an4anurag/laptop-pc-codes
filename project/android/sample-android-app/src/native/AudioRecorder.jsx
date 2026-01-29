let mediaRecorder;

export const startRecording = () => {
  const Media = window.Media;
  if (!Media) {
    alert("Cordova Media plugin not available.");
    return;
  }

  const filePath = 'recording.mp3';
  mediaRecorder = new Media(filePath,
    () => alert('Recording saved'),
    err => alert('Recording failed: ' + err.message)
  );

  mediaRecorder.startRecord();
};

export const stopRecording = () => {
  if (mediaRecorder) {
    mediaRecorder.stopRecord();
    alert('Recording stopped');
  }
};
