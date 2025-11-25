'use client';

import { Navbar } from '@/components/custom/navbar';
import { products, getMaterialLabel, getThemeLabel } from '@/lib/products-data';
import { Button } from '@/components/ui/button';
import { Crown, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/language-context';

export default function CatalogoPage() {
  const { t } = useLanguage();
  
  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-PT');
  };

  return (
    <div className="min-h-screen bg-[#1A1410] text-[#E8DCC8]">
      <Navbar />

      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 bg-gradient-to-b from-[#2A2419]/30 to-[#1A1410]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B7355]/20 border border-[#C9A87C]/30 mb-6">
            <Sparkles className="w-4 h-4 text-[#C9A87C]" />
            <span className="text-sm text-[#C9A87C] font-light tracking-wide">{t('catalog.subtitle')}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 text-[#E8DCC8]">
            {t('catalog.title')}
          </h1>

          <p className="text-base sm:text-lg text-[#C9A87C] max-w-3xl mx-auto mb-8 font-light">
            {t('catalog.subtitle')}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product) => (
              <div 
                key={product.id}
                className="group bg-[#2A2419]/60 backdrop-blur-sm rounded-2xl border border-[#8B7355]/30 hover:border-[#C9A87C]/40 transition-all duration-300 hover:shadow-2xl hover:shadow-[#8B7355]/10 overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img 
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/80 via-[#1A1410]/30 to-transparent" />
                  
                  {product.hasDiamonds && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-[#8B7355]/90 backdrop-blur-sm rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-white" />
                      <span className="text-xs font-light text-white tracking-wide">{t('catalog.diamonds')}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-normal mb-1 text-[#E8DCC8]">{product.name}</h3>
                      <p className="text-sm text-[#C9A87C] font-light">{getThemeLabel(product.theme)}</p>
                    </div>
                  </div>

                  <p className="text-sm text-[#C9A87C] mb-4 line-clamp-2 font-light">
                    {product.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#C9A87C] font-light">{t('catalog.material')}:</span>
                      <span className="text-[#E8DCC8] font-normal">{getMaterialLabel(product.material)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#C9A87C] font-light">{t('catalog.diamonds')}:</span>
                      <span className="text-[#E8DCC8] font-normal">{product.hasDiamonds ? t('catalog.yes') : t('catalog.no')}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#8B7355]/30">
                    <div>
                      <p className="text-xs text-[#C9A87C] mb-1 font-light">Preço</p>
                      <p className="text-2xl font-normal text-[#C9A87C]">€{formatPrice(product.price)}</p>
                    </div>
                    <Button 
                      className="bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-lg shadow-[#8B7355]/30"
                    >
                      {t('catalog.viewDetails')}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP CTA */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-[#1A1410] to-[#2A2419]/30">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#3D3027]/60 to-[#2A2419]/60 backdrop-blur-sm p-8 sm:p-12 rounded-3xl border border-[#8B7355]/30 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A87C]/20 blur-3xl rounded-full" />
            
            <div className="relative text-center">
              <Crown className="w-12 h-12 sm:w-16 sm:h-16 text-[#C9A87C] mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-light mb-4 text-[#E8DCC8]">
                {t('home.readyToCreate')}
              </h2>
              <p className="text-base sm:text-lg text-[#C9A87C] mb-8 max-w-2xl mx-auto font-light">
                {t('home.vipDesc')}
              </p>
              <Button 
                asChild
                size="lg"
                className="bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-2xl shadow-[#8B7355]/30 text-lg px-8 py-6"
              >
                <Link href="/vip">
                  <Crown className="mr-2 w-5 h-5" />
                  {t('home.vipAccess')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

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
