// Funktion zum Ausblenden der Buttons basierend auf den Einstellungen
function hideInstagramButtons(buttonSettings) {
    const buttonsToHide = [
        { selector: "a[href='/explore/']", name: "Entdecken", settingKey: 'explore' },
        { selector: "a[href='/reels/']", name: "Reels", settingKey: 'reels' },
        { selector: "div.x9f619.xjbqb8w.x78zum5.x168nmei.x13lgxp2.x5pf9jr.xo71vjh.x1uhb9sk.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x6s0dn4.x1oa3qoh.x1nhvcw1", name: "Feed", settingKey: 'feed' },
        { selector: "div.x1dr59a3.x13vifvy.x3hkoc4.x6bx242", name: "Vorgeschlagene Benutzer", settingKey: 'suggestedUsers' },
        { selector: "div.x9f619.xjbqb8w.x78zum5.x168nmei.x13lgxp2.x5pf9jr.xo71vjh.x5u0ere.x1n2onr6.x1plvlek.xryxfnj.x1c4vz4f.x2lah0s.xdt5ytf.xqjyukv.x1qjc9v5.x1oa3qoh.x1nhvcw1", name: "Nutzungsbedingungen", settingKey: 'termsAndConditions' },
        { selector: "div.xl5mz7h.xhuyl8g", name: "Mehr und Threads", settingKey: 'moreAndThreads' }
    ];

    buttonsToHide.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element) {
            if (buttonSettings[item.settingKey]) {
                console.log(`Verstecke: ${item.name}`);
                element.style.display = 'none';
            } else {
                element.style.display = ''; // Zeige das Element, falls die Einstellung "false" ist
            }
        }
    });
}

// Funktion zum Abrufen und Anwenden der gespeicherten Einstellungen
function applySettings() {
    chrome.storage.sync.get(['buttons'], (result) => {
        const buttons = result.buttons || {};
        hideInstagramButtons(buttons);
    });
}

// Starte den Observer auf dem gesamten Dokument, um dynamische Änderungen zu überwachen
const observer = new MutationObserver(function(mutations) {
    applySettings();
});

const config = { attributes: true, childList: true, subtree: true };
observer.observe(document.body, config);

// Führe die Funktion einmal bei Seitenaufruf aus
window.addEventListener('load', applySettings);

// Diese Funktion wird aufgerufen, wenn vom Popup eine Nachricht empfangen wird
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'updateSettings') {
        hideInstagramButtons(message.buttons);
    }
});
