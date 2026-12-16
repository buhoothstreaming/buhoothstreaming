(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/hooks/use-continue-watching.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useContinueWatching",
    ()=>useContinueWatching
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const CONTINUE_WATCHING_KEY = 'continue_watching_series';
const useContinueWatching = ()=>{
    _s();
    const [continueWatchingData, setContinueWatchingData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useContinueWatching.useEffect": ()=>{
            try {
                const storedData = window.localStorage.getItem(CONTINUE_WATCHING_KEY);
                if (storedData) {
                    setContinueWatchingData(JSON.parse(storedData));
                }
            } catch (error) {
                console.warn("Failed to parse continue watching data from localStorage", error);
            }
        }
    }["useContinueWatching.useEffect"], []);
    const getContinueWatchingEpisode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useContinueWatching.useCallback[getContinueWatchingEpisode]": (seriesId)=>{
            return continueWatchingData[seriesId] || null;
        }
    }["useContinueWatching.useCallback[getContinueWatchingEpisode]"], [
        continueWatchingData
    ]);
    const setContinueWatchingEpisode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useContinueWatching.useCallback[setContinueWatchingEpisode]": (seriesId, season, episode)=>{
            setContinueWatchingData({
                "useContinueWatching.useCallback[setContinueWatchingEpisode]": (prevData)=>{
                    var _prevData_seriesId, _prevData_seriesId1;
                    if (((_prevData_seriesId = prevData[seriesId]) === null || _prevData_seriesId === void 0 ? void 0 : _prevData_seriesId.season) === season && ((_prevData_seriesId1 = prevData[seriesId]) === null || _prevData_seriesId1 === void 0 ? void 0 : _prevData_seriesId1.episode) === episode) {
                        return prevData;
                    }
                    const newData = {
                        ...prevData,
                        [seriesId]: {
                            season,
                            episode
                        }
                    };
                    try {
                        window.localStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(newData));
                    } catch (e) {}
                    return newData;
                }
            }["useContinueWatching.useCallback[setContinueWatchingEpisode]"]);
        }
    }["useContinueWatching.useCallback[setContinueWatchingEpisode]"], []);
    return {
        getContinueWatchingEpisode,
        setContinueWatchingEpisode
    };
};
_s(useContinueWatching, "IWOPxibjEDxxJNREP8eyuxaiwzk=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(main)/series/[id]/play/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SeriesPlayerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$audio$2d$lines$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AudioLines$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/audio-lines.js [app-client] (ecmascript) <export default as AudioLines>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Captions$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/captions.js [app-client] (ecmascript) <export default as Captions>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-video.js [app-client] (ecmascript) <export default as ListVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/contexts/language-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/age-rating-badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$player$2d$settings$2d$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/player-settings-sheet.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$episodes$2d$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/episodes-sheet.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$advert$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/advert-player.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$warning$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/content-warning.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$custom$2d$video$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/custom-video-player.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/age-rating-overlay.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$end$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/end-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$continue$2d$watching$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-continue-watching.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$view$2d$counts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/view-counts.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function SeriesPlayerPage() {
    var _s_audioTracks, _s_subtitleTracks;
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["series"].find((s)=>s.id === params.id);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { t, direction } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const BackIcon = direction === 'rtl' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"];
    const { setContinueWatchingEpisode } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$continue$2d$watching$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContinueWatching"])();
    const [isOverlayVisible, setOverlayVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const overlayTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [settingsSheetOpen, setSettingsSheetOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [settingsSheetType, setSettingsSheetType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [episodesSheetOpen, setEpisodesSheetOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentSeason, setCurrentSeason] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [currentEpisode, setCurrentEpisode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [currentEpisodeData, setCurrentEpisodeData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showAd, setShowAd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showWarning, setShowWarning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [episodeEnded, setEpisodeEnded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [origin, setOrigin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const recordedEpisodeKeyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            setOrigin(window.location.origin);
        }
    }["SeriesPlayerPage.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            const season = searchParams.get('season');
            const episode = searchParams.get('episode');
            if (season) setCurrentSeason(parseInt(season, 10));
            if (episode) setCurrentEpisode(parseInt(episode, 10));
        }
    }["SeriesPlayerPage.useEffect"], [
        searchParams
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            if (params.id && currentSeason && currentEpisode) {
                setContinueWatchingEpisode(params.id, currentSeason, currentEpisode);
            }
        }
    }["SeriesPlayerPage.useEffect"], [
        params.id,
        currentSeason,
        currentEpisode,
        setContinueWatchingEpisode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            if (!s || !currentEpisodeData || showAd || showWarning || episodeEnded) return;
            const playKey = "".concat(s.id, "_s").concat(currentSeason, "_e").concat(currentEpisodeData.episodeNumber);
            if (recordedEpisodeKeyRef.current === playKey) return;
            recordedEpisodeKeyRef.current = playKey;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$view$2d$counts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordEpisodeView"])(s.id, currentSeason, currentEpisodeData.episodeNumber).catch({
                "SeriesPlayerPage.useEffect": ()=>{}
            }["SeriesPlayerPage.useEffect"]);
        }
    }["SeriesPlayerPage.useEffect"], [
        s,
        currentSeason,
        currentEpisodeData,
        showAd,
        showWarning,
        episodeEnded
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            if (s) {
                const seasonData = s.seasons.find({
                    "SeriesPlayerPage.useEffect.seasonData": (season)=>season.seasonNumber === currentSeason
                }["SeriesPlayerPage.useEffect.seasonData"]);
                const episodeData = seasonData === null || seasonData === void 0 ? void 0 : seasonData.episodes.find({
                    "SeriesPlayerPage.useEffect": (ep)=>ep.episodeNumber === currentEpisode
                }["SeriesPlayerPage.useEffect"]);
                if (episodeData) {
                    setCurrentEpisodeData(episodeData);
                } else {
                    // Fallback to first episode of first season if current not found
                    const firstSeason = s.seasons[0];
                    const firstEpisode = firstSeason === null || firstSeason === void 0 ? void 0 : firstSeason.episodes[0];
                    if (firstSeason && firstEpisode) {
                        setCurrentSeason(firstSeason.seasonNumber);
                        setCurrentEpisode(firstEpisode.episodeNumber);
                        setCurrentEpisodeData(firstEpisode);
                    } else {
                        setCurrentEpisodeData(null);
                    }
                }
            }
        }
    }["SeriesPlayerPage.useEffect"], [
        s,
        currentSeason,
        currentEpisode
    ]);
    const { nextEpisode, nextSeason } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SeriesPlayerPage.useMemo": ()=>{
            if (!s) return {
                nextEpisode: null,
                nextSeason: null
            };
            const currentSeasonIndex = s.seasons.findIndex({
                "SeriesPlayerPage.useMemo.currentSeasonIndex": (season)=>season.seasonNumber === currentSeason
            }["SeriesPlayerPage.useMemo.currentSeasonIndex"]);
            if (currentSeasonIndex === -1) return {
                nextEpisode: null,
                nextSeason: null
            };
            const currentSeasonData = s.seasons[currentSeasonIndex];
            const currentEpisodeIndex = currentSeasonData.episodes.findIndex({
                "SeriesPlayerPage.useMemo.currentEpisodeIndex": (ep)=>ep.episodeNumber === currentEpisode
            }["SeriesPlayerPage.useMemo.currentEpisodeIndex"]);
            if (currentEpisodeIndex === -1) return {
                nextEpisode: null,
                nextSeason: null
            };
            // Check for next episode in the same season
            if (currentEpisodeIndex < currentSeasonData.episodes.length - 1) {
                return {
                    nextEpisode: currentSeasonData.episodes[currentEpisodeIndex + 1],
                    nextSeason: currentSeasonData
                };
            }
            // Check for next season
            if (currentSeasonIndex < s.seasons.length - 1) {
                const nextSeasonData = s.seasons[currentSeasonIndex + 1];
                if (nextSeasonData && nextSeasonData.episodes.length > 0) {
                    return {
                        nextEpisode: nextSeasonData.episodes[0],
                        nextSeason: nextSeasonData
                    };
                }
            }
            return {
                nextEpisode: null,
                nextSeason: null
            };
        }
    }["SeriesPlayerPage.useMemo"], [
        s,
        currentSeason,
        currentEpisode
    ]);
    const handleEpisodeEnd = ()=>{
        if (nextEpisode) {
            setEpisodeEnded(true);
        }
    };
    const handlePlayNext = ()=>{
        if (!nextEpisode || !nextSeason) return;
        // Reset player state
        setEpisodeEnded(false);
        setShowAd(true);
        setShowWarning(false);
        // Navigate to next episode
        router.push("/series/".concat(params.id, "/play?season=").concat(nextSeason.seasonNumber, "&episode=").concat(nextEpisode.episodeNumber));
    };
    const handleExit = ()=>{
        router.push("/series/".concat(params.id));
    };
    const handleAdComplete = ()=>{
        setShowAd(false);
        var _currentEpisodeData_ageRating, _ref;
        if (currentEpisodeData && ((_ref = (_currentEpisodeData_ageRating = currentEpisodeData.ageRating) !== null && _currentEpisodeData_ageRating !== void 0 ? _currentEpisodeData_ageRating : s === null || s === void 0 ? void 0 : s.ageRating) !== null && _ref !== void 0 ? _ref : 0) >= 18 && (s === null || s === void 0 ? void 0 : s.subCategories) && s.subCategories.length > 0) {
            setShowWarning(true);
        }
    };
    const handleWarningComplete = ()=>{
        setShowWarning(false);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SeriesPlayerPage.useEffect": ()=>{
            if (showAd || showWarning) return;
            const isAnySheetOpen = settingsSheetOpen || episodesSheetOpen;
            if (isAnySheetOpen) {
                if (overlayTimerRef.current) {
                    clearTimeout(overlayTimerRef.current);
                    overlayTimerRef.current = null;
                }
                setOverlayVisible(true);
                return;
            }
            overlayTimerRef.current = setTimeout({
                "SeriesPlayerPage.useEffect": ()=>{
                    setOverlayVisible(false);
                }
            }["SeriesPlayerPage.useEffect"], 5000);
            return ({
                "SeriesPlayerPage.useEffect": ()=>{
                    if (overlayTimerRef.current) {
                        clearTimeout(overlayTimerRef.current);
                    }
                }
            })["SeriesPlayerPage.useEffect"];
        }
    }["SeriesPlayerPage.useEffect"], [
        showAd,
        showWarning,
        settingsSheetOpen,
        episodesSheetOpen
    ]);
    const handleMouseEnter = ()=>{
        if (showAd || showWarning) return;
        if (overlayTimerRef.current) {
            clearTimeout(overlayTimerRef.current);
            overlayTimerRef.current = null;
        }
        setOverlayVisible(true);
    };
    const handleMouseLeave = ()=>{
        if (showAd || showWarning) return;
        const isAnySheetOpen = settingsSheetOpen || episodesSheetOpen;
        if (!isAnySheetOpen) {
            setOverlayVisible(false);
        }
    };
    const handleAudioClick = ()=>{
        setSettingsSheetType('audio');
        setSettingsSheetOpen(true);
    };
    const handleSubtitlesClick = ()=>{
        setSettingsSheetType('subtitles');
        setSettingsSheetOpen(true);
    };
    const handlePlaylistClick = ()=>{
        setEpisodesSheetOpen(true);
    };
    const handleEpisodeSelect = (season, episode)=>{
        router.push("/series/".concat(params.id, "/play?season=").concat(season, "&episode=").concat(episode), {
            scroll: false
        });
    };
    if (!s) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const isAudioDisabled = !(s === null || s === void 0 ? void 0 : (_s_audioTracks = s.audioTracks) === null || _s_audioTracks === void 0 ? void 0 : _s_audioTracks.length);
    const areSubtitlesDisabled = !(s === null || s === void 0 ? void 0 : (_s_subtitleTracks = s.subtitleTracks) === null || _s_subtitleTracks === void 0 ? void 0 : _s_subtitleTracks.length);
    const overlayTitle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SeriesPlayerPage.useMemo[overlayTitle]": ()=>{
            if (!s) return '';
            if (currentEpisodeData) {
                const seriesTitle = t(s.title);
                const seasonEpisodeInfo = "".concat(t('seasonLetter')).concat(currentSeason, " ").concat(t('episodeLetter')).concat(currentEpisode);
                const episodeTitle = currentEpisodeData.title ? t(currentEpisodeData.title) : '';
                if (episodeTitle && episodeTitle !== currentEpisodeData.title) {
                    return "".concat(seriesTitle, " ").concat(seasonEpisodeInfo, " - ").concat(episodeTitle);
                } else {
                    return "".concat(seriesTitle, " - ").concat(seasonEpisodeInfo);
                }
            }
            return t(s.title);
        }
    }["SeriesPlayerPage.useMemo[overlayTitle]"], [
        s,
        currentEpisodeData,
        t,
        currentSeason,
        currentEpisode
    ]);
    let streamUrl = (currentEpisodeData === null || currentEpisodeData === void 0 ? void 0 : currentEpisodeData.streamUrl) || "https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1";
    if (streamUrl.includes('youtube.com/embed') && origin) {
        const url = new URL(streamUrl);
        url.searchParams.set('origin', origin);
        streamUrl = url.toString();
    }
    // Robust check for video files that might include query parameters
    const isVideo = streamUrl.toLowerCase().includes('.mp4') || streamUrl.toLowerCase().includes('.mov') || streamUrl.toLowerCase().includes('.m3u8');
    if (episodeEnded && nextEpisode && s) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$end$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            series: s,
            nextEpisode: nextEpisode,
            onPlayNext: handlePlayNext,
            onExit: handleExit
        }, void 0, false, {
            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
            lineNumber: 250,
            columnNumber: 9
        }, this);
    }
    if (showAd) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$advert$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onAdComplete: handleAdComplete
        }, void 0, false, {
            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
            lineNumber: 260,
            columnNumber: 12
        }, this);
    }
    if (showWarning) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$warning$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onWarningComplete: handleWarningComplete,
            subCategories: (s === null || s === void 0 ? void 0 : s.subCategories) || []
        }, void 0, false, {
            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
            lineNumber: 264,
            columnNumber: 14
        }, this);
    }
    var _currentEpisodeData_ageRating, _currentEpisodeData_ageRating1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-screen h-screen bg-black",
                onMouseEnter: handleMouseEnter,
                onMouseLeave: handleMouseLeave,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-full",
                        children: isVideo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$custom$2d$video$2d$player$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: streamUrl,
                            onEnded: handleEpisodeEnd
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                            lineNumber: 276,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                            src: streamUrl,
                            title: t(s.title),
                            className: "w-full h-full",
                            frameBorder: "0",
                            allow: "autoplay; encrypted-media",
                            allowFullScreen: true
                        }, "".concat(currentSeason, "-").concat(currentEpisode), false, {
                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                            lineNumber: 278,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                        lineNumber: 274,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute inset-x-0 top-0 z-20 p-4 transition-opacity duration-300 bg-gradient-to-b from-black/70 to-transparent flex items-center justify-between", isOverlayVisible ? "opacity-100" : "opacity-0", !isOverlayVisible && "pointer-events-none"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        size: "icon",
                                        onClick: ()=>router.push("/series/".concat(params.id)),
                                        className: "rounded-full text-white hover:bg-black/50 hover:shadow-lg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BackIcon, {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                            lineNumber: 297,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 296,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "rounded-full text-white hover:bg-black/50 hover:shadow-lg",
                                        onClick: handleAudioClick,
                                        disabled: isAudioDisabled,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$audio$2d$lines$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AudioLines$3e$__["AudioLines"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                            lineNumber: 300,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 299,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "rounded-full text-white hover:bg-black/50 hover:shadow-lg",
                                        onClick: handleSubtitlesClick,
                                        disabled: areSubtitlesDisabled,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$captions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Captions$3e$__["Captions"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                            lineNumber: 303,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 302,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "rounded-full text-white hover:bg-black/50 hover:shadow-lg",
                                        onClick: handlePlaylistClick,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListVideo$3e$__["ListVideo"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                            lineNumber: 306,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 305,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                lineNumber: 295,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-lg font-semibold truncate xl:whitespace-normal xl:overflow-visible",
                                        children: overlayTitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 311,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        rating: (_currentEpisodeData_ageRating = currentEpisodeData === null || currentEpisodeData === void 0 ? void 0 : currentEpisodeData.ageRating) !== null && _currentEpisodeData_ageRating !== void 0 ? _currentEpisodeData_ageRating : s.ageRating
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                        lineNumber: 312,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                                lineNumber: 310,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                        lineNumber: 290,
                        columnNumber: 9
                    }, this),
                    !showAd && !showWarning && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        rating: (_currentEpisodeData_ageRating1 = currentEpisodeData === null || currentEpisodeData === void 0 ? void 0 : currentEpisodeData.ageRating) !== null && _currentEpisodeData_ageRating1 !== void 0 ? _currentEpisodeData_ageRating1 : s.ageRating
                    }, void 0, false, {
                        fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                        lineNumber: 315,
                        columnNumber: 37
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$episodes$2d$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                series: s,
                currentSeasonNumber: currentSeason,
                currentEpisodeNumber: currentEpisode,
                isOpen: episodesSheetOpen,
                onOpenChange: setEpisodesSheetOpen,
                onEpisodeSelect: handleEpisodeSelect
            }, void 0, false, {
                fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$player$2d$settings$2d$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                type: settingsSheetType,
                isOpen: settingsSheetOpen,
                onOpenChange: setSettingsSheetOpen
            }, void 0, false, {
                fileName: "[project]/src/app/(main)/series/[id]/play/page.tsx",
                lineNumber: 325,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(SeriesPlayerPage, "n4EFy2qjBUr5scP3YSq0goBSdiA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$continue$2d$watching$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContinueWatching"]
    ];
});
_c = SeriesPlayerPage;
var _c;
__turbopack_context__.k.register(_c, "SeriesPlayerPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_391de5f3._.js.map