const musicContainer = document.getElementById('music-container');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const cover = document.getElementById('cover');

const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

// new elements
const volumeSlider = document.getElementById('volume');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');

// Song titles
const songs = ['ukulele', 'summer', 'hey'];
let songIndex = 0;

// flags for shuffle & repeat
let isShuffle = false;
let isRepeat = false;

// Load song details
function loadSong(song) {
  title.innerText = song;
  audio.src = `music/${song}.mp3`;
  cover.src = `images/${song}.jpg`;
}
loadSong(songs[songIndex]);

// Play song
function playSong() {
  musicContainer.classList.add('play');
  playBtn.querySelector('i.fas').classList.remove('fa-play');
  playBtn.querySelector('i.fas').classList.add('fa-pause');
  audio.play();
}

// Pause song
function pauseSong() {
  musicContainer.classList.remove('play');
  playBtn.querySelector('i.fas').classList.add('fa-play');
  playBtn.querySelector('i.fas').classList.remove('fa-pause');
  audio.pause();
}

// Previous song
function prevSong() {
  songIndex--;
  if (songIndex < 0) songIndex = songs.length - 1;
  loadSong(songs[songIndex]);
  playSong();
}

// Next song
function nextSong() {
  // if shuffle active, pick random index
  if (isShuffle) {
    songIndex = Math.floor(Math.random() * songs.length);
  } else {
    songIndex++;
    if (songIndex > songs.length - 1) songIndex = 0;
  }
  loadSong(songs[songIndex]);
  playSong();
}

// Update progress bar & time display
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Update time display
  let currMinutes = Math.floor(currentTime / 60);
  let currSeconds = Math.floor(currentTime % 60);
  if (currSeconds < 10) currSeconds = `0${currSeconds}`;
  currentTimeEl.textContent = `${currMinutes}:${currSeconds}`;

  let durMinutes = Math.floor(duration / 60);
  let durSeconds = Math.floor(duration % 60);
  if (durSeconds < 10) durSeconds = `0${durSeconds}`;
  if (duration) durationEl.textContent = `${durMinutes}:${durSeconds}`;
}

// Set progress bar
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Volume control
volumeSlider.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

// Toggle Shuffle
shuffleBtn.addEventListener('click', () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
});

// Toggle Repeat
repeatBtn.addEventListener('click', () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle('active', isRepeat);
});

// Event listeners
playBtn.addEventListener('click', () => {
  const isPlaying = musicContainer.classList.contains('play');
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
progressContainer.addEventListener('click', setProgress);

// When song ends
audio.addEventListener('ended', () => {
  if (isRepeat) {
    playSong(); // replay same song
  } else {
    nextSong();
  }
});
