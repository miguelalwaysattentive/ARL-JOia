'use client';

import { useState } from 'react';
import { Navbar } from '@/components/custom/navbar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Crown, Sparkles, MessageCircle, Send, Check, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export default function VipPage() {
  const { t } = useLanguage();
  const [isVip, setIsVip] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isClient: boolean }>>([]);
  const [newMessage, setNewMessage] = useState('');

  const handleBecomeVip = () => {
    // Simulação de pagamento
    setIsVip(true);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { text: newMessage, isClient: true }]);
      setNewMessage('');
      
      // Simulação de resposta automática
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          text: 'Obrigado pela sua mensagem! Nossa equipe de designers irá analisar seu pedido e responder em breve com propostas exclusivas.', 
          isClient: false 
        }]);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1410] text-[#E8DCC8]">
      <Navbar />

      {!isVip ? (
        // VIP Registration Section
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-6">
                <Crown className="w-4 h-4 text-[#C9A87C]" />
                <span className="text-sm text-[#C9A87C] font-light tracking-wide">{t('vip.subtitle')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 text-[#E8DCC8]">
                {t('vip.title')}
              </h1>

              <p className="text-base sm:text-lg text-[#C9A87C] max-w-2xl mx-auto font-light">
                {t('vip.subtitle')}
              </p>
            </div>

            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: MessageCircle,
                  title: t('vip.benefit1'),
                  description: t('vip.benefit1'),
                },
                {
                  icon: Sparkles,
                  title: t('vip.benefit2'),
                  description: t('vip.benefit2'),
                },
                {
                  icon: Shield,
                  title: t('vip.benefit3'),
                  description: t('vip.benefit3'),
                },
                {
                  icon: Crown,
                  title: t('vip.benefit4'),
                  description: t('vip.benefit4'),
                },
              ].map((benefit, index) => (
                <div 
                  key={index}
                  className="bg-[#2A2419]/60 backdrop-blur-sm p-6 rounded-2xl border border-[#8B7355]/30"
                >
                  <benefit.icon className="w-10 h-10 text-[#C9A87C] mb-4" />
                  <h3 className="text-lg font-normal mb-2 text-[#E8DCC8]">{benefit.title}</h3>
                  <p className="text-sm text-[#C9A87C] font-light">{benefit.description}</p>
                </div>
              ))}
            </div>

            {/* VIP Package */}
            <div className="relative bg-gradient-to-br from-[#3D3027]/60 to-[#2A2419]/60 backdrop-blur-sm p-8 sm:p-12 rounded-3xl border border-[#8B7355]/30 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A87C]/20 blur-3xl rounded-full" />
              
              <div className="relative">
                <div className="text-center mb-8">
                  <Crown className="w-16 h-16 text-[#C9A87C] mx-auto mb-6" />
                  <h2 className="text-3xl sm:text-4xl font-light mb-4 text-[#E8DCC8]">{t('vip.investment')}</h2>
                  <p className="text-[#C9A87C] mb-6 font-light">
                    {t('vip.prepayment')}
                  </p>
                  <div className="inline-block bg-[#8B7355]/10 border border-[#8B7355]/30 rounded-2xl p-6 mb-8">
                    <p className="text-sm text-[#C9A87C] font-light tracking-wide mb-2">{t('vip.investment')}</p>
                    <p className="text-5xl font-normal text-[#C9A87C] mb-2">€500</p>
                    <p className="text-sm text-[#8B7355] font-light">{t('vip.prepayment')}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit1')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit2')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit3')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit4')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit5')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C9A87C]">
                    <Check className="w-5 h-5 text-[#C9A87C] flex-shrink-0" />
                    <span className="font-light">{t('vip.benefit6')}</span>
                  </div>
                </div>

                <Button 
                  onClick={handleBecomeVip}
                  size="lg"
                  className="w-full bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-2xl shadow-[#8B7355]/30 text-lg py-6"
                >
                  <Crown className="mr-2 w-5 h-5" />
                  {t('vip.unlockAccess')}
                </Button>

                <p className="text-xs text-[#8B7355] text-center mt-4 font-light">
                  Pagamento seguro via gateway criptografado
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        // VIP Chat Section
        <section className="pt-24 sm:pt-32 pb-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-4">
                <Crown className="w-4 h-4 text-[#C9A87C]" />
                <span className="text-sm text-[#C9A87C] font-light tracking-wide">Membro VIP Ativo</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-light mb-2 text-[#E8DCC8]">Chat Exclusivo</h1>
              <p className="text-[#C9A87C] font-light">Descreva sua joia dos sonhos e nossa equipe irá criar algo único para você</p>
            </div>

            {/* Chat Interface */}
            <div className="bg-[#2A2419]/60 backdrop-blur-sm rounded-2xl border border-[#8B7355]/30 overflow-hidden shadow-2xl">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-[#8B7355] to-[#C9A87C] p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-normal text-white">Designer Exclusivo</h3>
                  <p className="text-xs text-white/80 font-light">Online agora</p>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 sm:h-[500px] overflow-y-auto p-6 space-y-4 bg-[#1A1410]">
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <Sparkles className="w-12 h-12 text-[#C9A87C] mx-auto mb-4" />
                    <p className="text-[#C9A87C] font-light">
                      Bem-vindo ao chat VIP! Descreva a joia que deseja criar e nossa equipe 
                      irá desenvolver propostas exclusivas para você.
                    </p>
                  </div>
                ) : (
                  messages.map((msg, index) => (
                    <div 
                      key={index}
                      className={`flex ${msg.isClient ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[80%] sm:max-w-[70%] p-4 rounded-2xl ${
                          msg.isClient 
                            ? 'bg-gradient-to-r from-[#8B7355] to-[#C9A87C] text-white' 
                            : 'bg-[#2A2419] text-[#E8DCC8] border border-[#8B7355]/30'
                        }`}
                      >
                        <p className="text-sm sm:text-base font-light">{msg.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-[#8B7355]/30 bg-[#2A2419]/80">
                <div className="flex gap-3">
                  <Textarea 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Descreva sua joia ideal: material, design, tema, detalhes..."
                    className="flex-1 bg-[#1A1410] border-[#8B7355]/30 text-[#E8DCC8] placeholder:text-[#C9A87C]/50 resize-none font-light"
                    rows={3}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] self-end"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
                <p className="text-xs text-[#8B7355] mt-2 font-light">
                  Pressione Enter para enviar, Shift+Enter para nova linha
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                'Descreva o tema ou animal que deseja',
                'Especifique o tipo de ouro preferido',
                'Mencione se deseja diamantes ou pedras',
              ].map((tip, index) => (
                <div 
                  key={index}
                  className="bg-[#2A2419]/60 backdrop-blur-sm p-4 rounded-xl border border-[#8B7355]/30 text-sm text-[#C9A87C] font-light"
                >
                  <Sparkles className="w-4 h-4 text-[#C9A87C] mb-2" />
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[#8B7355]/30 py-8 sm:py-12 px-4 bg-[#1A1410]">
        <div className="max-w-7xl mx-auto text-center text-[#8B7355] text-sm font-light">
          <p>{t('home.footer')}</p>
          <p className="mt-2">{t('home.footerDesc')}</p>
        </div>
      </footer>
    </div>
  );
}
