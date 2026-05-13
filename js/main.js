// Mobile menu
function initNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
      }
    });
  }
  // Active link
  const links = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Animated counter
function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start).toLocaleString('en-IN') + (el.dataset.suffix || '');
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = '1';
        animateCounter(entry.target, parseInt(entry.target.dataset.count), 1800);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// FAQ accordion
function initFaq() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// Gallery filter
function initGalleryFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      items.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Rooms filter
function initRoomsFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.room-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.type;
      cards.forEach(card => {
        if (type === 'all' || card.dataset.type === type) {
          card.parentElement.style.display = '';
        } else {
          card.parentElement.style.display = 'none';
        }
      });
    });
  });
}

// Booking form
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  const today = new Date().toISOString().split('T')[0];
  const checkIn = document.getElementById('checkIn');
  const checkOut = document.getElementById('checkOut');
  if (checkIn) checkIn.min = today;
  if (checkIn && checkOut) {
    checkIn.addEventListener('change', () => {
      const next = new Date(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = next.toISOString().split('T')[0];
      if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = '';
      updatePricing();
    });
    checkOut.addEventListener('change', updatePricing);
  }
  function updatePricing() {
    const roomId = form.dataset.room;
    const prices = { 'deluxe': 1800, 'family': 3500, 'ac-premium': 2500, 'budget': 1200, 'luxury-suite': 6000, 'couple': 2200 };
    const price = prices[roomId] || 2000;
    const ciVal = checkIn ? checkIn.value : '';
    const coVal = checkOut ? checkOut.value : '';
    if (ciVal && coVal) {
      const nights = Math.max(1, Math.ceil((new Date(coVal) - new Date(ciVal)) / 86400000));
      const el = document.getElementById('totalPrice');
      if (el) el.textContent = '₹' + (nights * price).toLocaleString('en-IN');
      const nightEl = document.getElementById('nightCount');
      if (nightEl) nightEl.textContent = nights;
    }
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ref = 'RSL' + Math.random().toString(36).substring(2, 8).toUpperCase();
    document.getElementById('bookingForm').style.display = 'none';
    const successEl = document.getElementById('bookingSuccess');
    if (successEl) {
      successEl.style.display = 'block';
      const refEl = document.getElementById('bookingRef');
      if (refEl) refEl.textContent = ref;
    }
  });
}

// Contact/enquiry form
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const alert = document.getElementById('enquiryAlert');
    if (alert) {
      alert.style.display = 'block';
      alert.className = 'alert alert-success';
      alert.textContent = 'Thank you! Your enquiry has been submitted. Our team will contact you within 2 hours.';
    }
    form.reset();
    setTimeout(() => { if (alert) alert.style.display = 'none'; }, 6000);
  });
}

// Scroll fade
function initScrollFade() {
  const els = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
  const style = document.createElement('style');
  style.textContent = '.fade-in{opacity:0;transform:translateY(24px);transition:opacity 0.6s ease,transform 0.6s ease}.fade-in.visible{opacity:1;transform:none}';
  document.head.appendChild(style);
}

// Check availability widget (home hero)
function initAvailability() {
  const btn = document.getElementById('checkAvailBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const ci = document.getElementById('heroCheckIn')?.value;
    const co = document.getElementById('heroCheckOut')?.value;
    const guests = document.getElementById('heroGuests')?.value;
    if (!ci || !co) { alert('Please select check-in and check-out dates.'); return; }
    window.location.href = `booking.html?checkIn=${ci}&checkOut=${co}&guests=${guests || 1}`;
  });
}

// Prefill booking from URL params
function initBookingPrefill() {
  const params = new URLSearchParams(window.location.search);
  const ci = params.get('checkIn');
  const co = params.get('checkOut');
  const room = params.get('room');
  const guests = params.get('guests');
  if (ci) { const el = document.getElementById('checkIn'); if (el) el.value = ci; }
  if (co) { const el = document.getElementById('checkOut'); if (el) el.value = co; }
  if (guests) { const el = document.getElementById('guests'); if (el) el.value = guests; }
  if (room) {
    const sel = document.getElementById('roomSelect');
    if (sel) sel.value = room;
    updateRoomInfo(room);
  }
}

function updateRoomInfo(type) {
  const rooms = {
    'deluxe': { name: 'Deluxe Room', price: 1800, img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=300&q=80' },
    'family': { name: 'Family Room', price: 3500, img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&q=80' },
    'ac-premium': { name: 'AC Premium Room', price: 2500, img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&q=80' },
    'budget': { name: 'Budget Room', price: 1200, img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=300&q=80' },
    'luxury-suite': { name: 'Luxury Suite', price: 6000, img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=300&q=80' },
    'couple': { name: 'Couple Room', price: 2200, img: 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=300&q=80' }
  };
  const r = rooms[type];
  if (!r) return;
  const nameEl = document.getElementById('summaryRoomName');
  const priceEl = document.getElementById('summaryRoomPrice');
  const imgEl = document.getElementById('summaryRoomImg');
  if (nameEl) nameEl.textContent = r.name;
  if (priceEl) priceEl.textContent = '₹' + r.price.toLocaleString('en-IN') + '/night';
  if (imgEl) imgEl.src = r.img;
  const form = document.getElementById('bookingForm');
  if (form) form.dataset.room = type;
}

// init all
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCounters();
  initFaq();
  initGalleryFilter();
  initRoomsFilter();
  initBookingForm();
  initEnquiryForm();
  initScrollFade();
  initAvailability();
  initBookingPrefill();
  const roomSel = document.getElementById('roomSelect');
  if (roomSel) {
    roomSel.addEventListener('change', () => updateRoomInfo(roomSel.value));
    if (roomSel.value) updateRoomInfo(roomSel.value);
  }
});
