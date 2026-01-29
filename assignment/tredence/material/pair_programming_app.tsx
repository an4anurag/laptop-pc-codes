import React, { useState, useEffect, useRef } from 'react';
import { Home, Copy, Check, Users, Zap } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';
const WS_BASE_URL = 'ws://localhost:8000';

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

// Home View Component
const HomeView = ({ onCreateRoom, joinRoomInput, setJoinRoomInput, onJoinRoom }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-purple-500/20 p-4 rounded-2xl">
              <Users className="w-16 h-16 text-purple-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Pair Programming
          </h1>
          <p className="text-xl text-purple-200">
            Code together in real-time with AI-powered autocomplete
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Create New Room
              </h2>
              <button
                onClick={onCreateRoom}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Create Room & Start Coding
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-slate-900/50 text-purple-200">
                  or
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Join Existing Room
              </h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={joinRoomInput}
                  onChange={(e) => setJoinRoomInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && onJoinRoom()}
                  placeholder="Enter Room ID"
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={onJoinRoom}
                  className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-xl transition-all"
                >
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <FeatureCard
            icon={<Users className="w-6 h-6" />}
            title="Real-Time Sync"
            description="See changes instantly"
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="AI Autocomplete"
            description="Smart suggestions"
          />
          <FeatureCard
            icon={<Copy className="w-6 h-6" />}
            title="Easy Sharing"
            description="Share room ID"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
    <div className="text-purple-400 flex justify-center mb-2">{icon}</div>
    <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
    <p className="text-purple-200/70 text-xs">{description}</p>
  </div>
);

// Editor View Component
const EditorView = ({ roomId, onBackToHome }) => {
  const [code, setCode] = useState('# Write your Python code here\n\n');
  const [suggestion, setSuggestion] = useState('');
  const [connected, setConnected] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeUsers, setActiveUsers] = useState(1);
  
  const wsRef = useRef(null);
  const autocompleteTimeoutRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Connect to WebSocket
    const ws = new WebSocket(`${WS_BASE_URL}/ws/${roomId}`);
    
    ws.onopen = () => {
      console.log('WebSocket connected');
      setConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'code_update') {
        setCode(data.code);
      } else if (data.type === 'user_count') {
        setActiveUsers(data.count);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setConnected(false);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, [roomId]);

  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);

    // Send code update via WebSocket
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'code_update',
        code: newCode
      }));
    }

    // Clear previous autocomplete timeout
    if (autocompleteTimeoutRef.current) {
      clearTimeout(autocompleteTimeoutRef.current);
    }

    // Set new autocomplete timeout
    autocompleteTimeoutRef.current = setTimeout(() => {
      fetchAutocomplete(newCode, e.target.selectionStart);
    }, 600);
  };

  const fetchAutocomplete = async (currentCode, cursorPosition) => {
    try {
      const response = await fetch(`${API_BASE_URL}/autocomplete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          cursorPosition: cursorPosition,
          language: 'python'
        })
      });
      const data = await response.json();
      setSuggestion(data.suggestion);
      
      // Clear suggestion after 5 seconds
      setTimeout(() => setSuggestion(''), 5000);
    } catch (error) {
      console.error('Error fetching autocomplete:', error);
    }
  };

  const handleCopyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const insertSuggestion = () => {
    if (suggestion && textareaRef.current) {
      const cursorPos = textareaRef.current.selectionStart;
      const newCode = code.slice(0, cursorPos) + suggestion + code.slice(cursorPos);
      setCode(newCode);
      setSuggestion('');
      
      // Send updated code via WebSocket
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({
          type: 'code_update',
          code: newCode
        }));
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToHome}
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              <Home className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-purple-500/20 p-2 rounded-lg">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h1 className="text-white font-semibold text-lg">
                  Pair Programming Room
                </h1>
                <p className="text-purple-300 text-sm">
                  {activeUsers} user{activeUsers !== 1 ? 's' : ''} active
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-400' : 'bg-red-400'}`}></div>
              <span className="text-sm text-purple-200">
                {connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
              <span className="text-purple-200 text-sm font-mono">
                {roomId}
              </span>
              <button
                onClick={handleCopyRoomId}
                className="text-purple-400 hover:text-purple-300 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col p-6">
        <div className="flex-1 bg-slate-800/50 backdrop-blur rounded-xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="bg-slate-900/80 px-4 py-2 border-b border-white/10 flex items-center justify-between">
            <span className="text-purple-300 text-sm font-semibold">
              main.py
            </span>
            <span className="text-purple-400 text-xs">Python</span>
          </div>
          
          <div className="relative h-full">
            <textarea
              ref={textareaRef}
              value={code}
              onChange={handleCodeChange}
              className="w-full h-full bg-transparent text-white font-mono text-sm p-4 resize-none focus:outline-none"
              spellCheck="false"
              placeholder="Start typing your code..."
            />
            
            {suggestion && (
              <div className="absolute bottom-4 right-4 bg-purple-500/90 backdrop-blur text-white px-4 py-3 rounded-lg shadow-lg border border-purple-400/50 max-w-md">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold mb-1">AI Suggestion</p>
                    <p className="text-sm font-mono mb-2">{suggestion}</p>
                    <button
                      onClick={insertSuggestion}
                      className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded transition-colors"
                    >
                      Insert (Tab)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PairProgrammingApp;