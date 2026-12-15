const galleryLinks = document.querySelectorAll("[data-gallery]");

if (galleryLinks.length && typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-labelledby", "lightbox-caption");

  const closeButton = document.createElement("button");
  closeButton.className = "dialog-close";
  closeButton.type = "button";
  closeButton.textContent = "Close";

  const picture = document.createElement("img");
  const caption = document.createElement("p");
  caption.id = "lightbox-caption";
  caption.className = "dialog-caption";

  dialog.append(closeButton, picture, caption);
  document.body.append(dialog);

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  for (const link of galleryLinks) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const thumbnail = link.querySelector("img");
      picture.src = link.href;
      picture.alt = thumbnail.alt;
      caption.textContent = link.closest("figure").querySelector("figcaption").textContent;
      dialog.showModal();
    });
  }
}
