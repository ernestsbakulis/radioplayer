const text1 = document.getElementById('text1');
const text2 = document.getElementById('text2');
let showing = 1;
setInterval(() => {
  if (showing === 1) {
    text1.classList.remove('show');
    text2.classList.add('show');
    showing = 2;
  } else {
    text2.classList.remove('show');
    text1.classList.add('show');
    showing = 1;
  }
}, 6000);

// Rest of audio, volume, and visualizer logic unchanged from previous versions