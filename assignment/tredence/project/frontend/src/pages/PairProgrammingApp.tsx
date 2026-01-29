import { useState} from 'react';
import EditorView from './EditorView';
import HomeView from './HomeView'
const API_BASE_URL = 'http://localhost:8000';

// Main App Component
const PairProgrammingApp = () => {
  const [currentView, setCurrentView] = useState('home');
  const [roomId, setRoomId] = useState('');
  const [joinRoomInput, setJoinRoomInput] = useState('');

  const handleCreateRoom = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      setRoomId(data.roomId);
      setCurrentView('editor');
    } catch (error) {
      console.error('Error creating room:', error);
    }
  };

  const handleJoinRoom = () => {
    if (joinRoomInput.trim()) {
      setRoomId(joinRoomInput.trim());
      setCurrentView('editor');
    }
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setRoomId('');
    setJoinRoomInput('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {currentView === 'home' ? (
        <HomeView
          onCreateRoom={handleCreateRoom}
          joinRoomInput={joinRoomInput}
          setJoinRoomInput={setJoinRoomInput}
          onJoinRoom={handleJoinRoom}
        />
      ) : (
        <EditorView roomId={roomId} onBackToHome={handleBackToHome} />
      )}
    </div>
  );
};

export default PairProgrammingApp;