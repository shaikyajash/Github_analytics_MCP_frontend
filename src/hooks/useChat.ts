import { useState, useCallback, useRef, useEffect } from 'react';
import { Message } from '../types';
import { apiService } from '../services/api';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [healthInfo, setHealthInfo] = useState<{ status: string; tools: Array<{ name: string }> } | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiService.sendMessage(content, userId || undefined);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response.reply,
        role: 'assistant',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      console.log('Setting userId to:', response.userId);
      setUserId(response.userId);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
      
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        content: `Error: ${errorMessage}`,
        role: 'assistant',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, userId]);

  const clearSession = useCallback(async () => {
    if (!userId) return;

    try {
      await apiService.clearSession(userId);
      setMessages([]);
      setUserId(null);
      setError(null);
    } catch (err) {
      console.error('Failed to clear session:', err);
    }
  }, [userId]);

  const loadHealthInfo = useCallback(async () => {
    try {
      const info = await apiService.getHealth();
      setHealthInfo(info);
    } catch (err) {
      console.error('Failed to load health info:', err);
    }
  }, []);

  return {
    messages,
    isLoading,
    error,
    userId,
    healthInfo,
    sendMessage,
    clearSession,
    loadHealthInfo,
    messagesEndRef,
  };
};
