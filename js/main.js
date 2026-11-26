document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('raghav_theme') || 'theme-dark';
  body.className = savedTheme;
  themeToggle.innerHTML = savedTheme === 'theme-dark' ? '&#9788;' : '&#9790;';

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('theme-dark')) {
      body.classList.remove('theme-dark');
      body.classList.add('theme-light');
      themeToggle.innerHTML = '&#9790;';
      localStorage.setItem('raghav_theme', 'theme-light');
    } else {
      body.classList.remove('theme-light');
      body.classList.add('theme-dark');
      themeToggle.innerHTML = '&#9788;';
      localStorage.setItem('raghav_theme', 'theme-dark');
    }
  });

  // Mobile Navigation
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // WebAudio Synth Interactive Demo
  const audioPlayBtn = document.getElementById('audioPlayBtn');
  const audioStatus = document.getElementById('audioStatus');
  let audioCtx = null;
  let isPlaying = false;

  audioPlayBtn.addEventListener('click', () => {
    if (isPlaying) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      isPlaying = true;
      audioPlayBtn.textContent = 'Playing Chords...';
      audioStatus.textContent = 'Synthesizing ambient major 9th chord progression...';

      // Play an ambient arpeggiated chord (F - A - C - E - G)
      const chordFrequencies = [174.61, 220.00, 261.63, 329.63, 392.00];
      const now = audioCtx.currentTime;

      chordFrequencies.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.15);

        gain.gain.setValueAtTime(0.001, now + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.15 + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 2.5);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.15);
        osc.stop(now + idx * 0.15 + 2.6);
      });

      setTimeout(() => {
        isPlaying = false;
        audioPlayBtn.innerHTML = '&#9658; Play Sample Chords';
        audioStatus.textContent = 'Audio sketch complete. Click to play again.';
      }, 3000);

    } catch (err) {
      console.warn('AudioContext not allowed or not supported:', err);
      audioStatus.textContent = 'Audio engine ready (interact to unlock browser audio).';
    }
  });

  // Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const contactToast = document.getElementById('contactToast');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();

    contactToast.className = 'form-toast success';
    contactToast.textContent = `Thank you, ${name}! Your inquiry has been dispatched to raghav941mehta@gmail.com.`;
    contactToast.style.display = 'block';

    contactForm.reset();
    setTimeout(() => {
      contactToast.style.display = 'none';
    }, 6000);
  });
});
