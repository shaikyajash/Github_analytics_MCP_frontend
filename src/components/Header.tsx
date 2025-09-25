import React from 'react';
import { Github, MessageSquare } from 'lucide-react';
import SessionInfo from './SessionInfo';
import { useChatContext } from '../contexts/ChatContext';

const Header: React.FC = () => {
  const { userId } = useChatContext();

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
            <Github className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">GitHub Analytics</h1>
            <p className="text-sm text-gray-600">MCP Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
            <MessageSquare size={16} />
            <span>Ask me about repositories, contributors, teams, and more!</span>
          </div>
          {userId && (
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              <span className="font-mono">ID: {userId.substring(0, 8)}...</span>
            </div>
          )}
          <SessionInfo />
        </div>
      </div>
    </header>
  );
};

export default Header;
