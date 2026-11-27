/**
 * Nissi Kids Play School & Day Care - Interactive Animations & Experience Script
 * Features:
 * 1. Natural Multi-Pose Dora Runner inside Explore Activities (Left-to-Right & Right-to-Left)
 * 2. Realistic Physics Pendulum Swing in Hero Section with Interactive Boost
 * 3. Campus Tour Booking Modal & Form Handling
 * 4. Sticky Navigation & Scroll Spy
 */

// ==========================================================================
// 1. Naturally Moving Dora Character (Explore Activities Section)
// Cycles between real cartoon stills (sprint, leap, stand) as she runs left & right
// ==========================================================================
const doraTrack = document.getElementById('doraTrackGround');
const doraChar = document.getElementById('doraChar');
const frameSprint = document.getElementById('frameSprint');
const frameLeap = document.getElementById('frameLeap');
const frameStand = document.getElementById('frameStand');

let doraNaturalState = {
  x: 20,
  direction: 1, // 1: moving right, -1: moving left
  speed: 1.5,   // pixels per animation frame
  isPausing: false,
  stepTimer: 0,
  currentPose: 0, // 0: sprint, 1: leap
  lastFrameTime: 0
};

function initNaturalDora() {
  if (!doraTrack || !doraChar) return;

  doraChar.classList.add('facing-right', 'running-bob');
  showPose(0); // start with sprint pose

  requestAnimationFrame(loopNaturalDora);
}

function showPose(poseIndex) {
  if (!frameSprint || !frameLeap || !frameStand) return;

  frameSprint.classList.remove('active');
  frameLeap.classList.remove('active');
  frameStand.classList.remove('active');

  if (poseIndex === 0) {
    frameSprint.classList.add('active');
  } else if (poseIndex === 1) {
    frameLeap.classList.add('active');
  } else if (poseIndex === 2) {
    frameStand.classList.add('active');
  }
}

function loopNaturalDora(timestamp) {
  if (!doraTrack || !doraChar) return;

  const trackWidth = doraTrack.clientWidth;
  const charWidth = window.innerWidth <= 768 ? 95 : 125;
  const maxX = Math.max(80, trackWidth - charWidth - 10);
  const minX = 10;

  if (!doraNaturalState.isPausing) {
    // Advance position
    doraNaturalState.x += doraNaturalState.speed * doraNaturalState.direction;

    // Cycle between running stride (pose 0) and leaping step (pose 1) every 200ms
    if (!doraNaturalState.lastFrameTime) doraNaturalState.lastFrameTime = timestamp;
    if (timestamp - doraNaturalState.lastFrameTime > 200) {
      doraNaturalState.currentPose = (doraNaturalState.currentPose === 0) ? 1 : 0;
      showPose(doraNaturalState.currentPose);
      doraNaturalState.lastFrameTime = timestamp;
    }

    // Check boundaries: right edge
    if (doraNaturalState.direction === 1 && doraNaturalState.x >= maxX) {
      doraNaturalState.x = maxX;
      doraNaturalState.isPausing = true;
      doraChar.classList.remove('running-bob');
      showPose(2); // show standing pose while pausing

      setTimeout(() => {
        // Turn around to face left
        doraNaturalState.direction = -1;
        doraChar.classList.remove('facing-right');
        doraChar.classList.add('facing-left', 'running-bob');
        doraNaturalState.isPausing = false;
        doraNaturalState.lastFrameTime = performance.now();
        showPose(0);
      }, 700);
    }
    // Check boundaries: left edge
    else if (doraNaturalState.direction === -1 && doraNaturalState.x <= minX) {
      doraNaturalState.x = minX;
      doraNaturalState.isPausing = true;
      doraChar.classList.remove('running-bob');
      showPose(2); // show standing pose while pausing

      setTimeout(() => {
        // Turn around to face right
        doraNaturalState.direction = 1;
        doraChar.classList.remove('facing-left');
        doraChar.classList.add('facing-right', 'running-bob');
        doraNaturalState.isPausing = false;
        doraNaturalState.lastFrameTime = performance.now();
        showPose(0);
      }, 700);
    }

    doraChar.style.left = `${doraNaturalState.x}px`;
  }

  requestAnimationFrame(loopNaturalDora);
}

// ==========================================================================
// 2. Realistic Pendulum Swing Animation with Interactive Boost (Hero Section)
// ==========================================================================
const swingAssembly = document.getElementById('swingAssembly');
const swingSpeech = document.getElementById('swingSpeech');
let swingBoostTimer = null;

function boostSwing() {
  if (!swingAssembly) return;

  // Add turbo swing animation
  swingAssembly.classList.add('turbo-swing');

  // Update speech bubble
  if (swingSpeech) {
    swingSpeech.querySelector('span').textContent = 'WHEEEEE! Higher! 🚀🎈';
    swingSpeech.style.transform = 'scale(1.15)';
  }

  // Confetti burst from swing
  if (typeof confetti === 'function') {
    const rect = swingAssembly.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 35,
      spread: 70,
      origin: { x: originX, y: originY },
      colors: ['#FDE047', '#34D399', '#60A5FA', '#FF5E3A']
    });
  }

  // Reset back to calm natural swing after 4.5 seconds
  if (swingBoostTimer) clearTimeout(swingBoostTimer);
  swingBoostTimer = setTimeout(() => {
    swingAssembly.classList.remove('turbo-swing');
    if (swingSpeech) {
      swingSpeech.querySelector('span').textContent = 'Wheeeee! Joyful Play! 🎈';
      swingSpeech.style.transform = '';
    }
  }, 4500);
}

// Add click listener on the swing assembly itself
if (swingAssembly) {
  swingAssembly.addEventListener('click', boostSwing);
}

// Interactive Parallax mouse-tracking on the hero scene
const swingScene = document.getElementById('swingScene');
if (swingScene) {
  swingScene.addEventListener('mousemove', (e) => {
    const rect = swingScene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    // Subtle 3D tilt of the background scene
    swingScene.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  swingScene.addEventListener('mouseleave', () => {
    swingScene.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
  });
}

// ==========================================================================
// 3. Sticky Navigation & Scroll Spy
// ==========================================================================
const navbar = document.getElementById('navbar');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll spy active links
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120;
    const sectionId = current.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

function toggleMobileMenu() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.toggle('open');
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// ==========================================================================
// 4. Modal & Form Submission Handlers
// ==========================================================================
const tourModal = document.getElementById('tourModal');
const modalProgramSelect = document.getElementById('modalProgram');
const successToast = document.getElementById('successToast');
const toastMessage = document.getElementById('toastMessage');

function openTourModal(programName = '') {
  if (!tourModal) return;
  if (programName && modalProgramSelect) {
    modalProgramSelect.value = programName;
  }
  tourModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeTourModal(event) {
  if (event && event.target !== tourModal && !event.target.classList.contains('modal-close-btn')) {
    return;
  }
  if (!tourModal) return;
  tourModal.classList.remove('active');
  document.body.style.overflow = '';
}

function showToast(title, subtitle) {
  if (!successToast) return;
  const strong = successToast.querySelector('strong');
  if (strong) strong.textContent = title;
  if (toastMessage) toastMessage.textContent = subtitle;

  successToast.classList.add('active');

  // Trigger celebration confetti
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 75,
      spread: 90,
      origin: { y: 0.85 }
    });
  }

  setTimeout(() => {
    successToast.classList.remove('active');
  }, 4500);
}

// On-page Tour Booking Form
function handleTourSubmit(event) {
  event.preventDefault();
  const parentName = document.getElementById('parentName').value;
  const tourDate = document.getElementById('tourDate').value;

  showToast(
    `Tour Scheduled for ${parentName}! 🎈`,
    `We have reserved your guided visit on ${tourDate || 'your preferred date'}. Our team will call you shortly.`
  );

  event.target.reset();
}

// Modal Form
function handleModalSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('modalParentName').value;
  closeTourModal();

  showToast(
    `Free Demo Pass Reserved for ${name}! 🎉`,
    `Welcome to the Nissi Kids family! We have sent the confirmation & van route map to your mobile.`
  );

  event.target.reset();
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const tourDateInput = document.getElementById('tourDate');
  if (tourDateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    const minDate = today.toISOString().split('T')[0];
    tourDateInput.setAttribute('min', minDate);
    tourDateInput.value = minDate;
  }

  // Initialize naturally moving Dora character
  initNaturalDora();
});
