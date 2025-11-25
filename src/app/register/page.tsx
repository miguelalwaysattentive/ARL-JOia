'use client';

import { useState } from 'react';
import { Navbar } from '@/components/custom/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Sparkles, Mail, Phone, Globe, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export default function RegisterPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    interests: '',
    newsletter: false,
    terms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Conta criada com sucesso! Bem-vindo à Aurelion.');
  };

  return (
    <div className="min-h-screen bg-[#2A2419] text-[#E8DCC8]">
      <Navbar />

      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-6">
              <Sparkles className="w-4 h-4 text-[#C9A87C]" />
              <span className="text-xs sm:text-sm text-[#C9A87C] font-light tracking-wide">
                {t('register.subtitle')}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 tracking-wide text-[#E8DCC8]">
              {t('register.title')}
            </h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Form */}
            <div className="bg-[#3D3027]/40 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#8B7355]/30">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="fullName" className="text-[#E8DCC8] font-light mb-2 block">
                    {t('register.fullName')}
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="bg-[#2A2419] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C]"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-[#E8DCC8] font-light mb-2 block">
                    {t('register.email')}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#2A2419] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C] pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-[#E8DCC8] font-light mb-2 block">
                    {t('register.phone')}
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#2A2419] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C] pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="country" className="text-[#E8DCC8] font-light mb-2 block">
                    {t('register.country')}
                  </Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                    <Input
                      id="country"
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="bg-[#2A2419] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C] pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="interests" className="text-[#E8DCC8] font-light mb-2 block">
                    {t('register.interests')}
                  </Label>
                  <Textarea
                    id="interests"
                    rows={3}
                    placeholder={t('register.interestsPlaceholder')}
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    className="bg-[#2A2419] border-[#8B7355]/30 text-[#E8DCC8] focus:border-[#C9A87C] resize-none"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, newsletter: checked as boolean })
                      }
                      className="border-[#8B7355]/30 data-[state=checked]:bg-[#8B7355] data-[state=checked]:border-[#8B7355]"
                    />
                    <Label
                      htmlFor="newsletter"
                      className="text-sm text-[#C9A87C] font-light cursor-pointer leading-relaxed"
                    >
                      {t('register.newsletter')}
                    </Label>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      required
                      checked={formData.terms}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, terms: checked as boolean })
                      }
                      className="border-[#8B7355]/30 data-[state=checked]:bg-[#8B7355] data-[state=checked]:border-[#8B7355]"
                    />
                    <Label
                      htmlFor="terms"
                      className="text-sm text-[#C9A87C] font-light cursor-pointer leading-relaxed"
                    >
                      {t('register.terms')}
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide py-6 text-lg shadow-lg shadow-[#8B7355]/30"
                >
                  {t('register.submit')}
                </Button>
              </form>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#3D3027]/60 to-[#2A2419]/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#C9A87C]/30">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#C9A87C] to-[#8B7355] rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-normal text-[#E8DCC8]">{t('register.benefits')}</h2>
                </div>

                <ul className="space-y-4">
                  {[
                    'register.benefit1',
                    'register.benefit2',
                    'register.benefit3',
                    'register.benefit4',
                  ].map((key, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                      <span className="text-[#C9A87C] font-light leading-relaxed">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#3D3027]/40 backdrop-blur-sm p-6 rounded-2xl border border-[#8B7355]/30">
                <p className="text-sm text-[#C9A87C] font-light leading-relaxed">
                  Ao criar sua conta, você faz parte de uma comunidade exclusiva que valoriza luxo,
                  elegância e peças únicas. Receba atualizações sobre novas coleções, eventos
                  especiais e ofertas personalizadas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#8B7355]/30 py-8 sm:py-12 px-4 bg-[#2A2419]">
        <div className="max-w-7xl mx-auto text-center text-[#8B7355] text-sm font-light">
          <p>{t('home.footer')}</p>
          <p className="mt-2">{t('home.footerDesc')}</p>
        </div>
      </footer>
    </div>
  );
}
