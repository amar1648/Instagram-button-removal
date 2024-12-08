// Listener für Nachrichten vom Popup oder Content-Skript
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateInstagramButtons') {
      // Speichere die Einstellungen in Chrome Storage
      chrome.storage.sync.set({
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
              // Erfolgreiches Speichern der Einstellungen
              sendResponse({ status: 'success' });
          }
      });
      // Muss `true` zurückgeben, wenn sendResponse asynchron aufgerufen wird
      return true;
  }
});
