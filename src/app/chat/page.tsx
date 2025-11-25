'use client';

import { useState, useRef, useEffect } from 'react';
import { Navbar } from '@/components/custom/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
}

export default function ChatPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: t('chat.welcome'),
      sender: 'support',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    // Simulate support response
    setTimeout(() => {
      const supportMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Obrigado pela sua mensagem! Nossa equipe irá responder em breve. Para acesso VIP e personalização completa, visite nossa Área VIP.',
        sender: 'support',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, supportMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#2A2419] text-[#E8DCC8] flex flex-col">
      <Navbar />

      <section className="flex-1 pt-24 sm:pt-32 pb-6 px-4">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-4">
              <MessageCircle className="w-4 h-4 text-[#C9A87C]" />
              <span className="text-xs sm:text-sm text-[#C9A87C] font-light tracking-wide">
                {t('chat.subtitle')}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-[#E8DCC8]">
              {t('chat.title')}
            </h1>
          </div>

          {/* Chat Container */}
          <div className="flex-1 bg-[#3D3027]/40 backdrop-blur-sm rounded-2xl border border-[#8B7355]/30 flex flex-col overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] sm:max-w-[70%] rounded-2xl p-4 ${
                      message.sender === 'user'
                        ? 'bg-[#8B7355] text-[#E8DCC8]'
                        : 'bg-[#2A2419] border border-[#8B7355]/30 text-[#C9A87C]'
                    }`}
                  >
                    {message.sender === 'support' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-[#C9A87C]" />
                        <span className="text-xs font-light tracking-wide">Suporte Aurelion</span>
                      </div>
                    )}
                    <p className="text-sm sm:text-base font-light leading-relaxed">{message.text}</p>
                    <p className="text-xs opacity-60 mt-2">
                      {message.timestamp.toLocaleTimeString('pt-PT', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSendMessage}
              className="border-t border-[#8B7355]/30 p-4 bg-[#2A2419]/60"
            >
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder={t('chat.placeholder')}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 bg-[#3D3027] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C]"
                />
                <Button
                  type="submit"
                  className="bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] px-6"
                >
                  <Send className="w-4 h-4" />
                  <span className="ml-2 hidden sm:inline">{t('chat.send')}</span>
                </Button>
              </div>
            </form>
          </div>

          {/* Info */}
          <div className="mt-6 bg-[#3D3027]/40 backdrop-blur-sm p-4 rounded-xl border border-[#8B7355]/30">
            <p className="text-sm text-[#C9A87C] font-light text-center leading-relaxed">
              💎 Para acesso exclusivo ao chat VIP com designers e personalização completa, visite
              nossa <span className="text-[#E8DCC8] font-normal">Área VIP</span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#8B7355]/30 py-6 px-4 bg-[#2A2419]">
        <div className="max-w-7xl mx-auto text-center text-[#8B7355] text-sm font-light">
          <p>{t('home.footer')}</p>
        </div>
      </footer>
    </div>
  );
}
