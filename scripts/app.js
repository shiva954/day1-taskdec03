
const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email) {
    alert('Please enter your name and email.');
    return;
  }

  console.log('[Form Submission] Name:', name, ', Email:', email, ', Message:', message || '(none)');
  alert('Thanks! Your form was submitted (check console).');

 
  form.reset();
});

const frame = document.getElementById('myFrame');
frame.addEventListener('load', () => {
  console.log('[i-frame Loaded] https://www.10000coders.in/');
});

const audio = document.getElementById('audioPlayer');
audio.addEventListener('play', () => {
 
  const d = audio.duration;
  const dur = isFinite(d) && d > 0 ? Math.round(d) + 's' : 'unknown';
  console.log('[Audio] Played: 10000_coders.mp3 | Duration:', dur);
});

const video = document.getElementById('videoPlayer');
video.addEventListener('play', () => {
  const res = (video.videoHeight && video.videoWidth) ? `${video.videoWidth}x${video.videoHeight}` : 'unknown';
  console.log('[Video] Played: 10000_coders.mp4 | Resolution:', res);
});



console.log('[Layout] 10000 Coders page loaded — responsive grid activated');
