/* ============================================================
   Event Express – app.js
   Full frontend application logic
   ============================================================ */

'use strict';

// =============================================
// DATA
// =============================================

const eventsData = [
  { id: 'wedding', title: 'Wedding', icon: 'fa-ring', vendorCount: 420,
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
    desc: 'Make your dream wedding a reality with our top-rated vendors' },
  { id: 'birthday', title: 'Birthday Party', icon: 'fa-cake-candles', vendorCount: 380,
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    desc: 'Celebrate in style with creative decorators and expert caterers' },
  { id: 'corporate', title: 'Corporate Event', icon: 'fa-briefcase', vendorCount: 290,
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    desc: 'Professional event planners for conferences, meetings, and launches' },
  { id: 'engagement', title: 'Engagement', icon: 'fa-heart', vendorCount: 210,
    img: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80',
    desc: 'Start your forever with a perfect engagement ceremony' },
  { id: 'babyshower', title: 'Baby Shower', icon: 'fa-baby', vendorCount: 175,
    img: 'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?w=600&q=80',
    desc: 'Celebrate the new arrival with adorable decorations and catering' },
  { id: 'anniversary', title: 'Anniversary', icon: 'fa-champagne-glasses', vendorCount: 198,
    img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80',
    desc: 'Cherish your love story with a beautifully organized celebration' },
];

const vendorsData = [
  { id: 1, name: 'Shree Moments Photography', city: 'Mumbai', category: 'Photographers',
    contact: '+91 98765 11001', budgetMin: 15000, budgetMax: 80000, rating: 4.9, reviews: 312,
    img: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75',
      'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&q=75',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=75',
    ],
    desc: 'Award-winning photography studio specializing in weddings and events. With over 10 years of experience and 3,000+ events covered, we bring your story to life through our lens.' },
  { id: 2, name: 'Royal Decor Studios', city: 'Pune', category: 'Decorators',
    contact: '+91 98765 11002', budgetMin: 20000, budgetMax: 150000, rating: 4.8, reviews: 264,
    img: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=75',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=75',
      'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?w=400&q=75',
    ],
    desc: 'Creative decorator team transforming venues into magical settings. We specialize in floral arrangements, lighting design, and thematic décor for all occasions.' },
  { id: 3, name: 'Spice Garden Catering', city: 'Nagpur', category: 'Caterers',
    contact: '+91 98765 11003', budgetMin: 10000, budgetMax: 200000, rating: 4.7, reviews: 198,
    img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&q=75',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=75',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75',
    ],
    desc: 'Premium catering services with a menu of 500+ items. From intimate gatherings to grand banquets, we serve authentic Indian and international cuisines.' },
  { id: 4, name: 'Beat Drop DJ Services', city: 'Mumbai', category: 'DJ & Music',
    contact: '+91 98765 11004', budgetMin: 8000, budgetMax: 60000, rating: 4.6, reviews: 445,
    img: 'https://images.unsplash.com/photo-1571266028243-d220c6a6558e?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&q=75',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=75',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=75',
    ],
    desc: 'Mumbai's #1 DJ service with high-quality sound systems, LED setups, and a massive music library covering Bollywood, EDM, Classical, and more.' },
  { id: 5, name: 'Glow Glam Makeup', city: 'Nashik', category: 'Makeup Artists',
    contact: '+91 98765 11005', budgetMin: 5000, budgetMax: 35000, rating: 4.9, reviews: 521,
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=75',
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=75',
      'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=400&q=75',
    ],
    desc: 'Expert bridal and party makeup artist with 8+ years of experience. We use only international luxury brands ensuring flawless looks that last all day.' },
  { id: 6, name: 'Dream Events Co.', city: 'Thane', category: 'Wedding Planners',
    contact: '+91 98765 11006', budgetMin: 50000, budgetMax: 500000, rating: 4.8, reviews: 189,
    img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=75',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=75',
    ],
    desc: 'Full-service wedding planning agency managing everything from venue selection to honeymoon packages. Let us make your dream wedding a beautiful reality.' },
  { id: 7, name: 'Flash Capture Studio', city: 'Pune', category: 'Photographers',
    contact: '+91 98765 11007', budgetMin: 12000, budgetMax: 70000, rating: 4.7, reviews: 278,
    img: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=75',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75',
      'https://images.unsplash.com/photo-1468234847176-28606b7f32a2?w=400&q=75',
    ],
    desc: 'Creative photography and videography services for all events. Known for artistic storytelling and cinematic wedding films.' },
  { id: 8, name: 'Nagpur Event Decorators', city: 'Nagpur', category: 'Decorators',
    contact: '+91 98765 11008', budgetMin: 15000, budgetMax: 120000, rating: 4.5, reviews: 142,
    img: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?w=400&q=75',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=75',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=75',
    ],
    desc: 'Affordable yet creative event decorators serving all of Nagpur and surrounding areas. Specializing in weddings, birthdays, and corporate décor.' },
  { id: 9, name: 'Maharaja Caterers', city: 'Aurangabad', category: 'Caterers',
    contact: '+91 98765 11009', budgetMin: 12000, budgetMax: 180000, rating: 4.6, reviews: 167,
    img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=75',
      'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&q=75',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75',
    ],
    desc: 'Traditional and contemporary catering with authentic Marathwada flavors. Serving families across Aurangabad for 25+ years with a trusted reputation.' },
  { id: 10, name: 'Kolhapur DJ & Sound', city: 'Kolhapur', category: 'DJ & Music',
    contact: '+91 98765 11010', budgetMin: 7000, budgetMax: 45000, rating: 4.4, reviews: 235,
    img: 'https://images.unsplash.com/photo-1571266028243-d220c6a6558e?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=75',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=75',
      'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&q=75',
    ],
    desc: 'Professional DJ services with top-quality sound equipment, LED dance floor, and experienced DJs for any occasion in Kolhapur and nearby areas.' },
  { id: 11, name: 'Thane Bridal Studio', city: 'Thane', category: 'Makeup Artists',
    contact: '+91 98765 11011', budgetMin: 6000, budgetMax: 30000, rating: 4.8, reviews: 389,
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=75',
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=75',
      'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=400&q=75',
    ],
    desc: 'Expert bridal makeup and styling with a fully equipped studio in Thane. Packages include trial session, bridal day makeup, and post-event touch-ups.' },
  { id: 12, name: 'Nashik Wedding Planners', city: 'Nashik', category: 'Wedding Planners',
    contact: '+91 98765 11012', budgetMin: 40000, budgetMax: 400000, rating: 4.7, reviews: 134,
    img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=500&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=75',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75',
      'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&q=75',
    ],
    desc: 'End-to-end wedding planning from engagement to reception, covering venues, catering, decoration, and more. Creating unforgettable weddings in Nashik.' },
];

// Demo bookings
let myBookings = [
  { id: 'EVX-001', vendorName: 'Shree Moments Photography', eventType: 'Wedding',
    date: '2025-08-15', time: '10:00', location: 'Taj Mahal Palace, Mumbai',
    status: 'confirmed', amount: 55000, icon: 'fa-camera' },
  { id: 'EVX-002', vendorName: 'Royal Decor Studios', eventType: 'Birthday Party',
    date: '2025-09-20', time: '18:00', location: 'Home, Pune',
    status: 'pending', amount: 35000, icon: 'fa-star' },
  { id: 'EVX-003', vendorName: 'Beat Drop DJ Services', eventType: 'Anniversary',
    date: '2025-07-01', time: '20:00', location: 'Hotel Grand, Mumbai',
    status: 'cancelled', amount: 18000, icon: 'fa-music' },
];

let currentBookingData = {};
let selectedVendorId = null;

// =============================================
// PAGE NAVIGATION
// =============================================

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const links = { home: 0, events: 1, vendors: 2, budget: 3, mybookings: 4, contact: 5 };
  const navLinks = document.querySelectorAll('.nav-link');
  if (links[pageId] !== undefined) {
    navLinks[links[pageId]]?.classList.add('active');
  }
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  // Re-render page-specific content
  if (pageId === 'home') renderHomePage();
  if (pageId === 'events') renderEventsPage();
  if (pageId === 'vendors') renderVendorsPage();
  if (pageId === 'mybookings') renderBookingsPage();
}

// =============================================
// NAV
// =============================================

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// =============================================
// HOME PAGE
// =============================================

function renderHomePage() {
  // Event cards (show 3)
  const grid = document.getElementById('homeEventsGrid');
  if (!grid) return;
  grid.innerHTML = eventsData.slice(0, 3).map(e => renderEventCard(e)).join('');

  // Featured vendors (show 3)
  const vGrid = document.getElementById('featuredVendorsGrid');
  if (vGrid) {
    vGrid.innerHTML = vendorsData.slice(0, 3).map(v => renderVendorCard(v)).join('');
  }
}

function renderEventCard(e) {
  return `
  <div class="event-card" onclick="showPage('events')">
    <div class="event-card-img">
      <img src="${e.img}" alt="${e.title}" loading="lazy">
      <span class="event-card-badge"><i class="fa-solid ${e.icon}"></i></span>
    </div>
    <div class="event-card-body">
      <h3>${e.title}</h3>
      <p>${e.desc}</p>
      <div class="event-card-footer">
        <div class="event-card-meta">
          <span class="event-meta-item"><i class="fa-solid fa-users"></i> ${e.vendorCount}+ Vendors</span>
        </div>
        <button class="btn-secondary" onclick="event.stopPropagation(); showPage('vendors')">Find Vendors</button>
      </div>
    </div>
  </div>`;
}

function handleHeroSearch() {
  const q = document.getElementById('heroSearch').value.trim();
  showPage('vendors');
  showToast('Showing vendors' + (q ? ` for "${q}"` : ''), 'success');
}

// =============================================
// EVENTS PAGE
// =============================================

function renderEventsPage() {
  const grid = document.getElementById('allEventsGrid');
  if (!grid) return;
  grid.innerHTML = eventsData.map(e => `
  <div class="event-card">
    <div class="event-card-img">
      <img src="${e.img}" alt="${e.title}" loading="lazy">
      <span class="event-card-badge"><i class="fa-solid ${e.icon}"></i></span>
    </div>
    <div class="event-card-body">
      <h3>${e.title}</h3>
      <p>${e.desc}</p>
      <div class="event-card-footer">
        <span class="event-meta-item"><i class="fa-solid fa-users"></i> ${e.vendorCount}+ Vendors</span>
        <button class="btn-secondary" onclick="showPage('vendors')">Find Vendors <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>
  </div>`).join('');
}

// =============================================
// VENDORS PAGE
// =============================================

function renderVendorsPage(filtered) {
  const data = filtered || vendorsData;
  const grid = document.getElementById('allVendorsGrid');
  const countEl = document.getElementById('vendorsCount');
  if (!grid) return;
  countEl.innerHTML = `Showing <strong>${data.length}</strong> vendors`;
  grid.innerHTML = data.map(v => renderVendorCard(v)).join('');
}

function renderVendorCard(v) {
  return `
  <div class="vendor-card">
    <div class="vendor-card-img">
      <img src="${v.img}" alt="${v.name}" loading="lazy">
      <span class="vendor-category-tag">${v.category}</span>
      <span class="vendor-rating-tag"><i class="fa-solid fa-star"></i> ${v.rating}</span>
    </div>
    <div class="vendor-card-body">
      <div class="vendor-name">${v.name}</div>
      <div class="vendor-city"><i class="fa-solid fa-location-dot" style="color:var(--primary)"></i>${v.city}, Maharashtra</div>
      <div class="vendor-budget"><i class="fa-solid fa-indian-rupee-sign"></i> ₹${fmt(v.budgetMin)} – ₹${fmt(v.budgetMax)}</div>
      <div class="vendor-contact"><i class="fa-solid fa-phone"></i>${v.contact}</div>
      <div class="vendor-card-actions">
        <button class="btn-primary" onclick="bookVendor(${v.id})"><i class="fa-solid fa-calendar-check"></i> Book</button>
        <button class="btn-outline" onclick="viewVendor(${v.id})"><i class="fa-solid fa-eye"></i> Details</button>
      </div>
    </div>
  </div>`;
}

function filterVendors() {
  const city = document.getElementById('filterCity').value;
  const cat = document.getElementById('filterCategory').value;
  const budget = parseInt(document.getElementById('filterBudget').value) || Infinity;
  const filtered = vendorsData.filter(v =>
    (!city || v.city === city) &&
    (!cat || v.category === cat) &&
    (v.budgetMin <= budget)
  );
  renderVendorsPage(filtered);
}

// =============================================
// VENDOR DETAIL PAGE
// =============================================

function viewVendor(id) {
  const v = vendorsData.find(x => x.id === id);
  if (!v) return;
  selectedVendorId = id;
  const el = document.getElementById('vendorDetailContent');
  el.innerHTML = `
  <div class="vendor-detail-layout">
    <div class="vendor-detail-main">
      <div class="vendor-detail-header">
        <div class="vendor-detail-top">
          <div class="vendor-detail-avatar"><i class="fa-solid fa-store"></i></div>
          <div class="vendor-detail-info">
            <h1>${v.name}</h1>
            <div class="vendor-detail-meta">
              <span class="vendor-meta-pill"><i class="fa-solid fa-location-dot"></i>${v.city}, Maharashtra</span>
              <span class="vendor-meta-pill primary"><i class="fa-solid fa-tag"></i>${v.category}</span>
              <span class="vendor-meta-pill"><i class="fa-solid fa-star" style="color:#FFD700"></i>${v.rating} (${v.reviews} reviews)</span>
              <span class="vendor-meta-pill"><i class="fa-solid fa-phone"></i>${v.contact}</span>
            </div>
          </div>
        </div>
        <div class="vendor-gallery">
          ${v.gallery.map(g => `<img src="${g}" alt="Work sample" loading="lazy" onclick="openImg('${g}')">`).join('')}
        </div>
      </div>
      <div class="vendor-detail-desc">
        <h3>About This Vendor</h3>
        <p>${v.desc}</p>
      </div>
    </div>
    <div>
      <div class="vendor-book-card">
        <h3>Book This Vendor</h3>
        <div class="vendor-book-price">₹${fmt(v.budgetMin)} <span>onwards</span></div>
        <p style="color:var(--text-muted);font-size:.85rem;margin-bottom:16px">Up to ₹${fmt(v.budgetMax)} for premium packages</p>
        <div class="vendor-book-features">
          <div class="vendor-book-feature"><i class="fa-solid fa-check"></i> Verified & trusted vendor</div>
          <div class="vendor-book-feature"><i class="fa-solid fa-check"></i> Instant booking confirmation</div>
          <div class="vendor-book-feature"><i class="fa-solid fa-check"></i> Free cancellation (72hr notice)</div>
          <div class="vendor-book-feature"><i class="fa-solid fa-check"></i> Secure online payment</div>
        </div>
        <button class="btn-primary btn-full btn-large" onclick="bookVendor(${v.id})"><i class="fa-solid fa-calendar-check"></i> Book Now</button>
        <button class="btn-outline btn-full" style="margin-top:12px" onclick="callVendor('${v.contact}')"><i class="fa-solid fa-phone"></i> Call Vendor</button>
      </div>
    </div>
  </div>`;
  showPage('vendor-detail');
}

function callVendor(phone) {
  showToast('Calling ' + phone + '...', 'success');
}

function openImg(src) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;';
  overlay.innerHTML = `<img src="${src}" style="max-width:90vw;max-height:90vh;border-radius:12px;object-fit:contain;">`;
  overlay.onclick = () => document.body.removeChild(overlay);
  document.body.appendChild(overlay);
}

// =============================================
// BUDGET CALCULATOR
// =============================================

function calculateBudget() {
  const eventType = document.getElementById('budgetEventType').value;
  const city = document.getElementById('budgetCity').value;
  const budget = parseInt(document.getElementById('budgetAmount').value);
  const category = document.getElementById('budgetCategory').value;

  if (!budget || budget < 1000) {
    showToast('Please enter a valid budget amount', 'error'); return;
  }

  let filtered = vendorsData.filter(v =>
    (!city || v.city === city) &&
    (!category || v.category === category) &&
    v.budgetMin <= budget
  );

  const resultsEl = document.getElementById('budgetResults');

  if (filtered.length === 0) {
    resultsEl.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <i class="fa-solid fa-search" style="font-size:3rem;color:var(--text-muted);margin-bottom:16px;display:block;"></i>
        <h3>No vendors found for this budget</h3>
        <p style="color:var(--text-light);margin-top:8px">Try increasing your budget or changing the city/category.</p>
      </div>`;
    return;
  }

  resultsEl.innerHTML = `
    <div class="budget-results-header">
      <h3>Matching Vendors ${eventType ? 'for ' + eventType : ''}</h3>
      <span class="results-count">${filtered.length} vendors found</span>
    </div>
    <div class="vendors-grid">${filtered.map(v => renderVendorCard(v)).join('')}</div>`;

  resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`Found ${filtered.length} vendors within ₹${fmt(budget)}!`, 'success');
}

// =============================================
// BOOKING
// =============================================

function bookVendor(id) {
  const v = vendorsData.find(x => x.id === id);
  if (!v) return;
  selectedVendorId = id;
  currentBookingData.vendor = v;
  // Pre-fill vendor name
  document.getElementById('bookVendorName').value = v.name;
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bookDate').min = today;
  showPage('booking');
  updatePaymentSummary();
}

function confirmBooking() {
  const eventType = document.getElementById('bookEventType').value;
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const location = document.getElementById('bookLocation').value;
  const requirements = document.getElementById('bookRequirements').value;

  if (!date || !time || !location) {
    showToast('Please fill in all required fields', 'error'); return;
  }

  const v = currentBookingData.vendor;
  const amount = v ? v.budgetMin : 25000;

  currentBookingData = { ...currentBookingData, eventType, date, time, location, requirements, amount };

  // Update booking summary sidebar
  document.getElementById('bookingSummaryContent').innerHTML = `
    <div class="summary-item"><span class="summary-label">Vendor</span><span class="summary-value">${v?.name || 'N/A'}</span></div>
    <div class="summary-item"><span class="summary-label">Event Type</span><span class="summary-value">${eventType}</span></div>
    <div class="summary-item"><span class="summary-label">Date</span><span class="summary-value">${formatDate(date)}</span></div>
    <div class="summary-item"><span class="summary-label">Time</span><span class="summary-value">${formatTime(time)}</span></div>
    <div class="summary-item"><span class="summary-label">Location</span><span class="summary-value">${location}</span></div>
    <div class="summary-total"><span>Estimated Amount</span><span>₹${fmt(amount)}</span></div>
    <button class="btn-primary btn-full" style="margin-top:16px" onclick="showPage('payment'); updatePaymentSummary()"><i class="fa-solid fa-arrow-right"></i> Proceed to Payment</button>`;

  document.getElementById('bookingSummary').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =============================================
// PAYMENT
// =============================================

function updatePaymentSummary() {
  const v = currentBookingData.vendor;
  const amount = v ? v.budgetMin : 25000;
  const tax = Math.round(amount * 0.18);
  const total = amount + tax;
  currentBookingData.total = total;

  document.getElementById('paymentSummaryContent').innerHTML = `
    <div class="summary-item"><span class="summary-label">Vendor</span><span class="summary-value">${v?.name || 'N/A'}</span></div>
    <div class="summary-item"><span class="summary-label">Event Type</span><span class="summary-value">${currentBookingData.eventType || 'N/A'}</span></div>
    <div class="summary-item"><span class="summary-label">Date</span><span class="summary-value">${currentBookingData.date ? formatDate(currentBookingData.date) : 'N/A'}</span></div>
    <hr style="border:none;border-top:1px solid var(--border);margin:12px 0">
    <div class="summary-item"><span class="summary-label">Base Amount</span><span class="summary-value">₹${fmt(amount)}</span></div>
    <div class="summary-item"><span class="summary-label">GST (18%)</span><span class="summary-value">₹${fmt(tax)}</span></div>
    <div class="summary-total"><span>Total Payable</span><span>₹${fmt(total)}</span></div>
    <div style="margin-top:16px;padding:12px;background:rgba(76,175,80,.08);border-radius:10px;font-size:.82rem;color:#2e7d32;display:flex;gap:8px;align-items:center;">
      <i class="fa-solid fa-shield-halved"></i> Your payment is secured by SSL encryption
    </div>`;
}

function selectPayment(el, type) {
  document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('cardForm').classList.add('hidden');
  document.getElementById('upiForm').classList.add('hidden');
  document.getElementById('netbankingForm').classList.add('hidden');
  document.getElementById(type === 'card' ? 'cardForm' : type === 'upi' ? 'upiForm' : 'netbankingForm').classList.remove('hidden');
}

function processPayment() {
  showToast('Processing payment...', '');
  setTimeout(() => {
    // Generate booking ID
    const bookingId = 'EVX-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    const v = currentBookingData.vendor;
    const newBooking = {
      id: bookingId,
      vendorName: v?.name || 'Unknown Vendor',
      eventType: currentBookingData.eventType || 'Event',
      date: currentBookingData.date,
      time: currentBookingData.time,
      location: currentBookingData.location,
      status: 'confirmed',
      amount: currentBookingData.total || 25000,
      icon: 'fa-calendar-check'
    };
    myBookings.unshift(newBooking);
    currentBookingData.bookingId = bookingId;
    showConfirmationPage(newBooking);
  }, 1800);
}

// =============================================
// CONFIRMATION
// =============================================

function showConfirmationPage(booking) {
  document.getElementById('confirmationDetails').innerHTML = `
    <div class="confirmation-detail-item"><span>Booking ID</span><strong>${booking.id}</strong></div>
    <div class="confirmation-detail-item"><span>Vendor</span><strong>${booking.vendorName}</strong></div>
    <div class="confirmation-detail-item"><span>Event Type</span><strong>${booking.eventType}</strong></div>
    <div class="confirmation-detail-item"><span>Date & Time</span><strong>${formatDate(booking.date)} at ${formatTime(booking.time)}</strong></div>
    <div class="confirmation-detail-item"><span>Venue</span><strong>${booking.location}</strong></div>
    <div class="confirmation-detail-item"><span>Amount Paid</span><strong style="color:var(--primary)">₹${fmt(booking.amount)}</strong></div>
    <div class="confirmation-detail-item"><span>Status</span><strong style="color:#2e7d32">✓ Confirmed</strong></div>`;
  showPage('confirmation');
  showToast('🎉 Booking confirmed! Check your email for details.', 'success');
}

// =============================================
// MY BOOKINGS
// =============================================

function renderBookingsPage(filter = 'all') {
  const list = document.getElementById('bookingsList');
  if (!list) return;
  const data = filter === 'all' ? myBookings : myBookings.filter(b => b.status === filter);

  if (data.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:60px 20px;background:var(--white);border-radius:var(--radius);">
      <i class="fa-solid fa-calendar-xmark" style="font-size:3rem;color:var(--text-muted);margin-bottom:16px;display:block;"></i>
      <h3>No bookings found</h3>
      <p style="color:var(--text-light);margin-top:8px">Browse vendors and make your first booking!</p>
      <button class="btn-primary" style="margin-top:20px" onclick="showPage('vendors')">Find Vendors</button>
    </div>`;
    return;
  }

  list.innerHTML = data.map(b => `
  <div class="booking-item" id="booking-item-${b.id}">
    <div class="booking-item-icon"><i class="fa-solid ${b.icon}"></i></div>
    <div class="booking-item-info">
      <h4>${b.vendorName}</h4>
      <p>${b.eventType}</p>
    </div>
    <div class="booking-item-meta">
      <span><i class="fa-regular fa-calendar"></i> ${b.date ? formatDate(b.date) : 'N/A'}</span>
      <span><i class="fa-regular fa-clock"></i> ${b.time ? formatTime(b.time) : 'N/A'}</span>
      ${b.location ? `<span><i class="fa-solid fa-location-dot"></i> ${b.location.substring(0,30)}...</span>` : ''}
    </div>
    <span class="booking-status status-${b.status}">${capitalize(b.status)}</span>
    <div style="font-weight:700;color:var(--primary)">₹${fmt(b.amount)}</div>
    <div class="booking-item-actions">
      <button class="btn-sm btn-sm-outline" onclick="viewBookingDetail('${b.id}')">Details</button>
      ${b.status !== 'cancelled' ? `<button class="btn-sm btn-sm-danger" onclick="cancelBooking('${b.id}')">Cancel</button>` : ''}
    </div>
  </div>`).join('');
}

function filterBookings(filter, el) {
  document.querySelectorAll('.booking-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderBookingsPage(filter);
}

function cancelBooking(id) {
  if (!confirm('Are you sure you want to cancel this booking?')) return;
  const b = myBookings.find(x => x.id === id);
  if (b) { b.status = 'cancelled'; renderBookingsPage(); showToast('Booking cancelled successfully', 'success'); }
}

function viewBookingDetail(id) {
  const b = myBookings.find(x => x.id === id);
  if (!b) return;
  alert(`Booking Details:\n\nID: ${b.id}\nVendor: ${b.vendorName}\nEvent: ${b.eventType}\nDate: ${b.date}\nStatus: ${b.status}\nAmount: ₹${fmt(b.amount)}`);
}

// =============================================
// AUTH
// =============================================

function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) => t.classList.toggle('active', i === (tab === 'login' ? 0 : 1)));
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', tab !== 'signup');
}

function handleLogin() {
  showToast('Welcome back! Logging you in...', 'success');
  setTimeout(() => showPage('home'), 1200);
}

function handleSignup() {
  showToast('Account created successfully! 🎉', 'success');
  setTimeout(() => showPage('home'), 1200);
}

function togglePass(id) {
  const el = document.getElementById(id);
  el.type = el.type === 'password' ? 'text' : 'password';
}

// =============================================
// CONTACT
// =============================================

function submitContact() {
  showToast('Message sent successfully! We\'ll reply within 24 hours.', 'success');
}

// =============================================
// UTILITIES
// =============================================

function fmt(n) {
  return new Intl.NumberFormat('en-IN').format(n);
}

function formatDate(d) {
  if (!d) return 'N/A';
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatTime(t) {
  if (!t) return 'N/A';
  const [h, m] = t.split(':');
  const hh = parseInt(h);
  return `${hh > 12 ? hh - 12 : hh || 12}:${m} ${hh >= 12 ? 'PM' : 'AM'}`;
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  renderHomePage();
  renderEventsPage();
  renderVendorsPage();
  renderBookingsPage();
  showPage('home');
});
