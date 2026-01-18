'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { AdSurface } from './AdSurface';

interface Ad {
  type: string;
  partner: { id: string; name: string; cta_url?: string };
  intent_category?: string;
  commercial_score?: number;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  ad?: Ad | null;
}

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, session_id: sessionId })
      });

      const data = await res.json();
      setSessionId(data.session_id);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        ad: data.ad
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, there was an error processing your request. Please try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto">
      <header className="p-4 border-b bg-white">
        <h1 className="text-xl font-semibold text-gray-800">UAE Payroll Assistant</h1>
        <p className="text-sm text-gray-500">Ask anything about UAE payroll & HR</p>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            <div className="mb-4">
              <span className="text-4xl">💼</span>
            </div>
            <p className="font-medium">How can I help you today?</p>
            <p className="mt-2 text-sm">Try asking:</p>
            <div className="mt-4 space-y-2">
              <button
                onClick={() => setInput('What payroll software works best for DMCC companies?')}
                className="block w-full max-w-md mx-auto p-3 text-left text-sm bg-white border rounded-lg hover:bg-gray-50 transition"
              >
                "What payroll software works best for DMCC companies?"
              </button>
              <button
                onClick={() => setInput('How to calculate gratuity for 5 years?')}
                className="block w-full max-w-md mx-auto p-3 text-left text-sm bg-white border rounded-lg hover:bg-gray-50 transition"
              >
                "How to calculate gratuity for 5 years?"
              </button>
              <button
                onClick={() => setInput('Is WPS mandatory for all UAE companies?')}
                className="block w-full max-w-md mx-auto p-3 text-left text-sm bg-white border rounded-lg hover:bg-gray-50 transition"
              >
                "Is WPS mandatory for all UAE companies?"
              </button>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i}>
            <MessageBubble role={msg.role} content={msg.content} />
            {msg.ad && <AdSurface ad={msg.ad} sessionId={sessionId} />}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl rounded-bl-md p-4">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about UAE payroll..."
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Send
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-400 text-center">
          This assistant provides general information. For legal advice, consult a professional.
        </p>
      </div>
    </div>
  );
}
