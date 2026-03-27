const eyesBtn = document.getElementById('eyes-btn');
const eyesImg = document.getElementById('eyes-img');

// Preload and configure eye sound
const trapSound = new Audio('./Beat/beats1_1.wav');
trapSound.loop = true;
let isTrapSoundPlaying = false;

eyesBtn.addEventListener('click', () => {
  const currentSrc = eyesImg.getAttribute('src');
  if (currentSrc === './img/eyes.png') {
    eyesImg.setAttribute('src', './img/eyesReal.png');
  } else {
    eyesImg.setAttribute('src', './img/eyes.png');
  }

  // Toggle sound
  if (isTrapSoundPlaying) {
    trapSound.pause();
    trapSound.currentTime = 0;
  } else {
    trapSound.play();
  }
  isTrapSoundPlaying = !isTrapSoundPlaying;
});

const tongueBtn = document.getElementById('tongue-btn');
const tongueImg = document.getElementById('tongue-img');

// Preload and configure tongue sound
const tongueSound = new Audio('./Beat/beats1_3.wav');
tongueSound.loop = true;
let isTongueSoundPlaying = false;

tongueBtn.addEventListener('click', () => {
  const currentSrc = tongueImg.getAttribute('src');
  if (currentSrc === './img/tongue.png') {
    tongueImg.setAttribute('src', './img/tongueReal.png');
  } else {
    tongueImg.setAttribute('src', './img/tongue.png');
  }

  // Toggle sound
  if (isTongueSoundPlaying) {
    tongueSound.pause();
    tongueSound.currentTime = 0;
  } else {
    tongueSound.play();
  }
  isTongueSoundPlaying = !isTongueSoundPlaying;
});

const earsBtn = document.getElementById('ears-btn');
const leftearImg = document.getElementById('leftear-img');
const rightearImg = document.getElementById('rightear-img');

// Preload and configure ear sound
const earSound = new Audio('./Beat/beats1_2.wav');
earSound.loop = true;
let isEarSoundPlaying = false;

earsBtn.addEventListener('click', () => {
  const currentLeftSrc = leftearImg.getAttribute('src');
  if (currentLeftSrc === './img/leftear.png') {
    leftearImg.setAttribute('src', './img/LearReal.png');
    rightearImg.setAttribute('src', './img/RearReal.png');
  } else {
    leftearImg.setAttribute('src', './img/leftear.png');
    rightearImg.setAttribute('src', './img/rightear.png');
  }

  // Toggle sound
  if (isEarSoundPlaying) {
    earSound.pause();
    earSound.currentTime = 0;
  } else {
    earSound.play();
  }
  isEarSoundPlaying = !isEarSoundPlaying;
});
