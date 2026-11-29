(() => {
  const phone = document.querySelector(".phone");
  if (!phone) return;

  const topBar = phone.querySelector(":scope > .fixed-top, :scope > .calendar-top");
  const bottomBar = phone.querySelector(":scope > .fixed-bottom, :scope > .calendar-footer");
  const independentScroller = phone.querySelector(":scope > .closet-scroll");
  const navButtons = phone.querySelectorAll(".bottom-nav [data-tab]");
  const isHomePage = /\/(?:index\.html)?$/.test(window.location.pathname);

  if (!isHomePage) {
    const pages = {
      首页: "./index.html",
      日历: "./calendar.html",
      衣橱: "./closet.html",
      我的: "./me.html",
    };
    navButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const page = pages[button.dataset.tab];
        if (page) window.location.href = page;
      });
    });
  }

  const pin = (element) => {
    if (!element) return;
    element.style.position = "absolute";
    element.style.left = "0";
    element.style.right = "auto";
    element.style.transform = "none";
    element.style.width = "100%";
  };

  pin(topBar);
  pin(bottomBar);
  if (independentScroller) {
    if (topBar) topBar.style.top = "0";
    if (bottomBar) {
      bottomBar.style.top = "auto";
      bottomBar.style.bottom = "0";
    }
    return;
  }

  const update = () => {
    const scrollTop = phone.scrollTop;
    if (topBar) topBar.style.top = `${scrollTop}px`;
    if (bottomBar) {
      bottomBar.style.top = `${scrollTop + phone.clientHeight - bottomBar.offsetHeight}px`;
    }
  };

  phone.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  if ("ResizeObserver" in window) new ResizeObserver(update).observe(phone);
  requestAnimationFrame(update);
})();
