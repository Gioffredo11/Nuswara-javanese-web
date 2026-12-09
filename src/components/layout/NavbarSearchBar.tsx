'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useFocusTrap } from '@/components/ui/useFocusTrap';
import {
  Search,
  X,
  History,
  Sparkles,
} from 'lucide-react';
import {
  useSmartSearchIndex,
  smartSearch,
  type SmartSearchItem,
  type SmartSearchResult,
  type SearchCategory as SmartCategory,
} from '@/lib/smartSearch';

export type SearchCategory = 'all' | SmartCategory;
export type SearchItem = SmartSearchItem;
export const useSearchIndex = useSmartSearchIndex;

const POPULAR_SLUGS = [
  'sakral-candi-borobudur',
  'kuliner-lumpia-semarang',
  'sakral-dataran-tinggi-dieng',
  'tokoh-ra-kartini',
  'kuliner-tempe-mendoan-banyumas',
  'wayang-gatotkaca',
  'sakral-candi-cetho',
  'kuliner-nasi-liwet-solo',
];

const AI_EXAMPLE_PROMPTS = [
  'candi mirip piramida',
  'gorengan tempe tipis',
  'wayang bisa terbang',
  'tempat dingin di atas awan',
];

/**
 * YouTube-style search dropdown with smart semantic description matching for desktop navbar
 */
export function NavbarSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const searchIndex = useSmartSearchIndex();

  // Smart semantic + fuzzy search results
  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return smartSearch(searchIndex, query).slice(0, 8);
  }, [searchIndex, query]);

  // Top popular suggestions formatted like YouTube recent / trending items
  const popularSuggestions = useMemo<SmartSearchResult[]>(() => {
    return POPULAR_SLUGS
      .map((slug) => searchIndex.find((item) => item.id === slug))
      .filter((item): item is SmartSearchItem => Boolean(item))
      .map((item) => ({ item, score: 100 }));
  }, [searchIndex]);

  // Active items displayed in the dropdown
  const displayedItems = useMemo(() => {
    return query.trim() ? searchResults : popularSuggestions;
  }, [query, popularSuggestions, searchResults]);

  // Handle outside click to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Global hotkey: Ctrl+Enter / Cmd+Enter or "/" to focus search input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && document.activeElement !== inputRef.current) ||
        (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA')
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Reset selected index when displayed items change
  useEffect(() => {
    setSelectedIndex(0);
  }, [displayedItems]);

  const handleSelect = useCallback(
    (href: string) => {
      setIsOpen(false);
      setQuery('');
      inputRef.current?.blur();
      router.push(href);
    },
    [router]
  );

  // Keyboard navigation within dropdown
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown') {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (displayedItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % displayedItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + displayedItems.length) % displayedItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = displayedItems[selectedIndex];
      if (target) {
        handleSelect(target.item.href);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex-1 transition-[max-width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        isOpen
          ? 'max-w-[205px] sm:max-w-[260px] md:max-w-[320px]'
          : 'max-w-[170px] sm:max-w-[220px] md:max-w-[260px]'
      }`}
    >
      {/* Search Input Bar */}
      <div
        className={`group relative flex items-center bg-[#150F0A]/85 hover:bg-[#1C140E] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 border ${
          isOpen
            ? 'border-[#ECC47E] shadow-[0_0_15px_rgba(236,196,126,0.3)] ring-1 ring-[#ECC47E]/40'
            : 'border-[#C59B53]/35 hover:border-[#ECC47E]/65'
        }`}
      >
        <Search
          className={`w-3.5 h-3.5 shrink-0 mr-1.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isOpen ? 'text-[#ECC47E] scale-110' : 'text-[#C59B53] group-hover:text-[#ECC47E]'
          }`}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleInputKeyDown}
          placeholder="Cari nama atau ciri..."
          className="w-full bg-transparent text-xs text-[#F5EFE6] placeholder-[#8C8275] focus:outline-none selection:bg-[#C59B53]/30 truncate"
          aria-label="Cari nama atau deskripsikan tempat sakral, kuliner, tokoh, dan wayang"
        />

        {/* Clear Button or Hotkey Badge */}
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="p-0.5 rounded-full hover:bg-white/10 text-[#8C8275] hover:text-[#ECC47E] transition-colors cursor-pointer shrink-0 ml-1"
            title="Hapus pencarian"
          >
            <X className="w-3 h-3" />
          </button>
        ) : (
          <kbd className="hidden md:inline-flex items-center text-[9px] font-mono font-medium text-[#8C8275] bg-[#221810] border border-[#C59B53]/25 px-1.5 py-0.5 rounded-sm shrink-0 ml-1 whitespace-nowrap">
            Ctrl + Enter
          </kbd>
        )}
      </div>

      {/* YouTube-Style Autocomplete Floating Dropdown with Smart Context */}
      <div
        inert={!isOpen ? true : undefined}
        aria-hidden={!isOpen}
        className={`absolute left-0 top-full mt-2 w-[calc(100vw-2.5rem)] sm:w-[400px] md:w-[440px] max-w-[460px] rounded-2xl bg-[#110C08]/98 backdrop-blur-2xl border border-[#C59B53]/45 shadow-[0_20px_60px_rgba(0,0,0,0.95),0_0_20px_rgba(197,155,83,0.15)] py-2 z-50 overflow-hidden origin-top-left transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 scale-[0.96] pointer-events-none invisible'
        }`}
      >
        {/* Smart Hint Strip */}
        <div className="px-3 pb-1.5 mb-1 border-b border-[#C59B53]/15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#C59B53]">
            <Sparkles className="w-3 h-3 text-[#ECC47E] shrink-0" />
            <span>
              {query.trim()
                ? `Pencarian Pintar (${displayedItems.length} cocok)`
                : 'Lupa namanya? Ketik ciri atau deskripsinya'}
            </span>
          </div>
          {!query.trim() && (
            <button
              type="button"
              onClick={() => {
                setQuery(AI_EXAMPLE_PROMPTS[0]);
                inputRef.current?.focus();
              }}
              className="text-[10px] text-[#8C8275] hover:text-[#ECC47E] transition-colors truncate cursor-pointer"
            >
              cth: &ldquo;{AI_EXAMPLE_PROMPTS[0]}&rdquo;
            </button>
          )}
        </div>

        {/* Results List */}
        <div ref={listRef} className="max-h-[360px] overflow-y-auto space-y-0.5 custom-scrollbar px-1">
          {query.trim() && displayedItems.length === 0 ? (
            <div className="text-center py-7 px-4">
              <p className="text-xs text-[#8C8275]">
                Tidak ditemukan kecocokan untuk &ldquo;<span className="text-[#ECC47E] font-medium">{query}</span>&rdquo;
              </p>
              <p className="text-[11px] text-[#6E665C] mt-1 font-serif italic">
                Coba deskripsi lain seperti &ldquo;candi mirip piramida&rdquo;, &ldquo;gorengan tempe tipis&rdquo;, atau &ldquo;wayang bisa terbang&rdquo;.
              </p>
            </div>
          ) : (
            displayedItems.map(({ item, matchReason }, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.href)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{ transitionDelay: isOpen ? `${idx * 18}ms` : '0ms' }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none text-left cursor-pointer group ${
                    isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
                  } ${
                    isSelected
                      ? 'bg-[#251A10]'
                      : 'hover:bg-[#1E140C]'
                  }`}
                >
                  {/* Left Icon & Text Content */}
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    {query.trim() ? (
                      <Search
                        className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                          isSelected ? 'text-[#ECC47E]' : 'text-[#8C8275] group-hover:text-[#ECC47E]'
                        }`}
                      />
                    ) : (
                      <History
                        className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                          isSelected ? 'text-[#ECC47E]' : 'text-[#8C8275] group-hover:text-[#ECC47E]'
                        }`}
                      />
                    )}

                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-medium truncate transition-colors ${
                          isSelected ? 'text-[#FFF2DC]' : 'text-[#F5EFE6] group-hover:text-[#FFF2DC]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#8C8275] font-sans truncate">
                        {item.subtitle}
                      </div>
                      {query.trim().length >= 3 && matchReason && (
                        <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-[#C59B53] truncate">
                          <Sparkles className="w-2.5 h-2.5 shrink-0 text-[#ECC47E]" />
                          <span className="truncate">{matchReason}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Preview Thumbnail (YouTube style) */}
                  {item.image && (
                    <div className="relative w-12 h-7.5 sm:w-13 sm:h-8 rounded-[4px] overflow-hidden bg-black/60 border border-[#C59B53]/20 group-hover:border-[#ECC47E]/45 shrink-0 transition-colors shadow-sm">
                      <Image
                        src={item.image}
                        alt="" aria-hidden="true"
                        fill
                        sizes="52px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Minimalist Footer Tip */}
        <div className="mt-1 pt-1.5 px-3 border-t border-[#C59B53]/20 flex items-center justify-between text-[9px] font-mono text-[#786E62]">
          <span>Gunakan ↑ ↓ navigasi</span>
          <span>ESC untuk menutup</span>
        </div>
      </div>
    </div>
  );
}

/**
 * YouTube-style Mobile Search Modal with smart semantic description matching
 */
export function MobileSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchIndex = useSmartSearchIndex();
  useFocusTrap(isOpen, dialogRef);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return smartSearch(searchIndex, query).slice(0, 10);
  }, [searchIndex, query]);

  const popularSuggestions = useMemo<SmartSearchResult[]>(() => {
    return POPULAR_SLUGS
      .map((slug) => searchIndex.find((item) => item.id === slug))
      .filter((item): item is SmartSearchItem => Boolean(item))
      .map((item) => ({ item, score: 100 }));
  }, [searchIndex]);

  const displayedItems = useMemo(() => {
    return query.trim() ? searchResults : popularSuggestions;
  }, [query, popularSuggestions, searchResults]);

  const handleSelect = (href: string) => {
    onClose();
    setQuery('');
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col justify-start sm:justify-center p-3 sm:p-6 bg-black/85 modal-backdrop-enter"
    >
      <div className="relative w-full max-w-lg mx-auto rounded-3xl bg-[#0F0B07] border border-[#C59B53]/40 shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-3 sm:p-4 flex flex-col max-h-[85vh] overflow-hidden modal-card-enter">
        {/* Header with Search Input & Close button */}
        <div className="flex items-center gap-2 pb-3 border-b border-[#C59B53]/25">
          <div className="relative flex-1 flex items-center bg-[#17110C] rounded-full px-3 py-2 border border-[#C59B53]/40 focus-within:border-gold-light focus-within:ring-1 focus-within:ring-gold-light/40">
            <Search className="w-4 h-4 text-[#C59B53] mr-2 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau ciri-cirinya..."
              className="w-full bg-transparent text-sm text-[#F5EFE6] placeholder-[#8C8275] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded-full text-[#8C8275] hover:text-[#ECC47E]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-[#1A120B] text-[#A89F91] hover:text-white border border-[#C59B53]/30 shrink-0 cursor-pointer"
            title="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Smart Hint & Clickable Examples when empty */}
        <div className="pt-2 pb-1.5 border-b border-[#C59B53]/15 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#C59B53] px-1">
            <Sparkles className="w-3 h-3 text-[#ECC47E] shrink-0" />
            <span>
              {query.trim()
                ? `Pencarian Pintar (${displayedItems.length} cocok)`
                : 'Lupa namanya? Ketik saja deskripsi atau ciri yang kamu ingat'}
            </span>
          </div>
          {!query.trim() && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-1 pb-0.5">
              {AI_EXAMPLE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    setQuery(prompt);
                    inputRef.current?.focus();
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#19120C] border border-[#C59B53]/25 text-[10.5px] text-[#C59B53] hover:text-[#ECC47E] hover:border-[#ECC47E]/50 whitespace-nowrap cursor-pointer shrink-0 transition-colors"
                >
                  &ldquo;{prompt}&rdquo;
                </button>
              ))}
            </div>
          )}
        </div>

        {/* YouTube-Style Suggestions List */}
        <div className="flex-1 overflow-y-auto space-y-0.5 py-2 custom-scrollbar">
          {query.trim() && displayedItems.length === 0 ? (
            <div className="text-center py-8 px-3">
              <p className="text-sm text-[#8C8275]">
                Tidak ada hasil untuk &ldquo;<span className="text-[#ECC47E] font-medium">{query}</span>&rdquo;
              </p>
              <p className="text-xs text-[#6E665C] mt-1 font-serif italic">
                Coba ketik ciri seperti &ldquo;candi mirip piramida&rdquo;, &ldquo;gorengan tempe tipis&rdquo;, atau &ldquo;wayang bisa terbang&rdquo;.
              </p>
            </div>
          ) : (
            displayedItems.map(({ item, matchReason }) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.href)}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#251A10] transition-colors text-left cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  {query.trim() ? (
                    <Search className="w-4 h-4 mt-0.5 text-[#8C8275] group-hover:text-[#ECC47E] shrink-0" />
                  ) : (
                    <History className="w-4 h-4 mt-0.5 text-[#8C8275] group-hover:text-[#ECC47E] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[#F5EFE6] group-hover:text-[#FFF2DC] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#8C8275] font-sans truncate">
                      {item.subtitle}
                    </div>
                    {query.trim().length >= 3 && matchReason && (
                      <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-[#C59B53] truncate">
                        <Sparkles className="w-2.5 h-2.5 shrink-0 text-[#ECC47E]" />
                        <span className="truncate">{matchReason}</span>
                      </div>
                    )}
                  </div>
                </div>

                {item.image && (
                  <div className="relative w-12 h-8 rounded-[4px] overflow-hidden bg-black/60 border border-[#C59B53]/25 group-hover:border-[#ECC47E]/45 shrink-0 shadow-sm">
                    <Image
                      src={item.image}
                      alt="" aria-hidden="true"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default NavbarSearchBar;
