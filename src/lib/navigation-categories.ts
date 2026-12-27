export interface NavigationChipDef {
  id: string;
  labelKey?: string;
  staticLabel?: string;
  numbered?: boolean;
  adultOnly?: boolean;
}

export interface PageSectionDef {
  id: string;
  labelKey?: string;
  staticLabel?: string;
}

export const CHANNELS_PAGE_CHIPS: NavigationChipDef[] = [
  { id: 'our-channels', labelKey: 'ourChannels' },
  { id: 'favorites', labelKey: 'favorites', numbered: true },
  { id: 'all', labelKey: 'all', numbered: true },
  { id: 'mbc', staticLabel: 'MBC', numbered: true },
  { id: 'rotana', staticLabel: 'Rotana', numbered: true },
  { id: 'other', labelKey: 'other', numbered: true },
  { id: 'yiv', staticLabel: '06. Yiv' },
  { id: 'c10sat', staticLabel: '07. C10SAT' },
];

export const MOVIES_PAGE_CHIPS: NavigationChipDef[] = [
  { id: 'favorites', labelKey: 'favorites', numbered: true },
  { id: 'all', labelKey: 'all', numbered: true },
  { id: 'minescope', staticLabel: 'MineScope Original Movies', numbered: true },
  { id: 'four-ent', staticLabel: '4Entertainment Original Movies', numbered: true },
  { id: 'youth-cinema', labelKey: 'youthCinema', numbered: true },
  { id: 'hits-originals', staticLabel: 'HITS Originals', numbered: true },
  { id: 'docstory', staticLabel: 'DocStory', numbered: true },
  { id: 'netflix', staticLabel: 'Netflix', numbered: true },
  { id: 'marvel', staticLabel: 'Marvel', numbered: true },
  { id: 'paramount', staticLabel: 'Paramount', numbered: true },
  { id: 'pepin', staticLabel: 'Pepin Original', numbered: true, adultOnly: true },
  { id: 'family', labelKey: 'familyMovies', numbered: true },
  { id: 'romantic', labelKey: 'romanticMovies', numbered: true },
  { id: 'action', labelKey: 'actionMovies', numbered: true },
  { id: 'egyptian', labelKey: 'egyptianMovies', numbered: true },
  { id: 'russian', labelKey: 'russianMovies', numbered: true },
  { id: 'superhero', labelKey: 'superheroMovies', numbered: true },
  { id: 'horror', labelKey: 'horrorMovies', numbered: true },
  { id: 'drama', labelKey: 'dramaMovies', numbered: true },
  { id: 'musical', labelKey: 'musicalMovies', numbered: true },
  { id: 'documentary', labelKey: 'documentaryMovies', numbered: true },
  { id: 'comedy', labelKey: 'comedyMovies', numbered: true },
  { id: 'fantasy', labelKey: 'fantasyMovies', numbered: true },
  { id: 'classic', labelKey: 'classicMovies', numbered: true },
  { id: 'christmas', labelKey: 'christmasMovies', numbered: true },
  { id: 'adult-toggle', labelKey: 'adultContent', numbered: false, adultOnly: true },
];

export const SERIES_PAGE_CHIPS: NavigationChipDef[] = [
  { id: 'favorites', labelKey: 'favorites', numbered: true },
  { id: 'all', labelKey: 'all', numbered: true },
  { id: 'd-television', staticLabel: 'D Television', numbered: true },
  { id: '4entertainment', staticLabel: '4Entertainment', numbered: true },
  { id: 'r-plus', staticLabel: 'R+', numbered: true },
  { id: 'verta', staticLabel: 'Viva', numbered: true },
  { id: 'kidztoonz', staticLabel: 'KidzToonz', numbered: true },
  { id: 'virginsone', staticLabel: 'VirginsOne', numbered: true },
  { id: 'netflix', staticLabel: 'Netflix', numbered: true },
  { id: 'canal-plus', staticLabel: 'Canal+', numbered: true },
  { id: 'sky', staticLabel: 'Sky', numbered: true },
  { id: 'mbc-shahid', labelKey: 'mbcShahid', numbered: true },
  { id: 'youth-classics', labelKey: 'youthClassics', numbered: true },
  { id: 'animation', labelKey: 'animationCategory', numbered: true },
  { id: 'fantasy', labelKey: 'fantasySeries', numbered: true },
  { id: 'comedy', labelKey: 'comedySeries', numbered: true },
  { id: 'drama', labelKey: 'dramaSeries', numbered: true },
  { id: 'romantic', labelKey: 'romanticSeries', numbered: true },
  { id: 'action', labelKey: 'actionSeries', numbered: true },
  { id: 'crime', labelKey: 'crimeSeries', numbered: true },
  { id: 'turkish', labelKey: 'turkishSeries', numbered: true },
  { id: 'korean', labelKey: 'koreanSeries', numbered: true },
  { id: 'japanese', labelKey: 'japaneseSeries', numbered: true },
  { id: 'telenovelas', staticLabel: 'Telenovelas', numbered: true },
  { id: 'ramadan', labelKey: 'ramadan', numbered: true },
  { id: 'adult-toggle', labelKey: 'adultContent', numbered: false, adultOnly: true },
];

export const SEARCH_PAGE_CHIPS: NavigationChipDef[] = [
  { id: 'all', labelKey: 'all' },
  { id: 'all-channels', labelKey: 'allChannels' },
  { id: 'all-movies', labelKey: 'allMovies' },
  { id: 'all-series', labelKey: 'allSeries' },
  { id: 'virginsone', staticLabel: 'VirginsOne' },
  { id: 'joyt1', staticLabel: 'Joyt1' },
  { id: 'youth-classics', labelKey: 'youthClassics' },
  { id: 'docstory', labelKey: 'docStory' },
  { id: 'family-content', labelKey: 'familyContent' },
  { id: 'adult-content', labelKey: 'adultContent', adultOnly: true },
];

export const SEARCH_PAGE_SECTIONS: PageSectionDef[] = [
  { id: 'our-exclusive-channels', labelKey: 'ourExclusiveChannels' },
  { id: 'channels', labelKey: 'allChannels' },
  { id: 'original-movies', labelKey: 'originalMovies' },
  { id: 'documentary-films', labelKey: 'documentaryFilms' },
  { id: 'original-series-and-shows', labelKey: 'originalSeriesAndShows' },
  { id: 'd-television', staticLabel: 'D Television' },
  { id: 'r-plus', staticLabel: 'R+' },
  { id: 'kidztoonz-channel-original', staticLabel: 'KidzToonz Channel Original' },
  { id: 'hits-originals', staticLabel: 'HITS Originals' },
  { id: 'youth-cinema', staticLabel: 'سينما الشباب' },
  { id: 'viva-original', labelKey: 'vivaOriginal' },
  { id: 'pepin-original', staticLabel: 'Pepin Original' },
];
