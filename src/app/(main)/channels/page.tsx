'use client';

import AdvertBanner from '@/components/advert-banner';
import ContentCard from '@/components/content-card';
import { Button } from '@/components/ui/button';
import { channels, getMbcChannels, getRotanaChannels, getOtherChannels, getC10SatChannels } from '@/lib/data';
import { useEffect, useState, useMemo } from 'react';
import { Separator } from '@/components/ui/separator';
import ContentCardSkeleton from '@/components/content-card-skeleton';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';
import { CHANNELS_PAGE_CHIPS } from '@/lib/navigation-categories';

const FAVORITES_KEY = 'favorite_channels';
const CONTEXT_KEY = 'browsing_category_context';

export default function ChannelsPage() {
  const { t } = useLanguage();
  
  const categories = useMemo(() => {
    let index = 1;
    return CHANNELS_PAGE_CHIPS.map((chip) => {
      const base = chip.staticLabel ?? (chip.labelKey ? t(chip.labelKey) : chip.id);
      return {
        id: chip.id,
        label: chip.numbered ? `${String(index++).padStart(2, '0')}. ${base}` : base,
      };
    });
  }, [t]);

  const [activeCategoryId, setActiveCategoryId] = useState('all'); 
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    
    try {
        const storedFavorites = localStorage.getItem(FAVORITES_KEY);
        if (storedFavorites) {
          setFavorites(new Set(JSON.parse(storedFavorites)));
        }

        // Recover last browsing context if available
        const lastContext = sessionStorage.getItem(CONTEXT_KEY);
        if (lastContext && categories.some(c => c.id === lastContext)) {
            setActiveCategoryId(lastContext);
        }
    } catch(e) {}

    return () => clearTimeout(timer);
  }, [categories]);

  const handleFavoriteToggle = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(newFavorites)));
    } catch(e) {}
  };

  const displayedChannels = useMemo(() => {
    if (activeCategoryId === 'our-channels') {
      return channels.filter(channel => channel.category === 'OUR_CHANNELS');
    }
    if (activeCategoryId === 'favorites') {
      return channels.filter(channel => favorites.has(channel.id));
    }
    if (activeCategoryId === 'mbc') {
        return getMbcChannels();
    }
    if (activeCategoryId === 'rotana') {
        return getRotanaChannels();
    }
    if (activeCategoryId === 'other') {
        return getOtherChannels();
    }
    if (activeCategoryId === 'yiv') {
        return channels.filter(channel => channel.category === 'C10SAT' || channel.category === 'Yiv');
    }
    if (activeCategoryId === 'c10sat') {
        return getC10SatChannels();
    }
    return channels.filter(channel => channel.category !== 'OUR_CHANNELS');
  }, [activeCategoryId, favorites]);

  const handleCategoryClick = (categoryId: string) => {
    if (categoryId !== activeCategoryId) {
      setShowBanner(false);
      setLoading(true);
      setActiveCategoryId(categoryId);
      try {
        sessionStorage.setItem(CONTEXT_KEY, categoryId);
      } catch(e) {}
      setTimeout(() => setLoading(false), 500);
    }
  };

  const getChannelSubtitle = (channel: any) => {
    if (activeCategoryId === 'mbc') {
        const mbcChannels = getMbcChannels();
        const index = mbcChannels.findIndex(c => c.id === channel.id);
        if (index !== -1) return (index + 1).toString().padStart(4, '0');
    }
    if (activeCategoryId === 'rotana') {
        const rotanaChannels = getRotanaChannels();
        const index = rotanaChannels.findIndex(c => c.id === channel.id);
        if (index !== -1) return (index + 1).toString().padStart(4, '0');
    }
    if (activeCategoryId === 'other') {
        const otherChannels = getOtherChannels();
        const index = otherChannels.findIndex(c => c.id === channel.id);
        if (index !== -1) return (index + 1).toString().padStart(4, '0');
    }
    if (activeCategoryId === 'yiv' && (channel.category === 'C10SAT' || channel.category === 'Yiv')) {
        const yivChannels = channels.filter(c => c.category === 'C10SAT' || c.category === 'Yiv');
        const index = yivChannels.findIndex(c => c.id === channel.id);
        if (index !== -1) return (index + 1).toString().padStart(4, '0');
    }
    if (activeCategoryId === 'c10sat' && channel.category === 'C10SAT') {
        const c10Channels = getC10SatChannels();
        const index = c10Channels.findIndex(c => c.id === channel.id);
        if (index !== -1) return (index + 1).toString().padStart(4, '0');
    }
    return channel.number;
  };

  return (
    <div className="space-y-2">
      {!loading && showBanner && <AdvertBanner />}
      <div className="sticky top-16 bg-background/80 backdrop-blur-sm z-30 pt-2 space-y-1">
        <div className="px-4 md:px-8 flex gap-2 overflow-x-auto flex-nowrap pb-1 no-scrollbar">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              size="sm"
              variant={activeCategoryId === cat.id ? 'default' : 'secondary'}
              className={cn("rounded-full h-7 px-3 shrink-0 transition-colors", 
                activeCategoryId === cat.id && cat.id === 'mbc' && "bg-red-600 text-white hover:bg-red-700 border-transparent",
                activeCategoryId === cat.id && cat.id === 'rotana' && "bg-[#005203] text-white hover:bg-[#005203]/90 border-transparent",
                activeCategoryId === cat.id && cat.id === 'yiv' && "bg-[#FF5500] text-white hover:bg-[#FF5500]/90 border-transparent",
                activeCategoryId === cat.id && cat.id === 'c10sat' && "bg-black text-white hover:bg-black/90"
              )}
              onClick={() => handleCategoryClick(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </div>
        <Separator />
      </div>
      <div className="px-4 md:px-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-4">
        {loading
          ? Array.from({ length: 12 }).map((_, index) => (
              <ContentCardSkeleton key={index} type="channel" />
            ))
          : displayedChannels.map((channel) => (
              <ContentCard
                key={channel.id}
                id={channel.id}
                title={channel.name}
                subtitle={getChannelSubtitle(channel)}
                imageUrl={channel.logo}
                type="channel"
                isFavorite={favorites.has(channel.id)}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
      </div>
       { !loading && displayedChannels.length === 0 && (
        <div className="text-center text-muted-foreground pt-16">
          {activeCategoryId === 'favorites' ? (
            <>
              <p>{t('noFavoriteChannels')}</p>
              <p>{t('addFavoriteChannels')}</p>
            </>
          ) : (
            <p>No channels in this category.</p>
          )}
        </div>
      )}
    </div>
  );
}
