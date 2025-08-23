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
    chrome.storage.sync.get(['buttons'], (result) => {
        const buttons = result.buttons || {};
        checkboxes.explore.checked = buttons.explore !== false;
        checkboxes.reels.checked = buttons.reels !== false;
        // checkboxes.create.checked = buttons.create !== false;
        checkboxes.feed.checked = buttons.feed !== false;
        checkboxes.suggestedUsers.checked = buttons.suggestedUsers !== false;
        checkboxes.moreAndThreads.checked = buttons.moreAndThreads !== false;
        checkboxes.termsAndConditions.checked = buttons.termsAndConditions !== false;
        checkboxes.lastMessages.checked = buttons.lastMessages !== false;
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

        // Save the settings in Chrome Storage
        chrome.storage.sync.set({ buttons }, () => {
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'updateSettings', buttons });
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
