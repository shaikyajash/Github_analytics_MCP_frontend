import React from 'react';
import { Message } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import { User, Bot, Clock } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const timestamp = message.timestamp.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
      <div className={`flex max-w-4xl ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-primary-500 text-white' 
            : 'bg-gray-200 text-gray-600'
        }`}>
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`chat-message ${isUser ? 'user' : 'assistant'} ${
            isUser ? 'rounded-br-sm' : 'rounded-bl-sm'
          }`}>
            {isUser ? (
              <div className="text-white whitespace-pre-wrap break-words">
                {message.content}
              </div>
            ) : (
              <MarkdownRenderer content={message.content} />
            )}
          </div>
          
          {/* Timestamp */}
          <div className={`flex items-center gap-1 mt-1 text-xs text-gray-500 ${
            isUser ? 'flex-row-reverse' : 'flex-row'
          }`}>
            <Clock size={12} />
            <span>{timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
