(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Input = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, type, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/input.tsx",
        lineNumber: 8,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Input;
Input.displayName = "Input";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Input$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/tooltip.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tooltip",
    ()=>Tooltip,
    "TooltipContent",
    ()=>TooltipContent,
    "TooltipProvider",
    ()=>TooltipProvider,
    "TooltipTrigger",
    ()=>TooltipTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-tooltip/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const TooltipProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const Tooltip = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const TooltipTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const TooltipContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, sideOffset = 4, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
        ref: ref,
        sideOffset: sideOffset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/tooltip.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = TooltipContent;
TooltipContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tooltip$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "TooltipContent$React.forwardRef");
__turbopack_context__.k.register(_c1, "TooltipContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/age-rating-badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AgeRatingBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/tooltip.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/contexts/language-context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const getRatingStyle = (rating)=>{
    if (rating >= 18) return 'bg-red-500/70';
    if (rating >= 16) return 'bg-orange-500/70';
    if (rating >= 14) return 'bg-purple-500/70';
    if (rating >= 12) return 'bg-yellow-500/70';
    if (rating >= 7) return 'bg-blue-500/70';
    return 'bg-green-500/70';
};
function AgeRatingBadge(param) {
    let { rating, className } = param;
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const getRatingMessage = (rating)=>{
        if (rating >= 18) return t('age18');
        if (rating >= 16) return t('age16');
        if (rating >= 14) return t('age14');
        if (rating >= 12) return t('age12');
        if (rating >= 7) return t('age7');
        return t('ageG');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                    asChild: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('px-1.5 py-0.5 text-[10px] font-bold text-white rounded', getRatingStyle(rating), className),
                        children: "".concat(rating, "+")
                    }, void 0, false, {
                        fileName: "[project]/src/components/age-rating-badge.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/age-rating-badge.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipContent"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: getRatingMessage(rating)
                    }, void 0, false, {
                        fileName: "[project]/src/components/age-rating-badge.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/age-rating-badge.tsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/age-rating-badge.tsx",
            lineNumber: 40,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/age-rating-badge.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(AgeRatingBadge, "ot2YhC7pP10gRrIouBKIa40vomw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = AgeRatingBadge;
var _c;
__turbopack_context__.k.register(_c, "AgeRatingBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/content-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContentCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clapperboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clapperboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clapperboard.js [app-client] (ecmascript) <export default as Clapperboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/age-rating-badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/contexts/language-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
function ContentCard(param) {
    let { id, title, subtitle, imageUrl, type, ageRating, isFavorite, onFavoriteToggle } = param;
    _s();
    const { direction, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [imgSrc, setImgSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(imageUrl);
    const [hasError, setHasError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContentCard.useEffect": ()=>{
            setImgSrc(imageUrl);
            setHasError(false);
        }
    }["ContentCard.useEffect"], [
        imageUrl
    ]);
    const href = type === 'series' ? "/series/".concat(id) : "/".concat(type, "s/").concat(id);
    const aspectRatio = type === 'movie' ? 'aspect-[9/16]' : 'aspect-video';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        prefetch: false,
        className: "block group",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('relative overflow-hidden rounded-lg shadow-lg bg-card border border-white/5', aspectRatio),
                    children: [
                        hasError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-3 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clapperboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clapperboard$3e$__["Clapperboard"], {
                                    className: "w-8 h-8 text-primary/70 mb-2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/content-card.tsx",
                                    lineNumber: 41,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs font-semibold text-white/90 line-clamp-2 px-1",
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/content-card.tsx",
                                    lineNumber: 42,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 40,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: imgSrc || '/images/placeholder-poster.png',
                            alt: title,
                            fill: true,
                            className: "object-cover transition-transform duration-300 group-hover:scale-105 text-transparent",
                            referrerPolicy: "no-referrer",
                            onError: ()=>{
                                if (imgSrc !== '/images/placeholder-poster.png') {
                                    setImgSrc('/images/placeholder-poster.png');
                                } else {
                                    setHasError(true);
                                }
                            },
                            "data-ai-hint": "movie poster"
                        }, void 0, false, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 45,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: (e)=>{
                                e.preventDefault();
                                e.stopPropagation();
                                onFavoriteToggle(id);
                            },
                            "aria-label": "Toggle Favorite",
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('absolute top-2 z-20 p-1.5 bg-black/60 rounded-full transition-opacity opacity-0 group-hover:opacity-100 focus:opacity-100', direction === 'rtl' ? 'right-2' : 'left-2', isFavorite && 'opacity-100'),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('w-3.5 h-3.5 text-white', isFavorite && 'fill-red-500 text-red-500')
                            }, void 0, false, {
                                fileName: "[project]/src/components/content-card.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        ageRating !== undefined && type !== 'channel' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$age$2d$rating$2d$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            rating: ageRating,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute top-2 z-10", direction === 'rtl' ? 'left-2' : 'right-2')
                        }, void 0, false, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 78,
                            columnNumber: 61
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/content-card.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("space-y-1", direction === 'rtl' ? 'text-right' : 'text-left'),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-sm font-semibold text-foreground truncate",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 81,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground text-xs",
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/src/components/content-card.tsx",
                            lineNumber: 82,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/content-card.tsx",
                    lineNumber: 80,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/content-card.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/content-card.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(ContentCard, "Cyb5r4dL6zXPtjmCPJbJEgLeq1c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = ContentCard;
var _c;
__turbopack_context__.k.register(_c, "ContentCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Skeleton",
    ()=>Skeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
function Skeleton(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("animate-pulse rounded-md bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/skeleton.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Skeleton;
;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/content-card-skeleton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContentCardSkeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
function ContentCardSkeleton(param) {
    let { type } = param;
    const aspectRatio = type === 'movie' ? 'aspect-[9/16]' : 'aspect-video';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('relative overflow-hidden rounded-lg', aspectRatio),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                    className: "h-full w-full"
                }, void 0, false, {
                    fileName: "[project]/src/components/content-card-skeleton.tsx",
                    lineNumber: 10,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/content-card-skeleton.tsx",
                lineNumber: 9,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-4 w-5/6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/content-card-skeleton.tsx",
                        lineNumber: 13,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-3 w-3/4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/content-card-skeleton.tsx",
                        lineNumber: 14,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/content-card-skeleton.tsx",
                lineNumber: 12,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/content-card-skeleton.tsx",
        lineNumber: 8,
        columnNumber: 9
    }, this);
}
_c = ContentCardSkeleton;
var _c;
__turbopack_context__.k.register(_c, "ContentCardSkeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/carousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Carousel",
    ()=>Carousel,
    "CarouselContent",
    ()=>CarouselContent,
    "CarouselItem",
    ()=>CarouselItem,
    "CarouselNext",
    ()=>CarouselNext,
    "CarouselPrevious",
    ()=>CarouselPrevious
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const CarouselContext = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](null);
function useCarousel() {
    _s();
    const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](CarouselContext);
    if (!context) {
        throw new Error("useCarousel must be used within a <Carousel />");
    }
    return context;
}
_s(useCarousel, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const Carousel = /*#__PURE__*/ _s1(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = _s1((param, ref)=>{
    let { orientation = "horizontal", opts, setApi, plugins, className, children, ...props } = param;
    _s1();
    const [carouselRef, api] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y"
    }, plugins);
    const [canScrollPrev, setCanScrollPrev] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    const [canScrollNext, setCanScrollNext] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    const onSelect = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "Carousel.useCallback[onSelect]": (api)=>{
            if (!api) {
                return;
            }
            setCanScrollPrev(api.canScrollPrev());
            setCanScrollNext(api.canScrollNext());
        }
    }["Carousel.useCallback[onSelect]"], []);
    const scrollPrev = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "Carousel.useCallback[scrollPrev]": ()=>{
            api === null || api === void 0 ? void 0 : api.scrollPrev();
        }
    }["Carousel.useCallback[scrollPrev]"], [
        api
    ]);
    const scrollNext = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "Carousel.useCallback[scrollNext]": ()=>{
            api === null || api === void 0 ? void 0 : api.scrollNext();
        }
    }["Carousel.useCallback[scrollNext]"], [
        api
    ]);
    const handleKeyDown = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "Carousel.useCallback[handleKeyDown]": (event)=>{
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                scrollPrev();
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                scrollNext();
            }
        }
    }["Carousel.useCallback[handleKeyDown]"], [
        scrollPrev,
        scrollNext
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "Carousel.useEffect": ()=>{
            if (!api || !setApi) {
                return;
            }
            setApi(api);
        }
    }["Carousel.useEffect"], [
        api,
        setApi
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "Carousel.useEffect": ()=>{
            if (!api) {
                return;
            }
            onSelect(api);
            api.on("reInit", onSelect);
            api.on("select", onSelect);
            return ({
                "Carousel.useEffect": ()=>{
                    api === null || api === void 0 ? void 0 : api.off("select", onSelect);
                }
            })["Carousel.useEffect"];
        }
    }["Carousel.useEffect"], [
        api,
        onSelect
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CarouselContext.Provider, {
        value: {
            carouselRef,
            api: api,
            opts,
            orientation: orientation || ((opts === null || opts === void 0 ? void 0 : opts.axis) === "y" ? "vertical" : "horizontal"),
            scrollPrev,
            scrollNext,
            canScrollPrev,
            canScrollNext
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            onKeyDownCapture: handleKeyDown,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative", className),
            role: "region",
            "aria-roledescription": "carousel",
            ...props,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/carousel.tsx",
            lineNumber: 137,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/carousel.tsx",
        lineNumber: 124,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
}, "72w3/pym1wz2ZcTGqySg56b8KiQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
})), "72w3/pym1wz2ZcTGqySg56b8KiQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$react$2f$esm$2f$embla$2d$carousel$2d$react$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c1 = Carousel;
Carousel.displayName = "Carousel";
const CarouselContent = /*#__PURE__*/ _s2(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = _s2((param, ref)=>{
    let { className, ...props } = param;
    _s2();
    const { carouselRef, orientation } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: carouselRef,
        className: "overflow-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/carousel.tsx",
            lineNumber: 161,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/carousel.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "YNqN7/p8l2NfYueiPechI4IqsYo=", false, function() {
    return [
        useCarousel
    ];
})), "YNqN7/p8l2NfYueiPechI4IqsYo=", false, function() {
    return [
        useCarousel
    ];
});
_c3 = CarouselContent;
CarouselContent.displayName = "CarouselContent";
const CarouselItem = /*#__PURE__*/ _s3(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = _s3((param, ref)=>{
    let { className, ...props } = param;
    _s3();
    const { orientation } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        role: "group",
        "aria-roledescription": "slide",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/carousel.tsx",
        lineNumber: 182,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "bPPpMbUdjWnfcwMzP4altEp5ZJs=", false, function() {
    return [
        useCarousel
    ];
})), "bPPpMbUdjWnfcwMzP4altEp5ZJs=", false, function() {
    return [
        useCarousel
    ];
});
_c5 = CarouselItem;
CarouselItem.displayName = "CarouselItem";
const CarouselPrevious = /*#__PURE__*/ _s4(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = _s4((param, ref)=>{
    let { className, variant = "outline", size = "icon", ...props } = param;
    _s4();
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        ref: ref,
        variant: variant,
        size: size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute  h-8 w-8 rounded-full", orientation === "horizontal" ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", className),
        disabled: !canScrollPrev,
        onClick: scrollPrev,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/carousel.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Previous slide"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/carousel.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/carousel.tsx",
        lineNumber: 204,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "StVzzFT/dKvE6v0nHx014nh7DNA=", false, function() {
    return [
        useCarousel
    ];
})), "StVzzFT/dKvE6v0nHx014nh7DNA=", false, function() {
    return [
        useCarousel
    ];
});
_c7 = CarouselPrevious;
CarouselPrevious.displayName = "CarouselPrevious";
const CarouselNext = /*#__PURE__*/ _s5(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = _s5((param, ref)=>{
    let { className, variant = "outline", size = "icon", ...props } = param;
    _s5();
    const { orientation, scrollNext, canScrollNext } = useCarousel();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        ref: ref,
        variant: variant,
        size: size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute h-8 w-8 rounded-full", orientation === "horizontal" ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", className),
        disabled: !canScrollNext,
        onClick: scrollNext,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/carousel.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Next slide"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/carousel.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/carousel.tsx",
        lineNumber: 233,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "VthXVrvg+0LPsG5FRGeAaBGswm4=", false, function() {
    return [
        useCarousel
    ];
})), "VthXVrvg+0LPsG5FRGeAaBGswm4=", false, function() {
    return [
        useCarousel
    ];
});
_c9 = CarouselNext;
CarouselNext.displayName = "CarouselNext";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Carousel$React.forwardRef");
__turbopack_context__.k.register(_c1, "Carousel");
__turbopack_context__.k.register(_c2, "CarouselContent$React.forwardRef");
__turbopack_context__.k.register(_c3, "CarouselContent");
__turbopack_context__.k.register(_c4, "CarouselItem$React.forwardRef");
__turbopack_context__.k.register(_c5, "CarouselItem");
__turbopack_context__.k.register(_c6, "CarouselPrevious$React.forwardRef");
__turbopack_context__.k.register(_c7, "CarouselPrevious");
__turbopack_context__.k.register(_c8, "CarouselNext$React.forwardRef");
__turbopack_context__.k.register(_c9, "CarouselNext");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/advert-banner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdvertBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$safe$2d$image$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/safe-image.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/carousel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$autoplay$2f$esm$2f$embla$2d$carousel$2d$autoplay$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/embla-carousel-autoplay/esm/embla-carousel-autoplay.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/placeholder-images.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const adImages = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$placeholder$2d$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaceHolderImages"].filter((img)=>img.id.startsWith('ad_'));
const ADULT_CONTENT_KEY = 'hide_adult_content';
function AdvertBanner() {
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [hideAdult, setHideAdult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [shuffledImages, setShuffledImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdvertBanner.useEffect": ()=>{
            const shuffled = [
                ...adImages
            ].sort({
                "AdvertBanner.useEffect.shuffled": ()=>Math.random() - 0.5
            }["AdvertBanner.useEffect.shuffled"]);
            setShuffledImages(shuffled);
            const storedHideAdult = localStorage.getItem(ADULT_CONTENT_KEY);
            if (storedHideAdult !== null) {
                setHideAdult(JSON.parse(storedHideAdult));
            }
        }
    }["AdvertBanner.useEffect"], []);
    const displayedImages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdvertBanner.useMemo[displayedImages]": ()=>{
            if (hideAdult) {
                return shuffledImages.filter({
                    "AdvertBanner.useMemo[displayedImages]": (img)=>!img.isAdult
                }["AdvertBanner.useMemo[displayedImages]"]);
            }
            return shuffledImages;
        }
    }["AdvertBanner.useMemo[displayedImages]"], [
        hideAdult,
        shuffledImages
    ]);
    if (!displayedImages.length || !isVisible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "px-4 md:px-8 pt-4 relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                variant: "ghost",
                size: "icon",
                className: "absolute top-6 right-6 md:right-10 z-10 bg-black/50 hover:bg-black/70 text-white hover:text-white rounded-full h-6 w-6",
                onClick: ()=>setIsVisible(false),
                "aria-label": "Close advertisement",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/advert-banner.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/advert-banner.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Carousel"], {
                plugins: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$embla$2d$carousel$2d$autoplay$2f$esm$2f$embla$2d$carousel$2d$autoplay$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
                        delay: 4000,
                        stopOnInteraction: true
                    })
                ],
                opts: {
                    loop: true,
                    direction: "rtl"
                },
                className: "w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselContent"], {
                    children: displayedImages.map((image)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$carousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CarouselItem"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "aspect-[4/1] relative overflow-hidden rounded-lg",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$safe$2d$image$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: image.imageUrl,
                                    alt: image.description || "Advertisement",
                                    fill: true,
                                    className: "object-cover",
                                    referrerPolicy: "no-referrer",
                                    "data-ai-hint": image.imageHint
                                }, void 0, false, {
                                    fileName: "[project]/src/components/advert-banner.tsx",
                                    lineNumber: 59,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/advert-banner.tsx",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this)
                        }, image.id, false, {
                            fileName: "[project]/src/components/advert-banner.tsx",
                            lineNumber: 57,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/advert-banner.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/advert-banner.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/advert-banner.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(AdvertBanner, "n1X41dUwZONOhEV4Xv5r/h1+i+E=");
_c = AdvertBanner;
var _c;
__turbopack_context__.k.register(_c, "AdvertBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(main)/search/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SearchPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/contexts/language-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/content-card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2d$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/content-card-skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$debounce$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/use-debounce/dist/index.module.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$advert$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/advert-banner.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$navigation$2d$categories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/navigation-categories.ts [app-client] (ecmascript)");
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
const ADULT_CONTENT_KEY = 'hide_adult_content';
const FAVORITE_CHANNELS_KEY = 'favorite_channels';
const FAVORITE_MOVIES_KEY = 'favorite_movies';
const FAVORITE_SERIES_KEY = 'favorite_series';
function SearchPage() {
    _s();
    const { t, direction, language } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [debouncedQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$debounce$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebounce"])(query, 300);
    const [activeChip, setActiveChip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [hideAdult, setHideAdult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [searching, setSearching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [results, setResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [favoriteChannels, setFavoriteChannels] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [favoriteMovies, setFavoriteMovies] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [favoriteSeries, setFavoriteSeries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchPage.useEffect": ()=>{
            const storedHideAdult = localStorage.getItem(ADULT_CONTENT_KEY);
            if (storedHideAdult !== null) {
                setHideAdult(JSON.parse(storedHideAdult));
            }
            const storedFavChannels = localStorage.getItem(FAVORITE_CHANNELS_KEY);
            if (storedFavChannels) setFavoriteChannels(new Set(JSON.parse(storedFavChannels)));
            const storedFavMovies = localStorage.getItem(FAVORITE_MOVIES_KEY);
            if (storedFavMovies) setFavoriteMovies(new Set(JSON.parse(storedFavMovies)));
            const storedFavSeries = localStorage.getItem(FAVORITE_SERIES_KEY);
            if (storedFavSeries) setFavoriteSeries(new Set(JSON.parse(storedFavSeries)));
            setActiveChip(t('all'));
            setLoading(false);
        }
    }["SearchPage.useEffect"], [
        t
    ]);
    const virginsOneChip = 'VirginsOne';
    const joyt1Chip = 'Joyt1';
    const youthClassicsChip = t('youthClassics');
    const docStoryChip = t('docStory');
    const familyContentChip = t('familyContent');
    const adultContentChip = t('adultContent');
    const allChannelsChip = t('allChannels');
    const chips = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchPage.useMemo[chips]": ()=>{
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$navigation$2d$categories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SEARCH_PAGE_CHIPS"].filter({
                "SearchPage.useMemo[chips]": (chip)=>!chip.adultOnly || !hideAdult
            }["SearchPage.useMemo[chips]"]).map({
                "SearchPage.useMemo[chips]": (chip)=>{
                    var _chip_staticLabel;
                    return (_chip_staticLabel = chip.staticLabel) !== null && _chip_staticLabel !== void 0 ? _chip_staticLabel : chip.labelKey ? t(chip.labelKey) : chip.id;
                }
            }["SearchPage.useMemo[chips]"]);
        }
    }["SearchPage.useMemo[chips]"], [
        t,
        hideAdult
    ]);
    const BackIcon = direction === 'rtl' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"];
    const handleFavoriteToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "SearchPage.useCallback[handleFavoriteToggle]": (id, type)=>{
            let key;
            let favorites;
            let setFavorites;
            if (type === 'channel') {
                key = FAVORITE_CHANNELS_KEY;
                favorites = favoriteChannels;
                setFavorites = setFavoriteChannels;
            } else if (type === 'movie') {
                key = FAVORITE_MOVIES_KEY;
                favorites = favoriteMovies;
                setFavorites = setFavoriteMovies;
            } else {
                key = FAVORITE_SERIES_KEY;
                favorites = favoriteSeries;
                setFavorites = setFavoriteSeries;
            }
            const newFavorites = new Set(favorites);
            if (newFavorites.has(id)) {
                newFavorites.delete(id);
            } else {
                newFavorites.add(id);
            }
            setFavorites(newFavorites);
            localStorage.setItem(key, JSON.stringify(Array.from(newFavorites)));
        }
    }["SearchPage.useCallback[handleFavoriteToggle]"], [
        favoriteChannels,
        favoriteMovies,
        favoriteSeries
    ]);
    const getIsFavorite = (id, type)=>{
        if (type === 'channel') return favoriteChannels.has(id);
        if (type === 'movie') return favoriteMovies.has(id);
        if (type === 'series') return favoriteSeries.has(id);
        return false;
    };
    const formatPremiereDate = (dateStr)=>{
        const date = new Date(dateStr);
        const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-US';
        return new Intl.DateTimeFormat(locale, {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchPage.useEffect": ()=>{
            if (loading) return;
            setSearching(true);
            const processContent = {
                "SearchPage.useEffect.processContent": ()=>{
                    const lowerCaseQuery = debouncedQuery.toLowerCase();
                    let allContent = [];
                    // Deduplication helper to prevent duplicate key errors
                    const getUnique = {
                        "SearchPage.useEffect.processContent.getUnique": (items)=>{
                            const seen = new Set();
                            return items.filter({
                                "SearchPage.useEffect.processContent.getUnique": (item)=>{
                                    if (seen.has(item.id)) return false;
                                    seen.add(item.id);
                                    return true;
                                }
                            }["SearchPage.useEffect.processContent.getUnique"]);
                        }
                    }["SearchPage.useEffect.processContent.getUnique"];
                    const allChannelsPool = getUnique(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["channels"]);
                    const allMoviesPool = getUnique(hideAdult ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["movies"].filter({
                        "SearchPage.useEffect.processContent.allMoviesPool": (m)=>m.ageRating < 18
                    }["SearchPage.useEffect.processContent.allMoviesPool"]) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["movies"]);
                    const allSeriesPool = getUnique(hideAdult ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["series"].filter({
                        "SearchPage.useEffect.processContent.allSeriesPool": (s)=>s.ageRating < 18
                    }["SearchPage.useEffect.processContent.allSeriesPool"]) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["series"]);
                    const getFiltered = {
                        "SearchPage.useEffect.processContent.getFiltered": (items)=>{
                            if (!debouncedQuery) return items;
                            return items.filter({
                                "SearchPage.useEffect.processContent.getFiltered": (item)=>{
                                    const title = 'name' in item ? item.name : t(item.title);
                                    return title.toLowerCase().includes(lowerCaseQuery);
                                }
                            }["SearchPage.useEffect.processContent.getFiltered"]);
                        }
                    }["SearchPage.useEffect.processContent.getFiltered"];
                    if (activeChip === t('all')) {
                        allContent.push(...getFiltered(allChannelsPool).map({
                            "SearchPage.useEffect.processContent": (c)=>({
                                    ...c,
                                    type: 'channel'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const filteredMovies = getFiltered(allMoviesPool).map({
                            "SearchPage.useEffect.processContent.filteredMovies": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent.filteredMovies"]);
                        const filteredSeries = getFiltered(allSeriesPool).map({
                            "SearchPage.useEffect.processContent.filteredSeries": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent.filteredSeries"]);
                        allContent.push(...filteredMovies.sort({
                            "SearchPage.useEffect.processContent": ()=>Math.random() - 0.5
                        }["SearchPage.useEffect.processContent"]));
                        allContent.push(...filteredSeries.sort({
                            "SearchPage.useEffect.processContent": ()=>Math.random() - 0.5
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === allChannelsChip) {
                        allContent.push(...getFiltered(allChannelsPool).map({
                            "SearchPage.useEffect.processContent": (c)=>({
                                    ...c,
                                    type: 'channel'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === t('allMovies')) {
                        allContent.push(...getFiltered(allMoviesPool).map({
                            "SearchPage.useEffect.processContent": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === t('allSeries')) {
                        allContent.push(...getFiltered(allSeriesPool).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === virginsOneChip) {
                        const virginsOneChannelIds = [
                            'd-television',
                            'al-thania-iraq',
                            'kidztoonz-channel',
                            'story-tv',
                            'viva',
                            'hits',
                            'ain-tv-hd',
                            'kineko-tv-ms',
                            'mora-tv',
                            'star-rouge-tv',
                            'gizmo',
                            'cinema-al-shabab',
                            'verta-channel',
                            'rewind-tv',
                            '1-passion',
                            'tiava-hd',
                            'eva',
                            'r-plus-massia',
                            'bravo',
                            'bravo-duo',
                            'bravo-trio',
                            'serial-plus',
                            'kino-plus',
                            'humor-plus',
                            'veralt-plus',
                            'iris-tv',
                            'youth-classics-channel'
                        ];
                        const virginsOneChannels = virginsOneChannelIds.map({
                            "SearchPage.useEffect.processContent.virginsOneChannels": (id)=>allChannelsPool.find({
                                    "SearchPage.useEffect.processContent.virginsOneChannels": (c)=>c.id === id
                                }["SearchPage.useEffect.processContent.virginsOneChannels"])
                        }["SearchPage.useEffect.processContent.virginsOneChannels"]).filter({
                            "SearchPage.useEffect.processContent.virginsOneChannels": (c)=>!!c
                        }["SearchPage.useEffect.processContent.virginsOneChannels"]);
                        allContent.push(...getFiltered(virginsOneChannels).map({
                            "SearchPage.useEffect.processContent": (c)=>({
                                    ...c,
                                    type: 'channel'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const mineScopeMovies = allMoviesPool.filter({
                            "SearchPage.useEffect.processContent.mineScopeMovies": (m)=>m.category === '4Entertainment' || m.category === 'MineScope Original' || m.category === '4Entertainment Original' || m.category === 'Verta' || m.category === 'VIVA' || m.category === 'VirginsOne' || m.category === 'سينما الشباب' || m.category === 'HITS Originals' || [
                                    'the-final-revenge',
                                    'creepypasta',
                                    'obaydfox-imitating-middle-eastern-clips',
                                    'minescope-red-wedding',
                                    'best-vs-mbc6',
                                    'mad-hound',
                                    'enemies-to-lovers',
                                    'ms-playgirl-fell-in-love-with-mr-romantic',
                                    'tendencia',
                                    'booty-heroes'
                                ].includes(m.id)
                        }["SearchPage.useEffect.processContent.mineScopeMovies"]);
                        allContent.push(...getFiltered(mineScopeMovies).map({
                            "SearchPage.useEffect.processContent": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const mineScopeSeries = allSeriesPool.filter({
                            "SearchPage.useEffect.processContent.mineScopeSeries": (s)=>{
                                var _s_subCategories, _s_subCategories1;
                                return s.category === '4Entertainment' || s.category === 'MineScope' || s.category === 'Verta' || s.category === 'VIVA' || s.category === 'VirginsOne' || s.category === 'R+' || ((_s_subCategories = s.subCategories) === null || _s_subCategories === void 0 ? void 0 : _s_subCategories.includes('4Entertainment')) || ((_s_subCategories1 = s.subCategories) === null || _s_subCategories1 === void 0 ? void 0 : _s_subCategories1.includes('R+')) || [
                                    'valeria-and-erick',
                                    'yomyat-daaboul-wa-alishko',
                                    'd4',
                                    'ahmad-hero',
                                    'yomyat-hamody-saif',
                                    'kaido-moon-craft',
                                    'sharara-show',
                                    'deviantart-arabic',
                                    'dont-mess-with-the-angel',
                                    'love-island-minescope',
                                    'mystery-lies',
                                    'bobby-world',
                                    'the-purge',
                                    'kvgd69',
                                    'blades-magic',
                                    'mystreet',
                                    'yuzumi-rinelia',
                                    'karusel-disney-9',
                                    'speedpaint',
                                    'garteam',
                                    'big-brother-minescope'
                                ].includes(s.id);
                            }
                        }["SearchPage.useEffect.processContent.mineScopeSeries"]);
                        allContent.push(...getFiltered(mineScopeSeries).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === joyt1Chip) {
                        const joyt1Series = allSeriesPool.filter({
                            "SearchPage.useEffect.processContent.joyt1Series": (s)=>[
                                    'love-island-minescope',
                                    'mystery-lies',
                                    'bobby-world',
                                    'the-purge',
                                    'blades-magic',
                                    'mystreet',
                                    'yuzumi-rinelia',
                                    'karusel-disney-9',
                                    'speedpaint'
                                ].includes(s.id)
                        }["SearchPage.useEffect.processContent.joyt1Series"]);
                        allContent.push(...getFiltered(joyt1Series).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const joyt1ChannelIds = [
                            'joyt1',
                            'joyt9',
                            'micro-tv',
                            'filmo',
                            'youth-classics-channel'
                        ];
                        const joyt1Channels = joyt1ChannelIds.map({
                            "SearchPage.useEffect.processContent.joyt1Channels": (id)=>allChannelsPool.find({
                                    "SearchPage.useEffect.processContent.joyt1Channels": (c)=>c.id === id
                                }["SearchPage.useEffect.processContent.joyt1Channels"])
                        }["SearchPage.useEffect.processContent.joyt1Channels"]).filter({
                            "SearchPage.useEffect.processContent.joyt1Channels": (c)=>!!c
                        }["SearchPage.useEffect.processContent.joyt1Channels"]);
                        allContent.push(...getFiltered(joyt1Channels).map({
                            "SearchPage.useEffect.processContent": (c)=>({
                                    ...c,
                                    type: 'channel'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === youthClassicsChip) {
                        const youthClassicsIds = [
                            'mystery-lies',
                            'love-island-minescope',
                            'the-music-freaks',
                            'telegachers',
                            'blades-magic',
                            'bobby-world',
                            'the-purge',
                            'kvgd69',
                            'mystreet',
                            'yuzumi-rinelia',
                            'karusel-disney-9',
                            'speedpaint',
                            'in-your-arms',
                            'big-brother-minescope',
                            'ghalaba-craft',
                            'minescope-music',
                            'minescope-creative-series',
                            'deviantart-arabic',
                            'iraq-craft',
                            'khaleej-craft',
                            'mostafa-gameover-small-series',
                            'lastcraft',
                            'dirt-craft',
                            'sky-factory',
                            'sky-factory-2',
                            'crazy-craft',
                            'arab-craft',
                            'master-craft',
                            'class-craft',
                            'super-craft',
                            'diamond-craft',
                            'sky-block',
                            'giant-blocks',
                            'mega-sky-block',
                            'surviving-real-life',
                            'mustafa-gameover-hardcore',
                            'mustafa-gameover-island',
                            'pixel-craft',
                            'road-to-the-warden',
                            'clans-craft',
                            'biome-craft',
                            'series-name-2024',
                            'hard-life',
                            'kingdom-of-dragons',
                            'half-heart',
                            'last-life',
                            'earth-craft',
                            'infinity-craft',
                            'drone-craft',
                            'real-craft',
                            'dream-craft',
                            'cloud-craft'
                        ];
                        const youthClassicsSeries = allSeriesPool.filter({
                            "SearchPage.useEffect.processContent.youthClassicsSeries": (s)=>youthClassicsIds.includes(s.id)
                        }["SearchPage.useEffect.processContent.youthClassicsSeries"]);
                        allContent.push(...getFiltered(youthClassicsSeries).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === docStoryChip) {
                        const docMovies = allMoviesPool.filter({
                            "SearchPage.useEffect.processContent.docMovies": (m)=>m.category === 'DocStory'
                        }["SearchPage.useEffect.processContent.docMovies"]);
                        allContent.push(...getFiltered(docMovies).map({
                            "SearchPage.useEffect.processContent": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const docChannels = allChannelsPool.filter({
                            "SearchPage.useEffect.processContent.docChannels": (c)=>c.name === 'DocStory'
                        }["SearchPage.useEffect.processContent.docChannels"]);
                        allContent.push(...getFiltered(docChannels).map({
                            "SearchPage.useEffect.processContent": (c)=>({
                                    ...c,
                                    type: 'channel'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === familyContentChip) {
                        const familyChannelIds = [
                            'kidztoonz-channel',
                            'story-tv',
                            'icefox-tv',
                            'mbc3'
                        ];
                        const familyChannelsPool = familyChannelIds.map({
                            "SearchPage.useEffect.processContent.familyChannelsPool": (id, idx)=>{
                                const ch = allChannelsPool.find({
                                    "SearchPage.useEffect.processContent.familyChannelsPool.ch": (c)=>c.id === id
                                }["SearchPage.useEffect.processContent.familyChannelsPool.ch"]);
                                if (ch) return {
                                    ...ch,
                                    number: (idx + 1).toString().padStart(4, '0'),
                                    type: 'channel'
                                };
                                return null;
                            }
                        }["SearchPage.useEffect.processContent.familyChannelsPool"]).filter({
                            "SearchPage.useEffect.processContent.familyChannelsPool": (c)=>!!c
                        }["SearchPage.useEffect.processContent.familyChannelsPool"]);
                        allContent.push(...getFiltered(familyChannelsPool));
                        const familyMovieIds = [
                            'miraculous-world-shanghai',
                            'ladybug-cat-noir-the-movie',
                            'ralph-breaks-the-internet',
                            'wreck-it-ralph',
                            'miraculous-world-ny',
                            'miraculous-world-paris',
                            'miraculous-world-tokyo',
                            'miraculous-world-london',
                            'toy-story',
                            'toy-story-2',
                            'toy-story-3',
                            'toy-story-4',
                            'the-emoji-movie',
                            'toy-story-5',
                            'captain-underpants-the-first-epic-movie',
                            'the-boss-baby',
                            'the-boss-baby-family-business',
                            'the-incredibles',
                            'incredibles-2',
                            'soul',
                            'meet-the-robinsons',
                            'lego-ninjago-movie',
                            'trolls',
                            'inside-out',
                            'inside-out-2',
                            'spongebob-movie-1',
                            'spongebob-movie-2',
                            'spongebob-movie-3',
                            'spongebob-movie-4',
                            'turning-red',
                            'a-minecraft-movie'
                        ];
                        const familySeriesIds = [
                            'lola-mila',
                            'miraculous',
                            'yomyat-daaboul-wa-alishko',
                            'poor-snake-troll',
                            'poor-snake-find-home',
                            'troll-pencil',
                            'leo-and-merae',
                            'troll-robber',
                            'ahmad-hero',
                            'd4',
                            'dude-thats-my-ghost',
                            'kuu-kuu-harajuku'
                        ];
                        const familyMovies = allMoviesPool.filter({
                            "SearchPage.useEffect.processContent.familyMovies": (m)=>familyMovieIds.includes(m.id)
                        }["SearchPage.useEffect.processContent.familyMovies"]);
                        allContent.push(...getFiltered(familyMovies).map({
                            "SearchPage.useEffect.processContent": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        const familySeries = allSeriesPool.filter({
                            "SearchPage.useEffect.processContent.familySeries": (s)=>familySeriesIds.includes(s.id)
                        }["SearchPage.useEffect.processContent.familySeries"]);
                        allContent.push(...getFiltered(familySeries).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    } else if (activeChip === t('adultContent')) {
                        const adultMoviesPool = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["movies"].filter({
                            "SearchPage.useEffect.processContent.adultMoviesPool": (m)=>m.ageRating >= 18
                        }["SearchPage.useEffect.processContent.adultMoviesPool"]);
                        const adultSeriesPool = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["series"].filter({
                            "SearchPage.useEffect.processContent.adultSeriesPool": (s)=>s.ageRating >= 18
                        }["SearchPage.useEffect.processContent.adultSeriesPool"]);
                        allContent.push(...getFiltered(adultMoviesPool).map({
                            "SearchPage.useEffect.processContent": (m)=>({
                                    ...m,
                                    type: 'movie'
                                })
                        }["SearchPage.useEffect.processContent"]));
                        allContent.push(...getFiltered(adultSeriesPool).map({
                            "SearchPage.useEffect.processContent": (s)=>({
                                    ...s,
                                    type: 'series'
                                })
                        }["SearchPage.useEffect.processContent"]));
                    }
                    const randomizedChips = [
                        virginsOneChip,
                        joyt1Chip,
                        youthClassicsChip,
                        docStoryChip,
                        t('allMovies'),
                        t('allSeries'),
                        t('adultContent')
                    ];
                    if (randomizedChips.includes(activeChip)) {
                        if (activeChip === virginsOneChip) {
                            const channelsPart = allContent.filter({
                                "SearchPage.useEffect.processContent.channelsPart": (r)=>r.type === 'channel'
                            }["SearchPage.useEffect.processContent.channelsPart"]);
                            const othersPart = allContent.filter({
                                "SearchPage.useEffect.processContent.othersPart": (r)=>r.type !== 'channel'
                            }["SearchPage.useEffect.processContent.othersPart"]);
                            allContent = [
                                ...channelsPart,
                                ...[
                                    ...othersPart
                                ].sort({
                                    "SearchPage.useEffect.processContent": ()=>Math.random() - 0.5
                                }["SearchPage.useEffect.processContent"])
                            ];
                        } else if (activeChip === joyt1Chip) {
                            const channelsPart = allContent.filter({
                                "SearchPage.useEffect.processContent.channelsPart": (r)=>r.type === 'channel'
                            }["SearchPage.useEffect.processContent.channelsPart"]);
                            const othersPart = allContent.filter({
                                "SearchPage.useEffect.processContent.othersPart": (r)=>r.type !== 'channel'
                            }["SearchPage.useEffect.processContent.othersPart"]);
                            allContent = [
                                ...channelsPart,
                                ...[
                                    ...othersPart
                                ].sort({
                                    "SearchPage.useEffect.processContent": ()=>Math.random() - 0.5
                                }["SearchPage.useEffect.processContent"])
                            ];
                        } else {
                            allContent = [
                                ...allContent
                            ].sort({
                                "SearchPage.useEffect.processContent": ()=>Math.random() - 0.5
                            }["SearchPage.useEffect.processContent"]);
                        }
                    }
                    setResults(allContent);
                    setSearching(false);
                }
            }["SearchPage.useEffect.processContent"];
            const searchTimer = setTimeout(processContent, 500);
            return ({
                "SearchPage.useEffect": ()=>clearTimeout(searchTimer)
            })["SearchPage.useEffect"];
        }
    }["SearchPage.useEffect"], [
        debouncedQuery,
        activeChip,
        t,
        hideAdult,
        loading,
        virginsOneChip,
        joyt1Chip,
        youthClassicsChip,
        docStoryChip,
        familyContentChip,
        allChannelsChip
    ]);
    const renderResults = ()=>{
        if (searching) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-4",
                children: Array.from({
                    length: 18
                }).map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2d$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        type: "movie"
                    }, index, false, {
                        fileName: "[project]/src/app/(main)/search/page.tsx",
                        lineNumber: 347,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/(main)/search/page.tsx",
                lineNumber: 345,
                columnNumber: 13
            }, this);
        }
        if (results.length === 0) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center text-muted-foreground pt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: t('noResultsFound')
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 356,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(main)/search/page.tsx",
                lineNumber: 355,
                columnNumber: 13
            }, this);
        }
        const isAdult = activeChip === t('adultContent');
        const pepinOriginalResults = isAdult ? results.filter((r)=>{
            var _r_subCategories;
            return r.type !== 'channel' && (r.category === 'Pepin Original' || Boolean('subCategories' in r && ((_r_subCategories = r.subCategories) === null || _r_subCategories === void 0 ? void 0 : _r_subCategories.includes('Pepin Original'))));
        }) : [];
        const channelsResults = results.filter((r)=>r.type === 'channel');
        const moviesResults = results.filter((r)=>r.type === 'movie');
        const seriesResults = results.filter((r)=>r.type === 'series');
        const youthCinemaIds = [
            'the-final-revenge',
            'creepypasta',
            'obaydfox-imitating-middle-eastern-clips',
            'minescope-red-wedding',
            'best-vs-mbc6',
            'mad-hound',
            'enemies-to-lovers',
            'love-and-crime',
            'aphmaus-first-movie',
            'master-x-home',
            'sonic-unleashed-the-movie',
            'ms-playgirl-fell-in-love-with-mr-romantic',
            'booty-heroes',
            'yomyat-oka-wal-iphone',
            'yomyat-oka-wal-playstation',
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
            'scream-a-short-gacha-horror-film',
            'scream-2-revenge-of-the-ghost',
            'scream-3-the-last-scare'
        ];
        const is4Ent = activeChip === virginsOneChip;
        const isJoyt1 = activeChip === joyt1Chip;
        const isYouthClassics = activeChip === youthClassicsChip;
        const isDoc = activeChip === docStoryChip;
        const isFamily = activeChip === familyContentChip;
        const isAll = activeChip === t('all');
        const isScrollable = is4Ent || isJoyt1 || isAll || isDoc || isFamily || isAdult;
        const youthCinemaResults = is4Ent ? moviesResults.filter((m)=>youthCinemaIds.includes(m.id) || m.category === 'سينما الشباب' || m.category === 'MineScope Original' || m.category === '4Entertainment Original') : [];
        const regularMoviesResults = moviesResults;
        const vivaOriginalResults = is4Ent ? results.filter((r)=>{
            var _r_subCategories, _r_subCategories1;
            return (r.category === 'Verta' || r.category === 'VIVA' || 'subCategories' in r && Boolean(((_r_subCategories = r.subCategories) === null || _r_subCategories === void 0 ? void 0 : _r_subCategories.includes('VIVA')) || ((_r_subCategories1 = r.subCategories) === null || _r_subCategories1 === void 0 ? void 0 : _r_subCategories1.includes('Viva')))) && r.id !== 'love-island-minescope';
        }) : [];
        const dTelevisionIds = [
            'yomyat-cn-johnny-al-jameel',
            'yomyat-daaboul-wa-alishko',
            'yomyat-d-television-x-al-jameel',
            'yomyat-hamody-saif',
            'garteam',
            'ace-food-anime-kitchen',
            'd4',
            'epic-center'
        ];
        const dTelevisionResults = is4Ent ? seriesResults.filter((s)=>dTelevisionIds.includes(s.id)) : [];
        const rPlusResults = is4Ent ? seriesResults.filter((s)=>{
            var _s_subCategories;
            return s.category === 'R+' || ((_s_subCategories = s.subCategories) === null || _s_subCategories === void 0 ? void 0 : _s_subCategories.includes('R+')) || s.id === 'valeria-and-erick';
        }) : [];
        const kidzToonzIds = [
            'd4',
            'yomyat-daaboul-wa-alishko',
            'ahmad-hero'
        ];
        const kidzToonzResults = is4Ent ? seriesResults.filter((s)=>kidzToonzIds.includes(s.id)) : [];
        const hitsOriginalsResults = is4Ent ? moviesResults.filter((m)=>{
            var _m_subCategories;
            return m.category === 'HITS Originals' || ((_m_subCategories = m.subCategories) === null || _m_subCategories === void 0 ? void 0 : _m_subCategories.includes('HITS Originals')) || m.id === 'tendencia';
        }) : [];
        const showExclusive = activeChip === t('all') || activeChip === allChannelsChip;
        const exclusiveChannels = showExclusive ? channelsResults.filter((c)=>c.category === 'OUR_CHANNELS') : [];
        const regularChannels = activeChip === t('all') || activeChip === allChannelsChip || activeChip === familyContentChip || activeChip === joyt1Chip || activeChip === virginsOneChip ? activeChip === familyContentChip || activeChip === joyt1Chip || activeChip === virginsOneChip ? channelsResults : channelsResults.filter((c)=>c.category !== 'OUR_CHANNELS') : [];
        const moviesHeader = isDoc ? t('documentaryFilms') : is4Ent ? t('originalMovies') : t('allMovies');
        const seriesHeader = is4Ent || isDoc || isJoyt1 || isYouthClassics ? t('originalSeriesAndShows') : t('allSeries');
        const containerClass = isScrollable ? "flex flex-nowrap overflow-x-auto gap-4 pb-4 no-scrollbar" : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-4";
        const itemClass = isScrollable ? "w-[calc(50%-8px)] sm:w-[calc(33.33%-11px)] md:w-[calc(20%-13px)] xl:w-[calc(16.66%-14px)] shrink-0" : "";
        const allNonExclusive = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["channels"].filter((c)=>c.category !== 'OUR_CHANNELS');
        const channelsBlock = regularChannels.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-base font-black text-white mb-4",
                    children: activeChip === virginsOneChip || activeChip === joyt1Chip ? t('channels') : t('allChannels')
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 435,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: containerClass,
                    children: regularChannels.map((item)=>{
                        let displayNum = item.number;
                        if (activeChip === t('all') || activeChip === allChannelsChip) {
                            const globalIndex = allNonExclusive.findIndex((c)=>c.id === item.id);
                            displayNum = globalIndex !== -1 ? (globalIndex + 1).toString().padStart(4, '0') : item.number;
                        } else if (activeChip === joyt1Chip) {
                            const joyt1ChannelIds = [
                                'joyt1',
                                'joyt9',
                                'micro-tv',
                                'filmo',
                                'youth-classics-channel'
                            ];
                            const idx = joyt1ChannelIds.indexOf(item.id);
                            if (idx !== -1) displayNum = (idx + 1).toString().padStart(4, '0');
                        } else if (activeChip === virginsOneChip) {
                            const v1Ids = [
                                'd-television',
                                'al-thania-iraq',
                                'kidztoonz-channel',
                                'story-tv',
                                'viva',
                                'hits',
                                'ain-tv-hd',
                                'kineko-tv-ms',
                                'mora-tv',
                                'star-rouge-tv',
                                'gizmo',
                                'cinema-al-shabab',
                                'verta-channel',
                                'rewind-tv',
                                '1-passion',
                                'tiava-hd',
                                'eva',
                                'r-plus-massia',
                                'bravo',
                                'bravo-duo',
                                'bravo-trio',
                                'serial-plus',
                                'kino-plus',
                                'humor-plus',
                                'veralt-plus',
                                'iris-tv',
                                'youth-classics-channel'
                            ];
                            const idx = v1Ids.indexOf(item.id);
                            if (idx !== -1) displayNum = (idx + 1).toString().padStart(4, '0');
                        }
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: itemClass,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: item.id,
                                title: item.name,
                                subtitle: displayNum,
                                imageUrl: item.logo,
                                type: "channel",
                                isFavorite: getIsFavorite(item.id, 'channel'),
                                onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'channel')
                            }, void 0, false, {
                                fileName: "[project]/src/app/(main)/search/page.tsx",
                                lineNumber: 463,
                                columnNumber: 19
                            }, this)
                        }, "".concat(item.type, "-").concat(item.id), false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 462,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 436,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(main)/search/page.tsx",
            lineNumber: 434,
            columnNumber: 7
        }, this);
        const moviesBlock = regularMoviesResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-base font-black text-white mb-4",
                    children: moviesHeader
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 481,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: containerClass,
                    children: regularMoviesResults.map((item)=>{
                        const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                        const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: itemClass,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: item.id,
                                title: t(item.title),
                                subtitle: subtitleText,
                                imageUrl: item.posterUrl,
                                type: "movie",
                                ageRating: item.ageRating,
                                isFavorite: getIsFavorite(item.id, 'movie'),
                                onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'movie')
                            }, void 0, false, {
                                fileName: "[project]/src/app/(main)/search/page.tsx",
                                lineNumber: 491,
                                columnNumber: 19
                            }, this)
                        }, "".concat(item.type, "-").concat(item.id), false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 490,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 482,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(main)/search/page.tsx",
            lineNumber: 480,
            columnNumber: 7
        }, this);
        const pepinOriginalBlock = isAdult && pepinOriginalResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-base font-black text-white mb-4",
                    children: "Pepin Original"
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 510,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: containerClass,
                    children: pepinOriginalResults.map((item)=>{
                        const subtitleText = 'year' in item ? t(String(item.year)) : '';
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: itemClass,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: item.id,
                                title: t(item.title),
                                subtitle: subtitleText,
                                imageUrl: item.posterUrl,
                                type: "movie",
                                ageRating: item.ageRating,
                                isFavorite: getIsFavorite(item.id, 'movie'),
                                onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'movie')
                            }, void 0, false, {
                                fileName: "[project]/src/app/(main)/search/page.tsx",
                                lineNumber: 516,
                                columnNumber: 19
                            }, this)
                        }, "".concat(item.type, "-").concat(item.id, "-pepin"), false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 515,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 511,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(main)/search/page.tsx",
            lineNumber: 509,
            columnNumber: 7
        }, this);
        const seriesBlock = seriesResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-base font-black text-white mb-4",
                    children: seriesHeader
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 535,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: containerClass,
                    children: seriesResults.map((item)=>{
                        const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                        const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: itemClass,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                id: item.id,
                                title: t(item.title),
                                subtitle: subtitleText,
                                imageUrl: item.posterUrl,
                                type: "series",
                                ageRating: item.ageRating,
                                isFavorite: getIsFavorite(item.id, 'series'),
                                onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'series')
                            }, void 0, false, {
                                fileName: "[project]/src/app/(main)/search/page.tsx",
                                lineNumber: 545,
                                columnNumber: 19
                            }, this)
                        }, "".concat(item.type, "-").concat(item.id), false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 544,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 536,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(main)/search/page.tsx",
            lineNumber: 534,
            columnNumber: 7
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-8 mt-[-5px]",
            children: [
                exclusiveChannels.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: t('ourExclusiveChannels')
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 566,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: exclusiveChannels.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: item.name,
                                        subtitle: item.number,
                                        imageUrl: item.logo,
                                        type: "channel",
                                        isFavorite: getIsFavorite(item.id, 'channel'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'channel')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 570,
                                        columnNumber: 19
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 569,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 567,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 565,
                    columnNumber: 11
                }, this),
                isAll ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        channelsBlock,
                        moviesBlock,
                        seriesBlock
                    ]
                }, void 0, true) : isAdult ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        pepinOriginalBlock,
                        channelsBlock,
                        moviesBlock,
                        seriesBlock
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: is4Ent || isJoyt1 || isYouthClassics ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            channelsBlock,
                            moviesBlock,
                            seriesBlock
                        ]
                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            channelsBlock,
                            seriesBlock,
                            moviesBlock
                        ]
                    }, void 0, true)
                }, void 0, false),
                dTelevisionResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: "D Television"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 618,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: dTelevisionResults.map((item)=>{
                                const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: item.posterUrl,
                                        type: "series",
                                        ageRating: item.ageRating,
                                        isFavorite: getIsFavorite(item.id, 'series'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'series')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 628,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-dtelevision"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 627,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 619,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 617,
                    columnNumber: 11
                }, this),
                rPlusResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: "R+"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 647,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: rPlusResults.map((item)=>{
                                const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: item.posterUrl,
                                        type: "series",
                                        ageRating: item.ageRating,
                                        isFavorite: getIsFavorite(item.id, 'series'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'series')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 657,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-rplus"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 656,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 648,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 646,
                    columnNumber: 11
                }, this),
                kidzToonzResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: "KidzToonz Channel Original"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 676,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: kidzToonzResults.map((item)=>{
                                const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: item.posterUrl,
                                        type: "series",
                                        ageRating: item.ageRating,
                                        isFavorite: getIsFavorite(item.id, 'series'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'series')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 686,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-kidztoonz"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 685,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 677,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 675,
                    columnNumber: 11
                }, this),
                hitsOriginalsResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: "HITS Originals"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 705,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: hitsOriginalsResults.map((item)=>{
                                const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: item.posterUrl,
                                        type: "movie",
                                        ageRating: item.ageRating,
                                        isFavorite: getIsFavorite(item.id, 'movie'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'movie')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 715,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-hits"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 714,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 706,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 704,
                    columnNumber: 11
                }, this),
                youthCinemaResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: "سينما الشباب"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 734,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: youthCinemaResults.map((item)=>{
                                const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                const subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: item.posterUrl,
                                        type: "movie",
                                        ageRating: item.ageRating,
                                        isFavorite: getIsFavorite(item.id, 'movie'),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, 'movie')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 744,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-youth"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 743,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 735,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 733,
                    columnNumber: 11
                }, this),
                vivaOriginalResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-black text-white mb-4",
                            children: t('vivaOriginal')
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 763,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: containerClass,
                            children: vivaOriginalResults.map((item)=>{
                                let subtitleText = '';
                                if ('year' in item) {
                                    const isFuture = item.premiereDate && new Date(item.premiereDate) > new Date();
                                    subtitleText = isFuture ? t('startingIn').replace('{{date}}', formatPremiereDate(item.premiereDate)) : t(String(item.year));
                                } else if ('number' in item) {
                                    subtitleText = item.number;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: itemClass,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$content$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        id: item.id,
                                        title: 'name' in item ? item.name : t(item.title),
                                        subtitle: subtitleText,
                                        imageUrl: 'logo' in item ? item.logo : item.posterUrl,
                                        type: item.type,
                                        ageRating: 'ageRating' in item ? item.ageRating : undefined,
                                        isFavorite: getIsFavorite(item.id, item.type),
                                        onFavoriteToggle: (id)=>handleFavoriteToggle(id, item.type)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 778,
                                        columnNumber: 23
                                    }, this)
                                }, "".concat(item.type, "-").concat(item.id, "-viva"), false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 777,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 764,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(main)/search/page.tsx",
                    lineNumber: 762,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(main)/search/page.tsx",
            lineNumber: 563,
            columnNumber: 7
        }, this);
    };
    const handleChipClick = (chip)=>{
        if (chip !== activeChip) {
            setSearching(true);
            setActiveChip(chip);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col min-h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sticky top-0 z-50 bg-background/95 backdrop-blur-sm shadow-md border-b border-white/5 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 pb-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "icon",
                                    onClick: ()=>router.back(),
                                    className: "shrink-0 rounded-full hover:bg-black/50",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BackIcon, {
                                        className: "h-6 w-6"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(main)/search/page.tsx",
                                        lineNumber: 811,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 810,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative w-full",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/search/page.tsx",
                                            lineNumber: 814,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/search/page.tsx",
                                            lineNumber: 815,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                            type: "search",
                                            placeholder: t('searchPlaceholder'),
                                            className: "ltr:pr-10 rtl:pl-10 h-11 bg-white/5 border-white/10",
                                            value: query,
                                            onChange: (e)=>setQuery(e.target.value)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(main)/search/page.tsx",
                                            lineNumber: 816,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 813,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 809,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(main)/search/page.tsx",
                        lineNumber: 808,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 pt-2 space-y-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 overflow-x-auto pb-1 no-scrollbar",
                            children: loading ? Array.from({
                                length: 4
                            }).map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                    className: "h-7 w-20 rounded-full"
                                }, index, false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 831,
                                    columnNumber: 25
                                }, this)) : chips.map((chip)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    variant: activeChip === chip ? "default" : "secondary",
                                    style: activeChip === chip && chip === youthClassicsChip ? {
                                        background: 'linear-gradient(to right, #6912ff, #12d4ff, #ff1231, #4912ff)',
                                        color: 'white',
                                        border: 'none'
                                    } : {},
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-full whitespace-nowrap h-7 px-3 shrink-0 text-[13px] transition-all font-medium border-transparent", activeChip === chip ? chip === joyt1Chip ? "bg-[#ff4529] text-white hover:bg-[#ff4529]/90" : chip === docStoryChip ? "bg-black text-white hover:bg-black/90" : chip === familyContentChip ? "bg-[linear-gradient(to_right,#0477EE,#D40006,#FF8B00)] text-white hover:opacity-90" : chip === youthClassicsChip ? "" : "bg-[#008cff] text-white hover:bg-[#008cff]/90" : "bg-[#182343] text-white hover:bg-[#25305a]", activeChip === chip && chip === virginsOneChip && "bg-[#e30000] text-white hover:bg-[#e30000]/90", activeChip === chip && chip === t('adultContent') && "bg-gradient-to-r from-[#cf2929] to-[#e80000] text-white"),
                                    onClick: ()=>handleChipClick(chip),
                                    children: chip
                                }, chip, false, {
                                    fileName: "[project]/src/app/(main)/search/page.tsx",
                                    lineNumber: 835,
                                    columnNumber: 25
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(main)/search/page.tsx",
                            lineNumber: 828,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(main)/search/page.tsx",
                        lineNumber: 827,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(main)/search/page.tsx",
                lineNumber: 807,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$advert$2d$banner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/(main)/search/page.tsx",
                lineNumber: 866,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 flex-grow",
                children: renderResults()
            }, void 0, false, {
                fileName: "[project]/src/app/(main)/search/page.tsx",
                lineNumber: 868,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(main)/search/page.tsx",
        lineNumber: 806,
        columnNumber: 5
    }, this);
}
_s(SearchPage, "QlvOhX9S3hQdyPU/oI4CZvNy6HQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$language$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$debounce$2f$dist$2f$index$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebounce"]
    ];
});
_c = SearchPage;
var _c;
__turbopack_context__.k.register(_c, "SearchPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_b193b829._.js.map