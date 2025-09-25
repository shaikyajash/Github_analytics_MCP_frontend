import React, { useState, useEffect } from 'react';
import { User, Trash2, RefreshCw, Copy, Check, X, Server } from 'lucide-react';
import { useChatContext } from '../contexts/ChatContext';

const SessionInfo: React.FC = () => {
  const { userId, healthInfo, clearSession, loadHealthInfo } = useChatContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadHealthInfo();
  }, [loadHealthInfo]);

  // Refresh health info when userId changes
  useEffect(() => {
    console.log('SessionInfo: userId changed to:', userId);
    if (userId) {
      loadHealthInfo();
    }
  }, [userId, loadHealthInfo]);

  const handleClearSession = async () => {
    if (window.confirm('Are you sure you want to clear your session? This will delete all chat history.')) {
      await clearSession();
    }
  };

  const handleCopySessionId = async () => {
    if (userId) {
      try {
        await navigator.clipboard.writeText(userId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy session ID:', err);
      }
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
      >
        <User size={16} />
        <span>Session</span>
        {userId && (
          <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
            Active
          </span>
        )}
        {isExpanded ? <X size={16} /> : null}
      </button>

      {isExpanded && (
        <div key={userId || 'no-session'} className="absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-10 animate-slide-up">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User size={18} />
              Session Information
            </h3>
            
            {userId ? (
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">Your Session ID:</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 text-xs font-mono bg-gray-100 p-3 rounded border break-all">
                    {userId}
                  </div>
                  <button
                    onClick={handleCopySessionId}
                    className="flex-shrink-0 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors duration-200"
                    title="Copy Session ID"
                  >
                    {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                  </button>
                </div>
                {copied && (
                  <div className="text-xs text-green-600 mt-1">Session ID copied to clipboard!</div>
                )}
              </div>
            ) : (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="text-sm text-yellow-800">
                  No active session. Start chatting to create a session.
                </div>
              </div>
            )}

            {healthInfo && (
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                  <Server size={14} />
                  Server Status
                </div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Server Online</span>
                  </div>
                  <div className="text-sm text-green-700">
                    {healthInfo.tools.length} tools available
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleClearSession}
                disabled={!userId}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 size={14} />
                Clear Session
              </button>
              
              <button
                onClick={loadHealthInfo}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                <RefreshCw size={14} />
                Refresh
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="text-xs text-gray-500">
                Sessions are automatically cleaned up after 30 minutes of inactivity.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionInfo;
