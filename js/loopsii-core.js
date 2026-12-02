import gsap from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm';

// ==========================================
// 1. HONEST PRELOADER COUNTER (Screenshot 12 Logic)
// ==========================================
function initPreloader() {
  const loader = document.getElementById('loader');
  const counterEl = document.getElementById('loader-counter');
  if (!loader || !counterEl) return;

  const progress = { value: 0 };
  const work = { value: 0 };

  const tl = gsap.timeline({
    onComplete: () => {
      loader.classList.add('is-loaded');
    }
  });

  tl.to(progress, {
    value: 100,
    duration: 1.4,
    ease: 'power2.out',
    onUpdate: () => {
      updateCount(progress, work, counterEl);
    }
  });

  gsap.to(work, {
    value: 100,
    duration: 1.8,
    ease: 'power1.inOut',
    onUpdate: () => {
      updateCount(progress, work, counterEl);
    }
  });
}

function updateCount(progress, work, el) {
  const val = Math.min(Math.round(progress.value), Math.round(work.value));
  el.textContent = String(val).padStart(3, '0');
}

// ==========================================
// 2. STICKY NOTE / PRICING COUNTER (Screenshot 9 Logic)
// ==========================================
function initPricingCounter() {
  const btn = document.getElementById('btn-trigger-counter');
  const digitsEl = document.getElementById('price-digits');
  if (!btn || !digitsEl) return;

  const counter = { value: 8900 };

  btn.addEventListener('click', () => {
    gsap.to(counter, {
      value: 3450,
      duration: 1.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        digitsEl.textContent = Math.round(counter.value).toLocaleString('en-US');
      }
    });
  });
}

// ==========================================
// 3. SLIDING TILE GRID INTERACTION (Screenshot 1 Logic)
// ==========================================
function initSlidingTiles() {
  const cells = document.querySelectorAll('.hero-el_cell');
  if (!cells.length) return;

  cells.forEach((cell, index) => {
    cell.addEventListener('mouseenter', () => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      
      cells.forEach((otherCell, otherIdx) => {
        const oCol = otherIdx % 3;
        const oRow = Math.floor(otherIdx / 3);
        
        const dx = (oCol - col) * 0.12;
        const dy = (oRow - row) * 0.12;
        
        otherCell.style.setProperty('--col', oCol + dx);
        otherCell.style.setProperty('--row', oRow + dy);
      });
    });

    cell.addEventListener('mouseleave', () => {
      cells.forEach((otherCell, otherIdx) => {
        const oCol = otherIdx % 3;
        const oRow = Math.floor(otherIdx / 3);
        otherCell.style.setProperty('--col', oCol);
        otherCell.style.setProperty('--row', oRow);
      });
    });
  });
}

initPreloader();
initPricingCounter();
initSlidingTiles();
