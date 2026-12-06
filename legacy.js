// Old landing-page fragments now live on other pages. Each old id stays on a hidden
// <span data-bookmark="page#id"> inside the link to the new page, so without JavaScript
// the old address still scrolls to that link; with JavaScript it opens the new page.
(() => {
  function followBookmark() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.dataset.bookmark) location.replace(target.dataset.bookmark);
  }

  window.addEventListener("hashchange", followBookmark);
  followBookmark();
})();
