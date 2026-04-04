// Listener for messages from Popup or Content-Script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateInstagramButtons') {
      // Save the settings in local storage for Firefox compatibility
      chrome.storage.local.set({
          instagramButtons: {
              hideExplore: message.hideExplore,
              hideReels: message.hideReels,
              hideMessages: message.hideMessages
          }
      }, () => {
          if (chrome.runtime.lastError) {
              console.error("Error saving settings:", chrome.runtime.lastError);
              sendResponse({ status: 'error', message: chrome.runtime.lastError.message });
          } else {
              // Successfully saved the settings
              sendResponse({ status: 'success' });
          }
      });
      return true;
  }
});
