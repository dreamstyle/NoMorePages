document.addEventListener('DOMContentLoaded', () => {
  chrome.runtime.sendMessage({ action: 'merge_pages' });
});
