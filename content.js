function hideInstagramButtons(buttonSettings) {
    const buttonsToHide = [
        { name: "Entdecken", settingKey: 'explore', 
            selector:
                "a[href='/explore/'], " +
                "[aria-describedby='_R_srillj5bn6b5ipam_']"},
        { name: "Reels", settingKey: 'reels', 
            selector: 
                "a[href='/reels/'], " +
                "[aria-describedby='_R_1crillj5bn6b5ipam_']"},
        { name: "Erstellen", settingKey: 'create', 
            selector: 
                "[aria-describedby='_R_2crillj5bn6b5ipam_']"},
        { name: "Mehr und Threads", settingKey: 'moreAndThreads', 
            selector: "div.xl5mz7h.xhuyl8g"},
        { name: "Feed", settingKey: 'feed', 
            selector: 
                "div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xf68679.x5lhr3w.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"},
        { name: "Vorgeschlagene Benutzer", settingKey: 'suggestedUsers', 
            selector: 
                "div.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.xseo6mj.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"},
        { name: "Nutzungsbedingungen", settingKey: 'termsAndConditions', 
            selector:
                "div.xdj266r.x14z9mp.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x5u0ere.x1n2onr6.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1"},
        { name: "Letzte Nachrichten", settingKey: 'lastMessages', 
            selector: 
                "div.xdj266r.x14z9mp.xat24cr.x1lziwak.xexx8yu.xyri2b.x18d9i69.x1c1uobl.x9f619.xjbqb8w.x78zum5.x15mokao.x1ga7v0g.x16uus16.xbiv7yw.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1.x3h4tne.x145d82y.xixxii4"},
        ];

    buttonsToHide.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element) {
            if (buttonSettings[item.settingKey]) {
                console.log(`Verstecke: ${item.name}`);
                element.style.display = 'none';
            } else {
                element.style.display = ''; 
            }
        }
    });
}

function applySettings() {
    chrome.storage.sync.get(['buttons'], (result) => {
        const buttons = result.buttons || {};
        hideInstagramButtons(buttons);
    });
}

const observer = new MutationObserver(function(mutations) {
    applySettings();
});

const config = { attributes: true, childList: true, subtree: true };
observer.observe(document.body, config);

window.addEventListener('load', applySettings);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'updateSettings') {
        hideInstagramButtons(message.buttons);
    }
});
