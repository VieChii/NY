const stage = document.getElementById('stage');

// Restart the animation from the beginning
function play() {
  stage.classList.remove('go');
  void stage.offsetWidth;
  stage.classList.add('go');
}

// Tap or click anywhere to replay
stage.addEventListener('click', play);

// Replay once the font has loaded
if (document.fonts) {
  document.fonts
    .load('700 40px Oswald')
    .then(play, () => {});
}

const openButton = document.querySelector('.open');

openButton.addEventListener('click', (event) => {
  event.stopPropagation();
  window.location.href = 'open.html';
});