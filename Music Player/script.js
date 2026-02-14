const songs = ["song1.mp3", "song2.mp3"];
let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");

function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  index = (index + 1) % songs.length;
  audio.src = songs[index];
  title.textContent = "Song " + (index + 1);
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  audio.src = songs[index];
  title.textContent = "Song " + (index + 1);
  audio.play();
}
