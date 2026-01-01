const card = document.getElementById('card');
const wowSound = document.getElementById('wow');

card.addEventListener('click', () => {
  // Toggle the flipped state
  if(card.style.transform === 'rotateY(180deg)') {
    card.style.transform = 'rotateY(0deg)';
  } else {
    card.style.transform = 'rotateY(180deg)';

    wowSound.currentTime = 0; 
    wowSound.volume = 0.6;
    wowSound.play();
  }
});

const stardew = document.getElementById('bg-music');

document.addEventListener('click', () => {
  stardew.volume = 1;
  stardew.play();
}, { once: true });

const polaroid = document.getElementById('card-back-image2');
const picMusic = document.getElementById('pic-music');

polaroid.addEventListener('click', () => {
  picMusic.volume = 1;
  picMusic.play();
  stardew.pause();
}, { once: true });

