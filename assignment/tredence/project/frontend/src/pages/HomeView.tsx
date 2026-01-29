// Home View Component
import { Copy, Users, Zap } from 'lucide-react';
import FeatureCard from './FeatureCard';

type HomeViewProps = {
  onCreateRoom: () => void;
  joinRoomInput: string;
  setJoinRoomInput: (value: string) => void;
  onJoinRoom: () => void;
};


const HomeView: React.FC<HomeViewProps> = ({ onCreateRoom, joinRoomInput, setJoinRoomInput, onJoinRoom }) => {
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


export default HomeView;