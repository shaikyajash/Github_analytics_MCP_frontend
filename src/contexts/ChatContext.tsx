import React, { createContext, useContext, ReactNode } from 'react';
import { useChat } from '../hooks/useChat';

interface ChatContextType {
  messages: any[];
  isLoading: boolean;
  error: string | null;
  userId: string | null;
  healthInfo: { status: string; tools: Array<{ name: string }> } | null;
  sendMessage: (message: string) => void;
  clearSession: () => void;
  loadHealthInfo: () => void;
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const chatState = useChat();

  return (
    <ChatContext.Provider value={chatState}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};
