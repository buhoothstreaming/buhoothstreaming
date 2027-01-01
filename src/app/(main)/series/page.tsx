'use client';

import AdvertBanner from '@/components/advert-banner';
import ContentCard from '@/components/content-card';
import { Button } from '@/components/ui/button';
import { series } from '@/lib/data';
import { useEffect, useState, useMemo } from 'react';
import { Separator } from '@/components/ui/separator';
import ContentCardSkeleton from '@/components/content-card-skeleton';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';
import type { Series } from '@/lib/types';
import { SERIES_PAGE_CHIPS } from '@/lib/navigation-categories';

const FAVORITES_KEY = 'favorite_series';
const ADULT_CONTENT_KEY = 'hide_adult_content';

const FANTASY_EXCLUDED_IDS = new Set([
  'mouhibos-s-show',
  'the-voices-are-over',
  'yomyat-daaboul-wa-alishko',
  'florensa',
  'miraculous',
  'yeni-sunucu',
  'yomyat-d-television-x-al-jameel',
  'yomyat-cn-johnny-al-jameel',
  'mystreet',
  'chloe-the-butterfly-girl',
  'leo-and-merae',
  'nqrl',
  'd4',
  'ahmad-hero',
  'blades-magic',
  'ahmedIr-family',
  'telegachers',
  'the-music-freaks',
  'valeria-and-erick',
  'super-craft',
  'diamond-craft',
  'giant-blocks',
  'mustafa-gameover-hardcore',
  'pixel-craft',
  'road-to-the-warden',
  'clans-craft',
  'sky-craft',
  'kingdom-of-dragons',
  'real-craft',
  'dream-craft',
]);

const COMEDY_EXCLUDED_IDS = new Set([
  'the-voices-are-over',
  'yomyat-cn-johnny-al-jameel',
  'yomyat-d-television-x-al-jameel',
  'chloe-the-butterfly-girl',
  'yomyat-fawazeer',
  'yomyat-daaboul-wa-alishko',
  'ahmedIr-family',
  'the-music-freaks',
  'telegachers',
  'yeni-sunucu',
  'leo-and-merae',
  'nqrl',
  'deviantart-arabic',
  'troll-robber',
  'mouhibos-s-show',
  'poor-snake-find-home',
  'poor-snake-troll',
  'troll-pencil',
  'yomyat-hamody-saif',
  'ahmad-hero',
  'd4',
  'lola-mila',
  'wednesday',
  'the-purge',
  'bobby-world',
  'mystreet',
  'blades-magic',
  'dude-thats-my-ghost',
  'in-your-arms',
  'criminart',
  'kuu-kuu-harajuku',
  'xo-kitty',
  'boyfriend-on-demand',
  'epic-center',
  'ghalaba-craft',
  'django',
  'lastcraft',
  'crazy-craft',
  'super-craft',
  'pixel-craft',
  'biome-craft',
  'sky-craft',
  'earth-craft',
  'infinity-craft',
  'drone-craft',
  'real-craft',
  'dream-craft',
]);

const DRAMA_EXCLUDED_IDS = new Set([
  'yeni-sunucu',
  'leo-and-merae',
  'florensa',
  'yomyat-cn-johnny-al-jameel',
  'yomyat-hamody-saif',
  'yomyat-d-television-x-al-jameel',
  'chloe-the-butterfly-girl',
  'the-voices-are-over',
  'dont-mess-with-the-angel',
  'the-purge',
  'squid-game',
  'abousi-al-jameel',
  'mystery-lies',
  'yomyat-saleh-yasser',
  'mystreet',
  'garteam',
  'in-your-arms',
  'criminart',
  'musical-tendencies',
  'xo-kitty',
  'valeria-and-erick',
  'boyfriend-on-demand',
  'chasing-shadows',
  'the-remarried-empress',
  'ghalaba-craft',
  'django',
  'lastcraft',
  'mustafa-gameover-hardcore',
]);

export default function SeriesPage() {
  const { t, language } = useLanguage();

  const [activeChip, setActiveChip] = useState('');
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showBanner, setShowBanner] = useState(true);
  const [hideAdult, setHideAdult] = useState(true);
  const [shuffledSeries, setShuffledSeries] = useState<Series[]>([]);

  // Local helper to ensure unique series by ID
  const getUniqueSeries = (items: Series[]) => {
    const seen = new Set();
    return items.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  };

  useEffect(() => {
    const uniqueList = getUniqueSeries(series);
    setShuffledSeries([...uniqueList].sort(() => Math.random() - 0.5));

    const timer = setTimeout(() => setLoading(false), 1500);

    const syncSettings = () => {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(new Set(JSON.parse(storedFavorites)));
      }
      const storedHideAdult = localStorage.getItem(ADULT_CONTENT_KEY);
      if (storedHideAdult !== null) {
        setHideAdult(JSON.parse(storedHideAdult));
      }
    };

    syncSettings();

    window.addEventListener('focus', syncSettings);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', syncSettings);
    };
  }, []);

  const chips = useMemo(() => {
    let index = 1;
    return SERIES_PAGE_CHIPS
      .filter((chip) => !chip.adultOnly || !hideAdult)
      .map((chip) => {
        const base = chip.staticLabel ?? (chip.labelKey ? t(chip.labelKey) : chip.id);
        return {
          id: chip.id,
          label: chip.numbered ? `${String(index++).padStart(2, '0')}. ${base}` : base,
        };
      });
  }, [t, hideAdult]);

  useEffect(() => {
    if (chips.length > 1 && (!activeChip || !chips.some(c => c.label === activeChip))) {
        setActiveChip(chips[1].label);
    }
  }, [chips, activeChip]);

  const handleFavoriteToggle = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(newFavorites)));
  };

  const formatPremiereDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-US';
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };
  
  const displayedSeries = useMemo(() => {
    const activeCategory = chips.find(c => c.label === activeChip)?.id;
    if (!activeCategory) return [];

    let filteredSeries = shuffledSeries;

    if (activeCategory === 'd-television') {
      filteredSeries = shuffledSeries.filter(item =>
        ['yomyat-cn-johnny-al-jameel', 'yomyat-daaboul-wa-alishko', 'yomyat-d-television-x-al-jameel', 'yomyat-hamody-saif', 'garteam', 'ace-food-anime-kitchen', 'd4', 'epic-center'].includes(item.id)
      );
    } else if (activeCategory === '4entertainment') {
      filteredSeries = shuffledSeries.filter(item => 
        item.category === '4Entertainment' || 
        item.category === 'MineScope' || 
        item.category === 'Verta' ||
        item.category === 'VIVA' ||
        item.subCategories?.includes('4Entertainment') ||
        item.id === 'valeria-and-erick' ||
        item.id === 'yomyat-daaboul-wa-alishko' ||
        item.id === 'yomyat-hamody-saif' ||
        item.id === 'kaido-moon-craft' ||
        item.id === 'sharara-show' ||
        item.category === 'VirginsOne' ||
        item.id === 'mystery-lies' ||
        item.id === 'bobby-world' ||
        item.id === 'the-purge' ||
        item.id === 'kvgd69' ||
        item.id === 'blades-magic' ||
        item.id === 'mystreet' ||
        item.id === 'yuzumi-rinelia' ||
        item.id === 'karusel-disney-9' ||
        item.id === 'speedpaint'
      );
    } else if (activeCategory === 'r-plus') {
      filteredSeries = shuffledSeries.filter(item => item.category === 'R+' || item.subCategories?.includes('R+') || item.id === 'valeria-and-erick');
    } else if (activeCategory === 'verta') {
      filteredSeries = shuffledSeries.filter(item => item.category === 'Verta' || item.category === 'VIVA' || item.subCategories?.includes('VIVA') || item.subCategories?.includes('Viva'));
    } else if (activeCategory === 'kidztoonz') {
      filteredSeries = shuffledSeries.filter(item => ['d4', 'ahmad-hero', 'yomyat-daaboul-wa-alishko'].includes(item.id));
    } else if (activeCategory === 'virginsone') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'VirginsOne');
    } else if (activeCategory === 'netflix') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Netflix');
    } else if (activeCategory === 'canal-plus') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Canal+' || item.subCategories?.includes('Canal+'));
    } else if (activeCategory === 'sky') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Sky' || item.subCategories?.includes('Sky'));
    } else if (activeCategory === 'mbc-shahid') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'MBC Shahid');
    } else if (activeCategory === 'youth-classics') {
        filteredSeries = shuffledSeries.filter(item => 
          item.category === 'Youth Classics' || 
          ['mystery-lies', 'the-music-freaks', 'telegachers', 'love-island-minescope', 'bobby-world', 'the-purge', 'kvgd69', 'blades-magic', 'mystreet', 'yuzumi-rinelia', 'karusel-disney-9', 'speedpaint', 'in-your-arms', 'big-brother-minescope', 'minescope-music', 'minescope-creative-series', 'deviantart-arabic'].includes(item.id)
        );
    } else if (activeCategory === 'animation') {
      filteredSeries = shuffledSeries.filter(item => item.category === 'رسوم متحركة');
    } else if (activeCategory === 'fantasy') {
        filteredSeries = shuffledSeries.filter(item => !FANTASY_EXCLUDED_IDS.has(item.id) && (item.category === 'Fantasy Series' || item.id === 'blades-magic' || item.id === 'mystreet' || item.genres.includes('Fantasy')));
    } else if (activeCategory === 'telenovelas') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Telenovelas' || item.subCategories?.includes('Telenovelas') || item.genres.includes('Telenovela'));
    } else if (activeCategory === 'comedy') {
        filteredSeries = shuffledSeries.filter(item => !COMEDY_EXCLUDED_IDS.has(item.id) && (item.category === 'Comedy Series' || item.id === 'abousi-al-jameel' || item.id === 'yomyat-saleh-yasser' || item.id === 'blades-magic' || item.genres.includes('Comedy')));
    } else if (activeCategory === 'drama') {
        filteredSeries = shuffledSeries.filter(item => !DRAMA_EXCLUDED_IDS.has(item.id) && (item.category === 'Drama Series' || item.genres.includes('Drama')));
    } else if (activeCategory === 'romantic') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Romantic Series' || item.category === 'مسلسلات رومانسية' || item.subCategories?.includes('Romantic Series') || item.subCategories?.includes('مسلسلات رومانسية'));
    } else if (activeCategory === 'action') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Action Series' || item.category === 'مسلسلات الأكشن' || item.subCategories?.includes('Action Series') || item.subCategories?.includes('مسلسلات الأكشن'));
    } else if (activeCategory === 'crime') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Crime Series' || item.category === 'مسلسلات جريمة' || item.subCategories?.includes('Crime Series') || item.subCategories?.includes('مسلسلات جريمة'));
    } else if (activeCategory === 'turkish') {
        filteredSeries = shuffledSeries.filter(item => item.category === 'Turkish Series' || item.category === 'مسلسلات تركية' || item.subCategories?.includes('Turkish Series') || item.subCategories?.includes('مسلسلات تركية') || item.audioTracks?.includes('Turkish'));
    } else if (activeCategory === 'asian') {
        filteredSeries = shuffledSeries.filter(item =>
          item.category === 'Asian Series' ||
          item.category === 'مسلسلات آسيوية' ||
          item.category === 'Korean Series' ||
          item.category === 'مسلسلات كورية' ||
          item.category === 'Japanese Series' ||
          item.category === 'مسلسلات يابانية' ||
          item.subCategories?.includes('Asian Series') ||
          item.subCategories?.includes('مسلسلات آسيوية') ||
          item.subCategories?.includes('Korean Series') ||
          item.subCategories?.includes('مسلسلات كورية') ||
          item.subCategories?.includes('Japanese Series') ||
          item.subCategories?.includes('مسلسلات يابانية') ||
          item.audioTracks?.includes('Korean') ||
          item.audioTracks?.includes('Japanese')
        );
    } else if (activeCategory === 'ramadan') {
      filteredSeries = shuffledSeries.filter(item => item.category === 'Ramadan' || item.id === 'tango' || item.id === 'cello' || item.id === 'julia' || item.id === 'abousi-al-jameel' || item.id === 'yomyat-fawazeer');
    } else if (activeCategory === 'adult-toggle') {
        filteredSeries = shuffledSeries.filter(item => item.ageRating >= 18);
    } else if (activeCategory === 'favorites') {
        filteredSeries = shuffledSeries.filter(item => favorites.has(item.id));
    }
    
    if (hideAdult && activeCategory !== 'adult-toggle') {
      filteredSeries = filteredSeries.filter(item => item.ageRating < 18);
    }
    
    return filteredSeries;
  }, [activeChip, chips, favorites, hideAdult, shuffledSeries]);

  const handleChipClick = (chip: string) => {
    if (chip !== activeChip) {
      setShowBanner(false);
      setLoading(true);
      setActiveChip(chip);
      const uniqueList = getUniqueSeries(series);
      setShuffledSeries([...uniqueList].sort(() => Math.random() - 0.5));
      setTimeout(() => setLoading(false), 500);
    }
  };

  return (
    <div className="space-y-2">
      {!loading && showBanner && <AdvertBanner />}
      <div className="sticky top-16 bg-background/80 backdrop-blur-sm z-30 pt-2 space-y-1">
        <div className="px-4 md:px-8 flex gap-2 overflow-x-auto flex-nowrap pb-1 no-scrollbar">
          {chips.map((chip) => (
            <Button
              key={chip.id}
              size="sm"
              variant={activeChip === chip.label ? 'default' : 'secondary'}
              style={activeChip === chip.label && chip.id === 'youth-classics' ? {
                  background: 'linear-gradient(to right, #6912ff, #12d4ff, #ff1231, #4912ff)',
                  color: 'white',
                  border: 'none'
              } : activeChip === chip.label && chip.id === 'sky' ? {
                  background: 'linear-gradient(to right, #FF8201, #FF5C11, #FE1F36, #EF0091, #AB00D2, #0C41FF, #0477FF)',
                  color: 'white',
                  border: 'none'
              } : {}}
              className={cn("rounded-full h-7 px-3 shrink-0",
                activeChip === chip.label && chip.id === 'adult-toggle' && "bg-gradient-to-r from-[#cf2929] to-[#e80000] text-white border-transparent",
                activeChip === chip.label && chip.id === 'd-television' && "bg-[#AA00FF] hover:bg-[#AA00FF]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === '4entertainment' && "bg-gradient-to-r from-[#000000] to-[#121212] text-white border-transparent",
                activeChip === chip.label && chip.id === 'r-plus' && "bg-[#212121] hover:bg-[#212121]/90 text-[#ff0000] border-transparent",
                activeChip === chip.label && chip.id === 'verta' && "bg-[#752EE5] hover:bg-[#752EE5]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'kidztoonz' && "bg-[#ffb700] hover:bg-[#ffb700]/90 text-[#0088ff] border-transparent",
                activeChip === chip.label && chip.id === 'virginsone' && "bg-[#e30000] text-white hover:bg-[#e30000]/90",
                activeChip === chip.label && chip.id === 'netflix' && "bg-[#E50914] text-white hover:bg-[#E50914]/90 border-transparent",
                activeChip === chip.label && chip.id === 'canal-plus' && "bg-black hover:bg-black/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'mbc-shahid' && "bg-gradient-to-r from-[#00D358] via-[#00CC99] to-[#0099FF] text-white border-transparent",
                activeChip === chip.label && chip.id === 'animation' && "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
                activeChip === chip.label && chip.id === 'fantasy' && "bg-gradient-to-r from-[#007d73] to-[#00c99a] text-white border-transparent",
                activeChip === chip.label && chip.id === 'telenovelas' && "bg-gradient-to-r from-[#bf17a3] to-[#a317bf] text-white border-transparent",
                activeChip === chip.label && chip.id === 'comedy' && "bg-[linear-gradient(to_right,#ffa200,#ff8400)] text-white border-transparent",
                activeChip === chip.label && chip.id === 'drama' && "bg-gradient-to-r from-[#9003fc] to-[#6200ad] text-white border-transparent",
                activeChip === chip.label && chip.id === 'romantic' && "bg-[#ff3da1] hover:bg-[#ff3da1]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'action' && "bg-yellow-400 text-black hover:bg-yellow-400/90 border-transparent",
                activeChip === chip.label && chip.id === 'crime' && "bg-[#2a5242] hover:bg-[#2a5242]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'turkish' && "bg-[#fc0303] hover:bg-[#fc0303]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'asian' && "bg-white hover:bg-white/90 border-transparent",
                activeChip === chip.label && chip.id === 'ramadan' && "bg-gradient-to-r from-[#001b47] to-[#000f5c] text-[#ffe58f] border-transparent"
              )}
              onClick={() => handleChipClick(chip.label)}
            >
              {activeChip === chip.label && chip.id === 'asian' ? (
                <span
                  style={{
                    backgroundImage: 'linear-gradient(to right, #00042b, #e81010, #8a0020)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  {chip.label}
                </span>
              ) : (
                chip.label
              )}
            </Button>
          ))}
        </div>
        <Separator />
      </div>
      <div className="px-4 md:px-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-4">
        {loading
          ? Array.from({ length: 18 }).map((_, index) => (
              <ContentCardSkeleton key={index} type="series" />
            ))
          : displayedSeries.map((item) => {
              const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
              const subtitleText = isFuture 
                ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate!))
                : t(String(item.year));

              return (
                <ContentCard
                  key={item.id}
                  id={item.id}
                  title={t(item.title)}
                  subtitle={subtitleText}
                  imageUrl={item.posterUrl}
                  type="series"
                  ageRating={item.ageRating}
                  isFavorite={favorites.has(item.id)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              );
            })}
      </div>
      { !loading && displayedSeries.length === 0 && chips.find(c => c.label === activeChip)?.id === 'favorites' && (
        <div className="text-center text-muted-foreground pt-16">
          <p>{t('noFavoriteSeries')}</p>
          <p>{t('addFavoriteSeries')}</p>
        </div>
      )}
    </div>
  );
}
