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

    checkboxes.explore.addEventListener('change', updateSettings);
    checkboxes.reels.addEventListener('change', updateSettings);
    // checkboxes.create.addEventListener('change', updateSettings);
    checkboxes.moreAndThreads.addEventListener('change', updateSettings);
    checkboxes.feed.addEventListener('change', updateSettings);
    checkboxes.suggestedUsers.addEventListener('change', updateSettings);
    checkboxes.termsAndConditions.addEventListener('change', updateSettings);
    checkboxes.lastMessages.addEventListener('change', updateSettings);
});
