'use client';

import AdvertBanner from '@/components/advert-banner';
import ContentCard from '@/components/content-card';
import { Button } from '@/components/ui/button';
import { movies } from '@/lib/data';
import { useEffect, useState, useMemo } from 'react';
import { Separator } from '@/components/ui/separator';
import ContentCardSkeleton from '@/components/content-card-skeleton';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';
import type { Movie } from '@/lib/types';
import { MOVIES_PAGE_CHIPS } from '@/lib/navigation-categories';

const FAVORITES_KEY = 'favorite_movies';
const ADULT_CONTENT_KEY = 'hide_adult_content';

const ACTION_EXCLUDED_IDS = new Set([
  'enemies-to-lovers',
  'a-minecraft-movie',
  'mad-hound',
  'last-modded-vs-joker',
  'lego-ninjago-movie',
  'the-final-revenge',
  'spider-man-across-the-spider-verse',
  'best-vs-mbc6',
  'yeni-sunucu-ask-yolu',
  'kpop-demon-hunters',
  'bully-scholarship-edition-the-movie',
  'mine-box-egg-wars',
  'the-incredibles',
  'captain-underpants-the-first-epic-movie',
  'miraculous-world-shanghai',
  'ladybug-cat-noir-the-movie',
  'miraculous-world-ny',
  'miraculous-world-tokyo',
  'miraculous-world-london',
  'miraculous-world-paris',
  'yeni-sunucu-mustafadan-intikam-الماك',
  'minescope-red-wedding',
  'incredibles-2',
  'love-and-crime',
  'sonic-the-hedgehog',
  'sonic-the-hedgehog-2',
  'sonic-the-hedgehog-3',
  'sonic-unleashed-the-movie',
  'booty-heroes',
]);

const APHMAU_GENRE_EXCLUDED_IDS = [
  'the-secret-life-of-wolves',
  'forced-to-marry-the-vampire-king',
  'life-with-my-crazy-yandere-boyfriend',
  'hes-dead-but-hes-still-here',
  'ai-girl-is-obsessed-now-hes-hers',
  'who-kissed-me-at-monster-high',
  'you-should-never-go-to-poppy-playtime',
  'alone-on-firewatch',
  'i-was-born-wicked-but-im-not-evil',
  'im-the-prize-in-a-monster-love-war',
  'no-they-are-not-human',
  'becoming-a-pink-soldier-in-squid-game',
  'my-eyes-are-cursed-so-i-live-alone',
  'my-new-sister-controls-monster-high',
  'cat-and-dog-forbidden-marriage',
  'murder-at-monster-high',
  'staying-five-nights-at-school',
  'the-life-of-aphmau-the-movie',
  'i-accidentally-summoned-a-demon-king',
  'cat-and-dogs-forbidden-family',
  'yanderes-became-my-bodyguards',
  'my-werewolf-boyfriends-dark-secret',
];

const HORROR_EXCLUDED_IDS = new Set([
  'last-modded-vs-mostafa-game-over',
  ...APHMAU_GENRE_EXCLUDED_IDS,
]);

const MUSICAL_EXCLUDED_IDS = new Set([
  'tendencia',
  ...APHMAU_GENRE_EXCLUDED_IDS,
]);

const DRAMA_EXCLUDED_IDS = new Set([
  'enemies-to-lovers',
  'frost-oath-the-boy-who-became-his-weakness',
  'mad-hound',
  'healing-the-bad-boy',
  'the-final-revenge',
  'yeni-sunucu-ask-yolu',
  'bully-scholarship-edition-the-movie',
  'minescope-old-and-creative-memories',
  'al-hareefa',
  'demo-the-terrifying-miser',
  'creepypasta',
  'demo-ahmed-the-iftar-breaker',
  'demo-the-haunted-house',
  'minescope-red-wedding',
  'voy-voy-voy',
  'al-hareefa-2',
  'flight-404',
  'pervaya',
  'love-and-crime',
  'american-psycho',
  'aphmaus-first-movie',
  'master-x-home',
  'part-duke',
  'bad-santa',
  'bad-santa-2',
  'tendencia',
  ...APHMAU_GENRE_EXCLUDED_IDS,
]);

const COMEDY_EXCLUDED_IDS = new Set([
  'hamoudi-saif-and-friends',
  'toy-story',
  'toy-story-2',
  'toy-story-3',
  'toy-story-4',
  'toy-story-5',
  'ralph-breaks-the-internet',
  'wreck-it-ralph',
  'last-modded-vs-mostafa-game-over',
  'al-dodoor-rania-and-jiji',
  'al-dodoor-rania-and-jiji-2',
  'al-dodoor-rania-and-gg-3',
  'the-emoji-movie',
  'captain-underpants-the-first-epic-movie',
  'demo-ahmed-the-disbeliever',
  'demo-ahmed-the-iftar-breaker',
  'demo-the-terrifying-miser',
  'demo-the-haunted-house',
  'bad-boys-ride-or-die',
  'love-romance-chocolate',
  'the-boss-baby',
  'the-boss-baby-family-business',
  'voy-voy-voy',
  'lego-ninjago-movie',
  'trolls',
  'obaydfox-imitating-middle-eastern-clips',
  'sex-tape',
  'plagiator',
  'pervaya',
  'al-hareefa',
  'al-hareefa-2',
  'inside-out',
  'inside-out-2',
  'meet-the-robinsons',
  'minescope-red-wedding',
  'spongebob-movie-1',
  'spongebob-movie-2',
  'spongebob-movie-3',
  'spongebob-movie-4',
  'a-minecraft-movie',
  'best-vs-mbc6',
  'turning-red',
  'moody-and-troublemaker-friends',
  'soul',
  'barbie',
  'love-and-crime',
  'aphmaus-first-movie',
  'master-x-home',
  'part-duke',
  'sonic-the-hedgehog',
  'sonic-the-hedgehog-2',
  'sonic-the-hedgehog-3',
  'bad-santa',
  'bad-santa-2',
  'booty-heroes',
  ...APHMAU_GENRE_EXCLUDED_IDS,
]);

const FANTASY_EXCLUDED_IDS = new Set([
  'demo-ahmed-the-disbeliever',
  'demo-ahmed-the-iftar-breaker',
  'demo-the-terrifying-miser',
  'demo-the-haunted-house',
  'yeni-sunucu-ask-yolu',
  'yeni-sunucu-mustafadan-intikam-الماك',
  'plagiator',
  'al-dodoor-rania-and-jiji',
  'al-dodoor-rania-and-jiji-2',
  'al-dodoor-rania-and-gg-3',
  'barbie',
  'turning-red',
  'last-modded-vs-joker',
  'last-modded-vs-mostafa-game-over',
  'soul',
  'kpop-demon-hunters',
  'a-minecraft-movie',
  'enemies-to-lovers',
  'mad-hound',
  'love-and-crime',
  'sonic-unleashed-the-movie',
  'booty-heroes',
  ...APHMAU_GENRE_EXCLUDED_IDS,
]);

export default function MoviesPage() {
  const { t, language } = useLanguage();
  
  const [activeChip, setActiveChip] = useState('');
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showBanner, setShowBanner] = useState(true);
  const [hideAdult, setHideAdult] = useState(true);
  const [shuffledMovies, setShuffledMovies] = useState<Movie[]>([]);

  useEffect(() => {
    setShuffledMovies([...movies].sort(() => Math.random() - 0.5));
    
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
    const getLabel = (label: string) => `${String(index++).padStart(2, '0')}. ${label}`;

    return MOVIES_PAGE_CHIPS
      .filter((chip) => !chip.adultOnly || !hideAdult)
      .map((chip) => {
        const base = chip.staticLabel ?? (chip.labelKey ? t(chip.labelKey) : chip.id);
        return {
          id: chip.id,
          label: chip.numbered ? getLabel(base) : base,
        };
      });
  }, [t, hideAdult]);

  useEffect(() => {
    if (chips.length > 0 && (!activeChip || !chips.some(c => c.label === activeChip))) {
        setActiveChip(chips[1]?.label || chips[0].label);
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

  const displayedMovies = useMemo(() => {
    const activeCategory = chips.find(c => c.label === activeChip)?.id;
    if (!activeCategory) return [];

    let filteredMovies = shuffledMovies;

    switch (activeCategory) {
      case 'favorites':
        filteredMovies = shuffledMovies.filter(movie => favorites.has(movie.id));
        break;
      case 'minescope':
        filteredMovies = shuffledMovies.filter(movie => (movie.category === 'MineScope Original' || movie.category === '4Entertainment Original') && movie.id !== 'love-and-crime');
        break;
      case 'four-ent':
        filteredMovies = shuffledMovies.filter(movie => movie.category === '4Entertainment Original');
        break;
      case 'youth-cinema':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'سينما الشباب' || 
          ['the-final-revenge', 'creepypasta', 'obaydfox-imitating-middle-eastern-clips', 'minescope-red-wedding', 'best-vs-mbc6', 'mad-hound', 'enemies-to-lovers', 'love-and-crime', 'aphmaus-first-movie', 'master-x-home', 'sonic-unleashed-the-movie', 'ms-playgirl-fell-in-love-with-mr-romantic', 'booty-heroes', 'yomyat-oka-wal-iphone', 'yomyat-oka-wal-playstation', 'the-secret-life-of-wolves', 'forced-to-marry-the-vampire-king', 'life-with-my-crazy-yandere-boyfriend', 'hes-dead-but-hes-still-here', 'ai-girl-is-obsessed-now-hes-hers', 'who-kissed-me-at-monster-high', 'you-should-never-go-to-poppy-playtime', 'alone-on-firewatch', 'i-was-born-wicked-but-im-not-evil', 'im-the-prize-in-a-monster-love-war', 'no-they-are-not-human', 'becoming-a-pink-soldier-in-squid-game', 'my-eyes-are-cursed-so-i-live-alone', 'my-new-sister-controls-monster-high', 'cat-and-dog-forbidden-marriage', 'murder-at-monster-high', 'staying-five-nights-at-school', 'the-life-of-aphmau-the-movie', 'i-accidentally-summoned-a-demon-king', 'cat-and-dogs-forbidden-family', 'yanderes-became-my-bodyguards', 'my-werewolf-boyfriends-dark-secret', 'scream-a-short-gacha-horror-film', 'scream-2-revenge-of-the-ghost', 'scream-3-the-last-scare'].includes(movie.id)
        );
        break;
      case 'hits-originals':
        filteredMovies = shuffledMovies.filter(movie =>
          movie.category === 'HITS Originals' ||
          movie.subCategories?.includes('HITS Originals')
        );
        break;
      case 'docstory':
        filteredMovies = shuffledMovies.filter(movie => movie.category === 'DocStory');
        break;
      case 'netflix':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'Netflix' || 
          movie.subCategories?.includes('Netflix') || 
          movie.genres.includes('Netflix') || 
          ['kpop-demon-hunters', 'ladybug-cat-noir-the-movie'].includes(movie.id)
        );
        break;
      case 'marvel':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'Marvel' || 
          movie.subCategories?.includes('Marvel') || 
          movie.genres.includes('Marvel') || 
          movie.id === 'spider-man-across-the-spider-verse'
        );
        break;
      case 'paramount':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'Paramount' || 
          movie.subCategories?.includes('Paramount')
        );
        break;
      case 'musical':
        filteredMovies = shuffledMovies.filter(movie => 
          !MUSICAL_EXCLUDED_IDS.has(movie.id) && (
            movie.category === 'Musical' || 
            movie.category === 'أفلام موسيقية' || 
            movie.subCategories?.includes('أفلام موسيقية') || 
            movie.subCategories?.includes('Musical') || 
            movie.genres.includes('Musical') || 
            movie.genres.includes('Music') || 
            ['kpop-demon-hunters', 'blackpink-the-movie', 'always-lalisa', 'ladybug-cat-noir-the-movie'].includes(movie.id)
          )
        );
        break;
      case 'documentary':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'Documentary' || 
          movie.category === 'أفلام وثائقية' || 
          movie.category === 'DocStory' || 
          movie.subCategories?.includes('أفلام وثائقية') || 
          movie.subCategories?.includes('Documentary') || 
          movie.genres.includes('Documentary') || 
          ['blackpink-the-movie', 'always-lalisa', 'minescope-old-and-creative-memories'].includes(movie.id)
        );
        break;
      case 'superhero':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'Superhero' || 
          movie.category === 'أفلام أبطال خارقين' || 
          movie.subCategories?.includes('أفلام أبطال خارقين') || 
          movie.subCategories?.includes('Superhero') || 
          movie.genres.includes('Superhero') || 
          movie.id === 'spider-man-across-the-spider-verse'
        );
        break;
      case 'pepin':
        filteredMovies = shuffledMovies.filter(movie => movie.category === 'Pepin Original');
        break;
      case 'family':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'أفلام العائلة' || 
          movie.category === 'أفلام عائلية' || 
          movie.subCategories?.includes('أفلام العائلة') || 
          movie.genres.includes('Family') || 
          movie.id === 'al-hareefa' || 
          movie.id === 'al-hareefa-2'
        );
        break;
      case 'romantic':
        filteredMovies = shuffledMovies.filter(movie => movie.category === 'أفلام رومانسية' || movie.subCategories?.includes('أفلام رومانسية') || movie.id === 'qessatHob' || movie.id === 'tendencia');
        break;
      case 'action':
        filteredMovies = shuffledMovies.filter(movie => 
          !ACTION_EXCLUDED_IDS.has(movie.id) && (
            movie.category === 'أفلام الأكشن' || 
            movie.subCategories?.includes('أفلام الأكشن') || 
            movie.genres.includes('Action')
          )
        );
        break;
      case 'egyptian':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'أفلام مصرية' || 
          ['welad-rizq', 'welad-rizq-2', 'welad-rizq-3'].includes(movie.id)
        );
        break;
      case 'russian':
        filteredMovies = shuffledMovies.filter(movie => movie.category === 'Russian');
        break;
      case 'horror':
        filteredMovies = shuffledMovies.filter(movie => 
          !HORROR_EXCLUDED_IDS.has(movie.id) && (movie.category === 'Horror' || movie.genres.includes('Horror'))
        );
        break;
      case 'drama':
        filteredMovies = shuffledMovies.filter(movie => 
          !DRAMA_EXCLUDED_IDS.has(movie.id) && (movie.category === 'Drama' || movie.genres.includes('Drama'))
        );
        break;
      case 'comedy':
        filteredMovies = shuffledMovies.filter(movie => 
          !COMEDY_EXCLUDED_IDS.has(movie.id) && (movie.category === 'أفلام كوميدية' || movie.genres.includes('Comedy'))
        );
        break;
      case 'fantasy':
        filteredMovies = shuffledMovies.filter(movie => 
          !FANTASY_EXCLUDED_IDS.has(movie.id) && (movie.category === 'أفلام خيالية' || movie.genres.includes('Fantasy'))
        );
        break;
      case 'classic':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'أفلام كلاسيكية' || 
          movie.subCategories?.includes('أفلام كلاسيكية') || 
          movie.genres.includes('Classic') || 
          movie.genres.includes('كلاسيكي') || 
          movie.id === 'moody-and-troublemaker-friends'
        );
        break;
      case 'christmas':
        filteredMovies = shuffledMovies.filter(movie => 
          movie.category === 'أفلام الكريسمس' || 
          movie.category === 'Christmas Movies' || 
          movie.subCategories?.includes('أفلام الكريسمس') || 
          movie.subCategories?.includes('Christmas Movies')
        );
        break;
      case 'adult-toggle':
        filteredMovies = shuffledMovies.filter(movie => movie.ageRating >= 18);
        break;
      default:
        // 'all' category or others not caught
        break;
    }
    
    // Apply global adult content filter unless specific adult category is selected
    if (hideAdult && activeCategory !== 'adult-toggle' && activeCategory !== 'pepin') {
        filteredMovies = filteredMovies.filter(movie => movie.ageRating < 18);
    }
    
    return filteredMovies;
  }, [activeChip, chips, favorites, hideAdult, shuffledMovies]);

  const handleChipClick = (label: string) => {
    if (label !== activeChip) {
      setShowBanner(false);
      setLoading(true);
      setActiveChip(label);
      setShuffledMovies([...movies].sort(() => Math.random() - 0.5));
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
              className={cn("rounded-full h-7 px-3 shrink-0", 
                activeChip === chip.label && chip.id === 'adult-toggle' && "bg-gradient-to-r from-[#cf2929] to-[#e80000] text-white border-transparent",
                activeChip === chip.label && chip.id === 'minescope' && "bg-[#ff0000] hover:bg-[#ff0000]/90 text-white",
                activeChip === chip.label && chip.id === 'four-ent' && "bg-gradient-to-r from-[#000000] to-[#121212] text-white border-transparent",
                activeChip === chip.label && chip.id === 'youth-cinema' && "bg-gradient-to-r from-[#0022ff] to-[#00aeff] text-white border-transparent",
                activeChip === chip.label && chip.id === 'hits-originals' && "bg-black text-white hover:bg-black/90",
                activeChip === chip.label && chip.id === 'docstory' && "bg-black text-white hover:bg-black/90",
                activeChip === chip.label && chip.id === 'netflix' && "bg-[#E50914] text-white hover:bg-[#E50914]/90 border-transparent",
                activeChip === chip.label && chip.id === 'marvel' && "bg-[#e21b22] hover:bg-[#c4151b] text-white border-transparent shadow-sm",
                activeChip === chip.label && chip.id === 'paramount' && "bg-[#002473] hover:bg-[#002473]/90 text-white border-transparent",
                activeChip === chip.label && chip.id === 'pepin' && "bg-[linear-gradient(to_right,#001e4a,#000000,#630000,#e30000)] text-white border-transparent",
                activeChip === chip.label && chip.id === 'family' && "bg-gradient-to-r from-[#ffaa00] to-[#ff0000] text-white border-transparent",
                activeChip === chip.label && chip.id === 'romantic' && "bg-[#ff3da1] hover:bg-[#ff3da1]/90 text-white",
                activeChip === chip.label && chip.id === 'action' && "bg-yellow-400 text-black hover:bg-yellow-400/90",
                activeChip === chip.label && chip.id === 'egyptian' && "bg-gradient-to-r from-[#ff1100] via-[#ffffff] to-[#000000] text-[#a37000] border-transparent",
                activeChip === chip.label && chip.id === 'russian' && "bg-gradient-to-r from-red-600 to-blue-600 text-white border-transparent",
                activeChip === chip.label && chip.id === 'superhero' && "bg-gradient-to-r from-[#0055ff] to-[#e62429] text-white border-transparent",
                activeChip === chip.label && chip.id === 'horror' && "bg-gradient-to-r from-[#780000] to-[#4d0000] text-white border-transparent",
                activeChip === chip.label && chip.id === 'drama' && "bg-gradient-to-r from-[#9003fc] to-[#6200ad] text-white border-transparent",
                activeChip === chip.label && chip.id === 'musical' && "bg-gradient-to-r from-[#ba03fc] to-[#fc03ba] text-white border-transparent",
                activeChip === chip.label && chip.id === 'documentary' && "bg-gradient-to-r from-[#313d39] to-[#313a3d] text-white border-transparent",
                activeChip === chip.label && chip.id === 'comedy' && "bg-[linear-gradient(to_right,#ffa200,#ff8400)] text-white border-transparent",
                activeChip === chip.label && chip.id === 'fantasy' && "bg-gradient-to-r from-[#007d73] to-[#00c99a] text-white border-transparent",
                activeChip === chip.label && chip.id === 'classic' && "bg-gradient-to-r from-[#4a4a4a] to-[#878787] text-white border-transparent",
                activeChip === chip.label && chip.id === 'christmas' && "bg-[#ffffff] hover:bg-[#ffffff]/90 text-[#ff0000] border-transparent"
              )}
              onClick={() => handleChipClick(chip.label)}
            >
              {chip.label}
            </Button>
          ))}
        </div>
        <Separator />
      </div>
      <div className="px-4 md:px-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-4">
        {loading
          ? Array.from({ length: 18 }).map((_, index) => (
              <ContentCardSkeleton key={index} type="movie" />
            ))
          : displayedMovies.map((movie) => {
              const isFuture = movie.premiereDate && new Date(movie.premiereDate) > new Date();
              const subtitleText = isFuture 
                ? t('startingIn').replace('{{date}}', formatPremiereDate(movie.premiereDate!))
                : t(String(movie.year));

              return (
                <ContentCard
                  key={movie.id}
                  id={movie.id}
                  title={t(movie.title)}
                  subtitle={subtitleText}
                  imageUrl={movie.posterUrl}
                  type="movie"
                  ageRating={movie.ageRating}
                  isFavorite={favorites.has(movie.id)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              );
            })}
      </div>
      { !loading && displayedMovies.length === 0 && chips.find(c => c.label === activeChip)?.id === 'favorites' && (
        <div className="text-center text-muted-foreground pt-16">
          <p>{t('noFavoriteMovies')}</p>
          <p>{t('addFavoriteMovies')}</p>
        </div>
      )}
    </div>
  );
}
