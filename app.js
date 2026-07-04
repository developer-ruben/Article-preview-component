const shareBtn = document.getElementById("share-button");
const popupEl = document.getElementById("popup");

shareBtn.addEventListener("click", () => {
  if (!popupEl.classList.contains("popup--active")) {
    popupEl.classList.remove("popup--hidden");
    popupEl.ariaHidden = false;
    shareBtn.classList.add("preview-component__share-button--active");
    shareBtn.ariaExpanded = true;

    setTimeout(() => {
      popupEl.classList.toggle("popup--active");
    }, 100);

    return;
  }

  popupEl.classList.toggle("popup--active");
  shareBtn.classList.remove("preview-component__share-button--active");
  popupEl.ariaHidden = true;
  shareBtn.ariaExpanded = false;

  setTimeout(() => {
    popupEl.classList.toggle("popup--hidden");
  }, 800);
});
