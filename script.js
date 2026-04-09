const floorStack = document.getElementById('floorStack');
const floorTitle = document.getElementById('floorTitle');
const moodLine = document.getElementById('moodLine');
const openSheet = document.getElementById('openSheet');
const bottomSheet = document.getElementById('bottomSheet');
const sheetHandle = document.getElementById('sheetHandle');

const floors = 30;
const moods = [
  'Свет с востока',
  'Тишина выше города',
  'Ритм, который совпадает с вами',
  'Рассвет в панорамных окнах',
  'Город как личный горизонт',
];

let selectedFloor = 12;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function renderFloors() {
  floorStack.innerHTML = '';
  for (let i = floors; i >= 1; i -= 1) {
    const line = document.createElement('button');
    line.type = 'button';
    line.className = 'floor-line';
    line.setAttribute('aria-label', `Этаж ${i}`);
    line.style.animationDelay = `${(i % 5) * 120}ms`;

    if (i === selectedFloor) {
      line.classList.add('active');
    }

    line.addEventListener('click', () => {
      selectedFloor = i;
      updateFloorState();
      line.classList.add('tapped');
      setTimeout(() => line.classList.remove('tapped'), 430);
      if (navigator.vibrate) navigator.vibrate(25);
    });

    floorStack.append(line);
  }
}

function updateFloorState() {
  const lines = floorStack.querySelectorAll('.floor-line');
  const visualIndex = floors - selectedFloor;

  lines.forEach((line, idx) => {
    line.classList.toggle('active', idx === visualIndex);
  });

  floorTitle.textContent = `Этаж ${selectedFloor}`;
  moodLine.textContent = moods[selectedFloor % moods.length];

  const selectedEl = lines[visualIndex];
  if (selectedEl) {
    const offset = selectedEl.offsetTop - floorStack.clientHeight / 2;
    floorStack.scrollTo({ top: offset + selectedEl.clientHeight, behavior: 'smooth' });
  }
}

floorStack.addEventListener(
  'wheel',
  (event) => {
    event.preventDefault();
    selectedFloor = clamp(selectedFloor + Math.sign(event.deltaY) * -1, 1, floors);
    updateFloorState();
  },
  { passive: false },
);

let touchStartY = 0;
floorStack.addEventListener('touchstart', (event) => {
  touchStartY = event.touches[0].clientY;
});

floorStack.addEventListener('touchend', (event) => {
  const delta = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(delta) < 18) return;
  selectedFloor = clamp(selectedFloor + (delta > 0 ? -1 : 1), 1, floors);
  updateFloorState();
});

openSheet.addEventListener('click', () => {
  bottomSheet.classList.add('open');
  bottomSheet.setAttribute('aria-hidden', 'false');
});

sheetHandle.addEventListener('click', () => {
  bottomSheet.classList.remove('open');
  bottomSheet.setAttribute('aria-hidden', 'true');
});

let sheetStartY = 0;
bottomSheet.addEventListener('touchstart', (event) => {
  sheetStartY = event.touches[0].clientY;
});
bottomSheet.addEventListener('touchend', (event) => {
  if (event.changedTouches[0].clientY - sheetStartY > 65) {
    bottomSheet.classList.remove('open');
    bottomSheet.setAttribute('aria-hidden', 'true');
  }
});

const privCard = document.getElementById('privCard');
const privText = document.getElementById('privText');
const closeCard = document.getElementById('closeCard');

document.querySelectorAll('.priv-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    privText.textContent = dot.dataset.message;
    privCard.classList.add('open');
    privCard.setAttribute('aria-hidden', 'false');
    dot.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.35)' },
        { transform: 'scale(1)' },
      ],
      { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  });
});

closeCard.addEventListener('click', () => {
  privCard.classList.remove('open');
  privCard.setAttribute('aria-hidden', 'true');
});

let cardTouchStart = 0;
privCard.addEventListener('touchstart', (event) => {
  cardTouchStart = event.touches[0].clientY;
});
privCard.addEventListener('touchend', (event) => {
  if (event.changedTouches[0].clientY - cardTouchStart > 60) {
    privCard.classList.remove('open');
    privCard.setAttribute('aria-hidden', 'true');
  }
});

renderFloors();
updateFloorState();
