export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatSession {
  userId: string;
  messages: Message[];
  isActive: boolean;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export interface ChatResponse {
  reply: string;
  userId: string;
}

export interface HealthResponse {
  status: string;
  tools: Array<{ name: string }>;
}
