// Dynamic Year in Copyrights section.
const currentYear = new Date().getFullYear();
document.getElementById('year').textContent = currentYear;

// EasyBoards "View project" popup.
const ebPopup = document.getElementById('eb-popup');
document.getElementById('eb-view-project').addEventListener('click', (e) => {
  e.preventDefault();
  ebPopup.hidden = false;
});
document.getElementById('eb-popup-close').addEventListener('click', () => { ebPopup.hidden = true; });
ebPopup.addEventListener('click', (e) => { if (e.target === ebPopup) ebPopup.hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ebPopup.hidden = true; });

// Image lightbox: click a project/certificate image to expand it.
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.querySelectorAll('.card-project img, img.certificate').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', () => { lightbox.hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.hidden = true; });
