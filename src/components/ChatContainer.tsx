import React from 'react';
import { useChatContext } from '../contexts/ChatContext';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import LoadingIndicator from './LoadingIndicator';
import { AlertCircle, Github, Users, BarChart3, GitBranch } from 'lucide-react';

const ChatContainer: React.FC = () => {
  const { messages, isLoading, error, sendMessage, messagesEndRef } = useChatContext();

  const exampleQueries = [
    {
      icon: <Github size={16} />,
      text: "Show me all repositories in hashiraio organization",
      query: "Show me all repositories in hashiraio organization"
    },
    {
      icon: <Users size={16} />,
      text: "List contributors in PossibleWorks team",
      query: "List contributors in PossibleWorks team"
    },
    {
      icon: <BarChart3 size={16} />,
      text: "Get statistics for tronexecutor repository",
      query: "Get statistics for tronexecutor repository"
    },
    {
      icon: <GitBranch size={16} />,
      text: "Show pull requests for last week",
      query: "Show pull requests for last week"
    }
  ];

  const handleExampleClick = (query: string) => {
    sendMessage(query);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="max-w-4xl mx-auto">
            {/* Welcome Message */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Github className="text-primary-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome to GitHub Analytics Assistant
              </h2>
              <p className="text-gray-600 mb-6">
                I can help you analyze GitHub organizations, repositories, contributors, teams, and more.
                <br />
                Try asking me about the hashiraio or PossibleWorks organizations!
              </p>
            </div>

            {/* Example Queries */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {exampleQueries.map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(example.query)}
                  className="flex items-center gap-3 p-4 text-left bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 group"
                >
                  <div className="text-primary-500 group-hover:text-primary-600">
                    {example.icon}
                  </div>
                  <span className="text-gray-700 group-hover:text-gray-900">
                    {example.text}
                  </span>
                </button>
              ))}
            </div>

            {/* Features */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">What I can help you with:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="space-y-2">
                  <div>• Organization statistics and overview</div>
                  <div>• Repository details and metrics</div>
                  <div>• Contributor analysis and activity</div>
                  <div>• Team performance insights</div>
                </div>
                <div className="space-y-2">
                  <div>• Pull request tracking and trends</div>
                  <div>• Branch information and management</div>
                  <div>• Deployment frequency calculations</div>
                  <div>• Time-based analytics and reports</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && <LoadingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}

        {/* Error Display */}
        {error && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
              <div>
                <div className="font-medium text-red-800">Error</div>
                <div className="text-red-600 text-sm">{error}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <ChatInput 
        onSendMessage={sendMessage} 
        isLoading={isLoading}
        disabled={!!error}
      />
    </div>
  );
};

export default ChatContainer;
