'use client';

import Link from 'next/link';
import { Crown, Sparkles, Shield, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/custom/navbar';
import { useLanguage } from '@/contexts/language-context';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#2A2419] text-[#E8DCC8]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3D3027]/30 via-[#2A2419] to-[#2A2419]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#C9A87C]/10 blur-3xl rounded-full" />
        
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-6 sm:mb-8">
            <Sparkles className="w-4 h-4 text-[#C9A87C]" />
            <span className="text-xs sm:text-sm text-[#C9A87C] font-light tracking-wide">{t('home.badge')}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-light mb-6 sm:mb-8 leading-tight tracking-wide text-[#E8DCC8]">
            {t('home.title1')}
            <br />
            <span className="font-normal text-[#C9A87C]">
              {t('home.title2')}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#C9A87C] max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4 font-light">
            {t('home.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 sm:mb-24">
            <Button 
              asChild
              size="lg"
              className="w-full sm:w-auto bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-2xl shadow-[#8B7355]/20 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6"
            >
              <Link href="/catalogo">
                {t('home.exploreCatalog')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-[#8B7355]/30 text-[#C9A87C] hover:bg-[#8B7355]/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 font-light tracking-wide"
            >
              <Link href="/vip">
                <Crown className="mr-2 w-5 h-5" />
                {t('home.vipArea')}
              </Link>
            </Button>
          </div>

          {/* Product Preview */}
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A2419] via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200&h=600&fit=crop"
              alt="Peça de joalharia premium"
              className="w-full h-48 sm:h-64 md:h-96 object-cover rounded-2xl shadow-2xl border border-[#8B7355]/20"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-[#2A2419] to-[#3D3027]/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center mb-12 sm:mb-16 text-[#E8DCC8] tracking-wide">
            {t('home.twoExperiences')}
          </h2>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* Catálogo Público */}
            <div className="group relative bg-[#3D3027]/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#8B7355]/30 hover:border-[#C9A87C]/40 transition-all duration-300 hover:shadow-2xl hover:shadow-[#8B7355]/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A87C]/10 blur-3xl rounded-full" />
              
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#C9A87C] to-[#8B7355] rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>

                <h3 className="text-xl sm:text-2xl font-normal mb-3 sm:mb-4 text-[#E8DCC8]">{t('home.publicCatalog')}</h3>
                <p className="text-sm sm:text-base text-[#C9A87C] mb-6 leading-relaxed font-light">
                  {t('home.publicDesc')}
                </p>

                <ul className="space-y-3 mb-6 sm:mb-8">
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <Sparkles className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.gold18k')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <Sparkles className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.diamonds')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <Sparkles className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.pricesFrom')}</span>
                  </li>
                </ul>

                <Button 
                  asChild
                  className="w-full bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide transition-all"
                >
                  <Link href="/catalogo">
                    {t('home.viewCatalog')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Área VIP */}
            <div className="group relative bg-gradient-to-br from-[#3D3027]/80 to-[#2A2419]/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#C9A87C]/40 hover:border-[#C9A87C]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-[#8B7355]/20">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#C9A87C]/20 blur-3xl rounded-full" />
              
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#C9A87C] to-[#8B7355] rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[#8B7355]/30">
                  <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>

                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <h3 className="text-xl sm:text-2xl font-normal text-[#E8DCC8]">{t('home.vipExperience')}</h3>
                  <span className="px-2 py-1 bg-[#8B7355]/20 text-[#C9A87C] text-xs font-light tracking-wide rounded-full">{t('home.premium')}</span>
                </div>

                <p className="text-sm sm:text-base text-[#C9A87C] mb-6 leading-relaxed font-light">
                  {t('home.vipDesc')}
                </p>

                <ul className="space-y-3 mb-6 sm:mb-8">
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <MessageCircle className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.exclusiveChat')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <MessageCircle className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.fullCustomization')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-[#C9A87C] font-light">
                    <MessageCircle className="w-5 h-5 text-[#C9A87C] flex-shrink-0 mt-0.5" />
                    <span>{t('home.artisanal')}</span>
                  </li>
                </ul>

                <div className="bg-[#8B7355]/10 border border-[#8B7355]/30 rounded-xl p-4 mb-6">
                  <p className="text-xs sm:text-sm text-[#C9A87C] font-light tracking-wide mb-1">{t('home.vipInvestment')}</p>
                  <p className="text-2xl sm:text-3xl font-normal text-[#C9A87C]">€500</p>
                  <p className="text-xs text-[#8B7355] mt-1 font-light">{t('home.prepayment')}</p>
                </div>

                <Button 
                  asChild
                  className="w-full bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-lg shadow-[#8B7355]/30"
                >
                  <Link href="/vip">
                    <Crown className="mr-2 w-4 h-4" />
                    {t('home.becomeVip')}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 sm:py-24 px-4 bg-[#2A2419]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center mb-6 sm:mb-8 text-[#E8DCC8] tracking-wide">
            {t('home.premiumMaterials')}
          </h2>
          <p className="text-base sm:text-lg text-[#C9A87C] text-center max-w-3xl mx-auto mb-12 sm:mb-16 font-light">
            {t('home.materialsDesc')}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: t('home.yellowGold'),
                description: t('home.yellowGoldDesc'),
                color: 'from-[#FFD700] to-[#FFA500]',
              },
              {
                title: t('home.whiteGold'),
                description: t('home.whiteGoldDesc'),
                color: 'from-[#E5E4E2] to-[#C0C0C0]',
              },
              {
                title: t('home.roseGold'),
                description: t('home.roseGoldDesc'),
                color: 'from-[#E0BFB8] to-[#C9A87C]',
              },
            ].map((material, index) => (
              <div 
                key={index}
                className="group bg-[#3D3027]/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#8B7355]/30 hover:border-[#C9A87C]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#8B7355]/10"
              >
                <div className={`w-full h-32 sm:h-40 bg-gradient-to-br ${material.color} rounded-xl mb-6 group-hover:scale-105 transition-transform shadow-lg`} />
                <h3 className="text-lg sm:text-xl font-normal mb-3 text-[#E8DCC8]">{material.title}</h3>
                <p className="text-sm sm:text-base text-[#C9A87C] font-light">{material.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-[#3D3027]/30 to-[#2A2419]">
        <div className="max-w-4xl mx-auto text-center">
          <Crown className="w-12 h-12 sm:w-16 sm:h-16 text-[#C9A87C] mx-auto mb-6 sm:mb-8" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 sm:mb-8 text-[#E8DCC8] tracking-wide">
            {t('home.readyToCreate')}
          </h2>
          <p className="text-base sm:text-lg text-[#C9A87C] mb-8 sm:mb-12 leading-relaxed font-light">
            {t('home.joinElite')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              asChild
              size="lg"
              className="w-full sm:w-auto bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-2xl shadow-[#8B7355]/20 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6"
            >
              <Link href="/vip">
                <Crown className="mr-2 w-5 h-5" />
                {t('home.vipAccess')}
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-[#8B7355]/30 text-[#C9A87C] hover:bg-[#8B7355]/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 font-light tracking-wide"
            >
              <Link href="/catalogo">{t('home.viewPublicCatalog')}</Link>
            </Button>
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
