let styleTag = null;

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

function updateHideStyles(buttonSettings) {
    ensureStyleTag();

    const buttonsToHide = [
        { settingKey: 'explore', selectors: ["a[href='/explore/']", "[aria-describedby='_R_srillj5bn6b5ipam_']"] },
        { settingKey: 'reels', selectors: ["a[href='/reels/']", "[aria-describedby='_R_1crillj5bn6b5ipam_']"] },
        { settingKey: 'moreAndThreads', selectors: ["div.xl5mz7h.xhuyl8g"] },
        { settingKey: 'feed', selectors: ["div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xf68679.x5lhr3w.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'suggestedUsers', selectors: ["div.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.xseo6mj.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'termsAndConditions', selectors: ["div.xdj266r.x14z9mp.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x5u0ere.x1n2onr6.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"] },
        { settingKey: 'lastMessages', selectors: ["div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1.x3h4tne.x145d82y.xixxii4"] }
    ];

    const rules = [];
    buttonsToHide.forEach(item => {
        if (buttonSettings[item.settingKey]) {
            item.selectors.forEach(selector => {
                rules.push(`${selector} { display: none !important; visibility: hidden !important; }`);
            });
        }
    });

    styleTag.textContent = rules.join('\n');
}

function hideInstagramButtons(buttonSettings) {
    const buttonsToHide = [
        { name: "Entdecken", settingKey: 'explore', 
            selectors: [
                "a[href='/explore/']",
                "[aria-describedby='_R_srillj5bn6b5ipam_']"
            ]},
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
}

function applySettings() {
    ensureStyleTag();
    chrome.storage.local.get(['buttons'], (result) => {
        const buttons = result.buttons || {};
        updateHideStyles(buttons);
        hideInstagramButtons(buttons);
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
    if (message.action === 'updateSettings') {
        updateHideStyles(message.buttons);
        hideInstagramButtons(message.buttons);
    }
});
