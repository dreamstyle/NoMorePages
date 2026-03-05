/**
 ** === Code Principle ===
 ** 1. Make it works.
 ** 2. Make it amazing.
 ** 3. Make it perfect.
 **
 **/

(function () {
  const suspiciousList = document.querySelectorAll('ul li a');
  let target = null;

  const pagination = {
    list: [],
    exist: false,

    search() {
      for (const link of suspiciousList) {
        if (link.textContent.trim() === '2') {
          target = link.closest('ul');
          pagination.exist = true;
          break;
        }
      }
    },

    save() {
      const links = target.querySelectorAll('li a');
      for (const link of links) {
        const href = link.getAttribute('href');
        if (!href) continue;
        const qIndex = href.indexOf('?');
        if (qIndex === -1) continue;
        const query = href.slice(qIndex);
        const fullPath = location.protocol + '//' + location.hostname + location.pathname + query;
        pagination.list.push(fullPath);
      }
      console.log('pagination.list:', pagination.list);
    }
  };

  pagination.search();
  if (pagination.exist) {
    pagination.save();
  }
})();
