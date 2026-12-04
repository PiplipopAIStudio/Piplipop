const gamesMenu = document.querySelector('.games-menu');
const gamesSummary = gamesMenu.querySelector('summary');

gamesMenu.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') {
    gamesMenu.open = true;
  }
});

gamesMenu.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && !gamesMenu.contains(document.activeElement)) {
    gamesMenu.open = false;
  }
});

gamesMenu.addEventListener('focusout', (event) => {
  if (!gamesMenu.contains(event.relatedTarget) && !gamesMenu.matches(':hover')) {
    gamesMenu.open = false;
  }
});

document.addEventListener('click', (event) => {
  if (!gamesMenu.contains(event.target)) {
    gamesMenu.open = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && gamesMenu.open) {
    if (gamesMenu.contains(document.activeElement)) {
      gamesSummary.focus();
    }
    gamesMenu.open = false;
  }
});
