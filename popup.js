const languages = {
    en: {
        title: "Hide Buttons",
        explore: "Explore",
        reels: "Reels",
        create: "Create",
        more: "More and Threads",
        feed: "Feed",
        suggestedUsers: "Suggested Users",
        termsAndConditions: "Terms and Conditions",
        lastMessages: "Last Messages",
        language: "Language"
    },
    de: {
        title: "Buttons verstecken",
        explore: "Entdecken",
        reels: "Reels",
        create: "Erstellen",
        more: "Mehr und Threads",
        feed: "Feed",
        suggestedUsers: "Vorgeschlagene Benutzer",
        termsAndConditions: "Nutzungsbedingungen",
        lastMessages: "Letzte Nachrichten",
        language: "Sprache"
    }
};

function setLanguage(lang) {
    const texts = languages[lang];
    document.getElementById('title').textContent = texts.title;
    document.getElementById('explore-label').textContent = texts.explore;
    document.getElementById('reels-label').textContent = texts.reels;
    // document.getElementById('create-label').textContent = texts.create;
    document.getElementById('more-label').textContent = texts.more;
    document.getElementById('feed-label').textContent = texts.feed;
    document.getElementById('suggested-users-label').textContent = texts.suggestedUsers;
    document.getElementById('termsAndConditions-label').textContent = texts.termsAndConditions;
    document.getElementById('lastMessages-label').textContent = texts.lastMessages;
    document.querySelector('label[for="language-select"]').textContent = texts.language + ':';
}

function updatePopupLayout(isMobile) {
    document.querySelectorAll('.desktop-only-option').forEach((element) => {
        element.style.display = isMobile ? 'none' : '';
    });
}

function detectMobileContext(callback) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const activeTab = tabs && tabs[0];
        if (!activeTab || activeTab.id == null) {
            callback(false);
            return;
        }

        chrome.tabs.sendMessage(activeTab.id, { action: 'getPageContext' }, (response) => {
            if (chrome.runtime.lastError || !response) {
                callback(false);
                return;
            }

            callback(response.isMobileInstagramExperience === true);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = {
        explore: document.getElementById('explore'),
        reels: document.getElementById('reels'),
        // create: document.getElementById('create'),
        moreAndThreads: document.getElementById('more'),
        feed: document.getElementById('feed'),
        suggestedUsers: document.getElementById('suggested-users'),
        termsAndConditions: document.getElementById('termsAndConditions'),
        lastMessages: document.getElementById('lastMessages')
    };

    const languageSelect = document.getElementById('language-select');
    updatePopupLayout(false);
    detectMobileContext(updatePopupLayout);

    // Load the saved language and set the dropdown
    chrome.storage.local.get(['language'], (result) => {
        const lang = result.language || 'en';
        languageSelect.value = lang;
        setLanguage(lang);
    });

    // Load the saved settings and set the checkboxes
    chrome.storage.local.get(['buttons'], (result) => {
        const buttons = result.buttons || {};
        checkboxes.explore.checked = buttons.explore === true;
        checkboxes.reels.checked = buttons.reels === true;
        // checkboxes.create.checked = buttons.create === true;
        checkboxes.feed.checked = buttons.feed === true;
        checkboxes.suggestedUsers.checked = buttons.suggestedUsers === true;
        checkboxes.moreAndThreads.checked = buttons.moreAndThreads === true;
        checkboxes.termsAndConditions.checked = buttons.termsAndConditions === true;
        checkboxes.lastMessages.checked = buttons.lastMessages === true;
    });

    function updateSettings() {
        const buttons = {
            explore: checkboxes.explore.checked,
            reels: checkboxes.reels.checked,
            // create: checkboxes.create.checked,
            feed: checkboxes.feed.checked,
            suggestedUsers: checkboxes.suggestedUsers.checked,
            moreAndThreads: checkboxes.moreAndThreads.checked,
            termsAndConditions: checkboxes.termsAndConditions.checked,
            lastMessages: checkboxes.lastMessages.checked
        };

        // Save the settings in local storage for Firefox compatibility
        chrome.storage.local.set({ buttons }, () => {
            if (chrome.runtime.lastError) {
                console.error('Storage save failed:', chrome.runtime.lastError.message);
                return;
            }
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs && tabs[0] && tabs[0].id != null) {
                    chrome.tabs.sendMessage(tabs[0].id, { action: 'updateSettings', buttons });
                }
            });
        });
    }

    languageSelect.addEventListener('change', () => {
        const selectedLang = languageSelect.value;
        chrome.storage.local.set({ language: selectedLang }, () => {
            setLanguage(selectedLang);
        });
    });

    checkboxes.explore.addEventListener('change', updateSettings);
    checkboxes.reels.addEventListener('change', updateSettings);
    // checkboxes.create.addEventListener('change', updateSettings);
    checkboxes.moreAndThreads.addEventListener('change', updateSettings);
    checkboxes.feed.addEventListener('change', updateSettings);
    checkboxes.suggestedUsers.addEventListener('change', updateSettings);
    checkboxes.termsAndConditions.addEventListener('change', updateSettings);
    checkboxes.lastMessages.addEventListener('change', updateSettings);
});
