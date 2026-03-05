chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'merge_pages') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ['no_more_pages.js']
        });
      }
    });
  }
});
