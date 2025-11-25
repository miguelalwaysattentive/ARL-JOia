'use client';

import Link from 'next/link';
import { Menu, X, Globe, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/language-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const languages = [
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const currentLanguage = languages.find((lang) => lang.code === language);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2A2419]/95 backdrop-blur-sm border-b border-[#8B7355]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo Aurelion - ARL (Maior e mais próximo) */}
          <Link href="/" className="flex items-center group">
            <div className="relative">
              {/* Logo refinado com letras ARL entrelaçadas - MAIOR */}
              <svg 
                width="140" 
                height="56" 
                viewBox="0 0 140 56" 
                className="group-hover:opacity-80 transition-opacity"
              >
                {/* A */}
                <path 
                  d="M 18 46 L 24 24 L 30 46 M 20 36 L 28 36" 
                  stroke="#C9A87C" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* R */}
                <path 
                  d="M 42 46 L 42 24 L 51 24 Q 57 24 57 30 Q 57 36 51 36 L 42 36 M 48 36 L 57 46" 
                  stroke="#C9A87C" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* L */}
                <path 
                  d="M 69 24 L 69 46 L 81 46" 
                  stroke="#C9A87C" 
                  strokeWidth="2" 
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute -bottom-1 left-0 right-0 text-center text-[10px] tracking-[0.4em] text-[#C9A87C] font-light">
                AURELION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className="text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide text-sm"
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/catalogo" 
              className="text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide text-sm"
            >
              {t('nav.catalog')}
            </Link>
            <Link 
              href="/vip" 
              className="text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide text-sm"
            >
              {t('nav.vip')}
            </Link>
            <Link 
              href="/register" 
              className="text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide text-sm"
            >
              {t('nav.register')}
            </Link>
            <Link 
              href="/chat" 
              className="text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide text-sm flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {t('nav.chat')}
            </Link>
          </div>

          {/* Language Selector & CTA Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#8B7355]/30 text-[#C9A87C] hover:bg-[#8B7355]/10 font-light"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {currentLanguage?.flag} {currentLanguage?.code.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#2A2419] border-[#8B7355]/30">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as any)}
                    className="text-[#C9A87C] hover:bg-[#8B7355]/20 cursor-pointer"
                  >
                    {lang.flag} {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button 
              asChild
              className="bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide border border-[#8B7355]/20 shadow-lg"
            >
              <Link href="/vip">{t('nav.becomeVip')}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#C9A87C] hover:text-[#E8DCC8] transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#2A2419]/98 border-t border-[#8B7355]/20">
          <div className="px-4 py-6 space-y-4">
            <Link 
              href="/" 
              className="block text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/catalogo" 
              className="block text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.catalog')}
            </Link>
            <Link 
              href="/vip" 
              className="block text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.vip')}
            </Link>
            <Link 
              href="/register" 
              className="block text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('nav.register')}
            </Link>
            <Link 
              href="/chat" 
              className="block text-[#C9A87C] hover:text-[#E8DCC8] transition-colors font-light tracking-wide py-2 flex items-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <MessageCircle className="w-4 h-4" />
              {t('nav.chat')}
            </Link>

            <div className="pt-4 border-t border-[#8B7355]/20">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full border-[#8B7355]/30 text-[#C9A87C] hover:bg-[#8B7355]/10 font-light mb-4"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    {currentLanguage?.flag} {currentLanguage?.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-[#2A2419] border-[#8B7355]/30 w-full">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setIsMenuOpen(false);
                      }}
                      className="text-[#C9A87C] hover:bg-[#8B7355]/20 cursor-pointer"
                    >
                      {lang.flag} {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button 
                asChild
                className="w-full bg-[#8B7355] hover:bg-[#6B5345] text-[#E8DCC8] font-light tracking-wide shadow-lg"
              >
                <Link href="/vip" onClick={() => setIsMenuOpen(false)}>
                  {t('nav.becomeVip')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
