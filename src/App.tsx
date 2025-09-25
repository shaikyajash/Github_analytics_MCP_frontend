import React from 'react';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import { ChatProvider } from './contexts/ChatContext';

function App() {
  return (
    <ChatProvider>
      <div className="h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 overflow-hidden">
          <ChatContainer />
        </main>
      </div>
    </ChatProvider>
  );
}

export default App;
