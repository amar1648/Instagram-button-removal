let styleTag = null;
const MOBILE_EXPLORE_CONTAINER_SELECTOR = "div.x78zum5.xdt5ytf.x11lt19s.x1n2onr6.xph46j.x7x3xai.xsybdxg.x194l6zq";
const DESKTOP_EXPLORE_SELECTORS = [
    "a[href='/explore/']",
    "[aria-describedby='_R_srillj5bn6b5ipam_']"
];
const MOBILE_EXPLORE_LOADING_SELECTORS = [
    "main [role='progressbar']",
    "main svg[aria-label='Loading...']",
    "main svg[aria-label='Wird geladen']",
    "main svg[aria-label='Laden']"
];
const MOBILE_EXPLORE_NAV_SELECTORS = [
    "a[href='/explore/']",
    "a[href='/explore']"
];
let latestButtons = {};

function ensureStyleTag() {
    if (styleTag) {
        return styleTag;
    }
    styleTag = document.createElement('style');
    styleTag.id = 'instagram-button-removal-style';
    styleTag.type = 'text/css';

    const container = document.head || document.documentElement || document.body;
    if (container) {
        container.prepend(styleTag);
    } else {
        document.documentElement.appendChild(styleTag);
    }

    return styleTag;
}

ensureStyleTag();

function isMobileInstagramExperience() {
    const hostname = window.location.hostname;
    return hostname === 'm.instagram.com' || window.matchMedia('(max-width: 768px)').matches;
}

function getPageContext() {
    return {
        isMobileInstagramExperience: isMobileInstagramExperience(),
        hostname: window.location.hostname,
        pathname: window.location.pathname
    };
}

function isExploreRoute() {
    return window.location.pathname.startsWith('/explore');
}

function updateElementVisibility(elements, shouldHide) {
    elements.forEach(element => {
        element.style.display = shouldHide ? 'none' : '';
        element.style.visibility = shouldHide ? 'hidden' : '';
    });
}

function updateMobileExploreButtonVisibility(buttonSettings) {
    const shouldHide = Boolean(buttonSettings.explore) && isMobileInstagramExperience() && isExploreRoute();

    updateElementVisibility(document.querySelectorAll(MOBILE_EXPLORE_CONTAINER_SELECTOR), shouldHide);
    MOBILE_EXPLORE_LOADING_SELECTORS.forEach(selector => {
        updateElementVisibility(document.querySelectorAll(selector), shouldHide);
    });
}

function applySettingsWithButtons(buttonSettings) {
    latestButtons = buttonSettings || {};
    updateHideStyles(latestButtons);
    hideInstagramButtons(latestButtons);
}

function scheduleImmediateMobileExploreHide() {
    if (!Boolean(latestButtons.explore) || !isMobileInstagramExperience()) {
        return;
    }

    const run = () => applySettingsWithButtons(latestButtons);
    run();
    requestAnimationFrame(run);
    setTimeout(run, 0);
    setTimeout(run, 60);
}

function setupMobileExploreNavigationHooks() {
    const triggerHide = (event) => {
        const target = event.target instanceof Element ? event.target.closest(MOBILE_EXPLORE_NAV_SELECTORS.join(',')) : null;
        if (!target) {
            return;
        }

        scheduleImmediateMobileExploreHide();
    };

    document.addEventListener('pointerdown', triggerHide, true);
    document.addEventListener('click', triggerHide, true);

    const wrapHistoryMethod = (methodName) => {
        const originalMethod = history[methodName];
        history[methodName] = function(...args) {
            const result = originalMethod.apply(this, args);
            scheduleImmediateMobileExploreHide();
            return result;
        };
    };

    wrapHistoryMethod('pushState');
    wrapHistoryMethod('replaceState');
    window.addEventListener('popstate', scheduleImmediateMobileExploreHide);
}

function updateHideStyles(buttonSettings) {
    ensureStyleTag();

    const buttonsToHide = [
        { settingKey: 'explore', selectors: DESKTOP_EXPLORE_SELECTORS, desktopOnly: true },
        { settingKey: 'reels', selectors: ["a[href='/reels/']", "[aria-describedby='_R_1crillj5bn6b5ipam_']"] },
        { settingKey: 'moreAndThreads', selectors: ["div.xl5mz7h.xhuyl8g"] },
        { settingKey: 'feed', selectors: ["div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xf68679.x5lhr3w.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'suggestedUsers', selectors: ["div.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.xseo6mj.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'termsAndConditions', selectors: ["div.xdj266r.x14z9mp.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x5u0ere.x1n2onr6.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'lastMessages', selectors: ["div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1.x3h4tne.x145d82y.xixxii4"] }
    ];

    const rules = [];
    buttonsToHide.forEach(item => {
        if (item.desktopOnly && isMobileInstagramExperience()) {
            return;
        }

        if (buttonSettings[item.settingKey]) {
            item.selectors.forEach(selector => {
                rules.push(`${selector} { display: none !important; visibility: hidden !important; }`);
            });
        }
    });

    if (buttonSettings.explore && isMobileInstagramExperience() && isExploreRoute()) {
        rules.push(`${MOBILE_EXPLORE_CONTAINER_SELECTOR} { display: none !important; visibility: hidden !important; }`);
        MOBILE_EXPLORE_LOADING_SELECTORS.forEach(selector => {
            rules.push(`${selector} { display: none !important; visibility: hidden !important; }`);
        });
    }

    styleTag.textContent = rules.join('\n');
}

function hideInstagramButtons(buttonSettings) {
    const buttonsToHide = [
        { name: "Entdecken", settingKey: 'explore', 
            selectors: DESKTOP_EXPLORE_SELECTORS,
            desktopOnly: true },
        { name: "Reels", settingKey: 'reels', 
            selectors: [
                "a[href='/reels/']",
                "[aria-describedby='_R_1crillj5bn6b5ipam_']"
            ]},
        { name: "Mehr und Threads", settingKey: 'moreAndThreads', 
            selectors: ["div.xl5mz7h.xhuyl8g"]},
        { name: "Feed", settingKey: 'feed', 
            selectors: [
                "div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xf68679.x5lhr3w.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"
            ]},
        { name: "Vorgeschlagene Benutzer", settingKey: 'suggestedUsers', 
            selectors: [
                "div.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.xseo6mj.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"
            ]},
        { name: "Nutzungsbedingungen", settingKey: 'termsAndConditions', 
            selectors: [
                "div.xdj266r.x14z9mp.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x5u0ere.x1n2onr6.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"
            ]},
        { name: "Letzte Nachrichten", settingKey: 'lastMessages', 
            selectors: [
                "div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1.x3h4tne.x145d82y.xixxii4"
            ]},
    ];

    buttonsToHide.forEach(item => {
        if (item.desktopOnly && isMobileInstagramExperience()) {
            return;
        }

        item.selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                if (buttonSettings[item.settingKey]) {
                    element.style.display = 'none';
                } else {
                    element.style.display = '';
                }
            });
        });
    });

    updateMobileExploreButtonVisibility(buttonSettings);
}

function applySettings() {
    ensureStyleTag();
    chrome.storage.local.get(['buttons'], (result) => {
        applySettingsWithButtons(result.buttons || {});
    });
}


// Debounce für Observer
let debounceTimer = null;
function startObserverWhenReady() {
    if (!document.body) {
        setTimeout(startObserverWhenReady, 100);
        return;
    }
    const observer = new MutationObserver(function() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(applySettings, 100);
    });
    const config = { attributes: true, childList: true, subtree: true };
    observer.observe(document.body, config);
}
startObserverWhenReady();
setupMobileExploreNavigationHooks();

// Intervall ruft für 5 Sekunden alle 300ms applySettings auf (für asynchron geladene Elemente)
let intervalCount = 0;
const maxIntervals = 17; // ca. 5 Sekunden
const intervalId = setInterval(() => {
    applySettings();
    intervalCount++;
    if (intervalCount >= maxIntervals) clearInterval(intervalId);
}, 300);

window.addEventListener('DOMContentLoaded', applySettings);
window.addEventListener('load', applySettings);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'getPageContext') {
        sendResponse(getPageContext());
        return;
    }

    if (message.action === 'updateSettings') {
        updateHideStyles(message.buttons);
        hideInstagramButtons(message.buttons);
    }
});
