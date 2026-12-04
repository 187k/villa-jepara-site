/* =========================================================
   Villa Mororejo — language switching, UI, booking form
   ========================================================= */

// Where the form is sent. send.php forwards it to Telegram and/or email (see config.php).
const FORM_ENDPOINT = 'send.php';

const I18N = {
  en: {
    'meta.title': 'Villa Mororejo — Beachfront Villa in Jepara, Indonesia',
    'nav.about': 'The Villa', 'nav.gallery': 'Gallery', 'nav.amenities': 'Amenities',
    'nav.location': 'Location', 'nav.book': 'Book a stay',

    'hero.eyebrow': 'Mororejo · Jepara · Central Java',
    'hero.title': 'Your quiet home<br>on the Java Sea',
    'hero.text': 'A private beachfront villa where mornings start with the sound of waves and evenings end with golden sunsets.',
    'hero.cta': 'Check availability', 'hero.more': 'Discover the villa',

    'about.eyebrow': 'The Villa',
    'about.title': 'Barefoot luxury, steps from the sand',
    'about.p1': 'Set right on the shoreline of Mororejo, our villa is a calm retreat away from the crowds. Open living spaces, natural materials and warm Javanese teak craftsmanship — Jepara is famous for it — create a space that feels both modern and rooted in place.',
    'about.p2': 'Spend your days swimming, reading in the shade, or exploring the coast. In the evening, gather on the terrace as the sun sinks into the sea.',
    'facts.bedrooms': 'Bedrooms', 'facts.guests': 'Guests', 'facts.bathrooms': 'Bathrooms', 'facts.beach': 'To the beach',

    'gallery.eyebrow': 'Gallery', 'gallery.title': 'A glimpse of coastal life',

    'amen.eyebrow': 'Amenities', 'amen.title': 'Everything for an easy stay',
    'amen.pool': 'Private pool', 'amen.pool.d': 'Overlooking the sea',
    'amen.beach': 'Beach access', 'amen.beach.d': 'Straight from the garden',
    'amen.wifi': 'Fast Wi-Fi', 'amen.wifi.d': 'Work remotely with a view',
    'amen.ac': 'Air conditioning', 'amen.ac.d': 'In every bedroom',
    'amen.kitchen': 'Full kitchen', 'amen.kitchen.d': 'Cook with local seafood',
    'amen.parking': 'Free parking', 'amen.parking.d': 'Secure, on-site',
    'amen.service': 'Daily housekeeping', 'amen.service.d': 'Friendly local staff',
    'amen.terrace': 'Sunset terrace', 'amen.terrace.d': 'With outdoor dining',

    'loc.eyebrow': 'Location',
    'loc.title': 'Mororejo, on the north coast of Java',
    'loc.p': "Mororejo is a peaceful coastal village in Jepara regency, Central Java — known for its calm beaches, fishing boats and world-famous woodcarving. It's the perfect base to slow down, and the gateway to the Karimunjawa islands.",
    'loc.n1': 'Jepara town &amp; woodcarving workshops',
    'loc.n2': 'Ferry port to Karimunjawa islands',
    'loc.n3': 'Local seafood warungs &amp; fish market',
    'loc.n4': 'Semarang airport (SRG) by car',

    'book.eyebrow': 'Book a stay', 'book.title': 'Plan your escape',
    'book.p': "Send us your dates and we'll get back to you within a few hours with availability and the best rate.",
    'book.perk1': 'Best price when booking direct', 'book.perk2': 'No booking fees', 'book.perk3': 'Airport transfer on request',

    'form.name': 'Full name', 'form.email': 'Email', 'form.phone': 'Phone / WhatsApp',
    'form.checkin': 'Check-in', 'form.checkout': 'Check-out', 'form.guests': 'Guests',
    'form.message': 'Message (optional)', 'form.message.ph': 'Special requests, arrival time, questions…',
    'form.submit': 'Send request', 'form.sending': 'Sending…',
    'form.ok': "Thank you! We've received your request and will reply shortly.",
    'form.err.required': 'Please fill in all required fields.',
    'form.err.email': 'Please enter a valid email address.',
    'form.err.dates': 'Check-out must be after check-in.',
    'form.err.send': 'Something went wrong. Please try again or contact us on WhatsApp.',

    'footer.made': 'Made with care on the Java coast',
  },

  id: {
    'meta.title': 'Villa Mororejo — Villa Tepi Pantai di Jepara, Indonesia',
    'nav.about': 'Villa', 'nav.gallery': 'Galeri', 'nav.amenities': 'Fasilitas',
    'nav.location': 'Lokasi', 'nav.book': 'Pesan sekarang',

    'hero.eyebrow': 'Mororejo · Jepara · Jawa Tengah',
    'hero.title': 'Rumah tenang Anda<br>di tepi Laut Jawa',
    'hero.text': 'Villa pribadi di tepi pantai — pagi dimulai dengan suara ombak, malam ditutup dengan matahari terbenam keemasan.',
    'hero.cta': 'Cek ketersediaan', 'hero.more': 'Jelajahi villa',

    'about.eyebrow': 'Villa',
    'about.title': 'Kemewahan santai, selangkah dari pasir',
    'about.p1': 'Terletak tepat di garis pantai Mororejo, villa kami adalah tempat peristirahatan yang tenang, jauh dari keramaian. Ruang terbuka, material alami, dan sentuhan kayu jati khas Jepara menciptakan suasana yang modern sekaligus menyatu dengan alam sekitar.',
    'about.p2': 'Habiskan hari dengan berenang, membaca di bawah teduhnya pepohonan, atau menjelajahi pesisir. Di sore hari, berkumpullah di teras sambil menikmati matahari terbenam di laut.',
    'facts.bedrooms': 'Kamar tidur', 'facts.guests': 'Tamu', 'facts.bathrooms': 'Kamar mandi', 'facts.beach': 'Ke pantai',

    'gallery.eyebrow': 'Galeri', 'gallery.title': 'Sekilas kehidupan pesisir',

    'amen.eyebrow': 'Fasilitas', 'amen.title': 'Semua untuk menginap dengan nyaman',
    'amen.pool': 'Kolam renang pribadi', 'amen.pool.d': 'Dengan pemandangan laut',
    'amen.beach': 'Akses pantai', 'amen.beach.d': 'Langsung dari taman',
    'amen.wifi': 'Wi-Fi cepat', 'amen.wifi.d': 'Bekerja dengan pemandangan',
    'amen.ac': 'AC', 'amen.ac.d': 'Di setiap kamar tidur',
    'amen.kitchen': 'Dapur lengkap', 'amen.kitchen.d': 'Masak hasil laut segar',
    'amen.parking': 'Parkir gratis', 'amen.parking.d': 'Aman, di lokasi',
    'amen.service': 'Housekeeping harian', 'amen.service.d': 'Staf lokal yang ramah',
    'amen.terrace': 'Teras sunset', 'amen.terrace.d': 'Dengan area makan outdoor',

    'loc.eyebrow': 'Lokasi',
    'loc.title': 'Mororejo, di pesisir utara Jawa',
    'loc.p': 'Mororejo adalah desa pesisir yang tenang di Kabupaten Jepara, Jawa Tengah — terkenal dengan pantainya yang damai, perahu nelayan, dan seni ukir kayu kelas dunia. Tempat sempurna untuk bersantai, sekaligus pintu gerbang ke Kepulauan Karimunjawa.',
    'loc.n1': 'Kota Jepara &amp; sentra ukir kayu',
    'loc.n2': 'Pelabuhan kapal ke Karimunjawa',
    'loc.n3': 'Warung seafood &amp; pasar ikan lokal',
    'loc.n4': 'Bandara Semarang (SRG) dengan mobil',

    'book.eyebrow': 'Pesan sekarang', 'book.title': 'Rencanakan liburan Anda',
    'book.p': 'Kirimkan tanggal menginap Anda dan kami akan membalas dalam beberapa jam dengan info ketersediaan dan harga terbaik.',
    'book.perk1': 'Harga terbaik untuk pemesanan langsung', 'book.perk2': 'Tanpa biaya pemesanan', 'book.perk3': 'Antar-jemput bandara (atas permintaan)',

    'form.name': 'Nama lengkap', 'form.email': 'Email', 'form.phone': 'Telepon / WhatsApp',
    'form.checkin': 'Check-in', 'form.checkout': 'Check-out', 'form.guests': 'Tamu',
    'form.message': 'Pesan (opsional)', 'form.message.ph': 'Permintaan khusus, jam kedatangan, pertanyaan…',
    'form.submit': 'Kirim permintaan', 'form.sending': 'Mengirim…',
    'form.ok': 'Terima kasih! Permintaan Anda sudah kami terima dan akan segera kami balas.',
    'form.err.required': 'Mohon isi semua kolom yang wajib.',
    'form.err.email': 'Mohon masukkan alamat email yang valid.',
    'form.err.dates': 'Tanggal check-out harus setelah check-in.',
    'form.err.send': 'Terjadi kesalahan. Silakan coba lagi atau hubungi kami via WhatsApp.',

    'footer.made': 'Dibuat dengan sepenuh hati di pesisir Jawa',
  },
};

/* ---------- Language ---------- */
let currentLang = 'en';
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;

function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl && I18N[fromUrl]) return fromUrl;
  const saved = safeGet('lang');
  if (saved && I18N[saved]) return saved;
  return (navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en';
}

function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = t('meta.title');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('.lang__btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
    b.setAttribute('aria-pressed', b.dataset.lang === lang);
  });

  const langField = document.querySelector('#bookingForm [name="lang"]');
  if (langField) langField.value = lang;

  // re-translate an existing status message
  const status = document.getElementById('formStatus');
  if (status && status.dataset.key) status.textContent = t(status.dataset.key);

  safeSet('lang', lang);
}

document.querySelectorAll('.lang__btn').forEach((b) =>
  b.addEventListener('click', () => setLang(b.dataset.lang))
);

/* ---------- Header & mobile menu ---------- */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
function toggleMenu(open) {
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

/* ---------- Reveal on scroll ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Booking form ---------- */
const form = document.getElementById('bookingForm');
const statusEl = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
const checkin = form.elements.checkin;
const checkout = form.elements.checkout;

// dates: no past dates, check-out ≥ check-in + 1
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = new Date();
checkin.min = iso(today);
checkout.min = iso(new Date(today.getTime() + 86400000));
checkin.addEventListener('change', () => {
  if (!checkin.value) return;
  const next = new Date(checkin.value);
  next.setDate(next.getDate() + 1);
  checkout.min = next.toISOString().slice(0, 10);
  if (checkout.value && checkout.value <= checkin.value) checkout.value = checkout.min;
});

function showStatus(key, type) {
  statusEl.dataset.key = key;
  statusEl.textContent = t(key);
  statusEl.className = 'form__status' + (type ? ' is-' + type : '');
}

function validate() {
  let firstError = null;
  form.querySelectorAll('.field').forEach((f) => f.classList.remove('is-invalid'));

  form.querySelectorAll('[required]').forEach((input) => {
    if (!input.value.trim()) {
      input.closest('.field').classList.add('is-invalid');
      firstError = firstError || 'form.err.required';
    }
  });
  const email = form.elements.email;
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.closest('.field').classList.add('is-invalid');
    firstError = firstError || 'form.err.email';
  }
  if (checkin.value && checkout.value && checkout.value <= checkin.value) {
    checkout.closest('.field').classList.add('is-invalid');
    firstError = firstError || 'form.err.dates';
  }
  return firstError;
}

form.addEventListener('input', (e) => {
  const f = e.target.closest('.field');
  if (f) f.classList.remove('is-invalid');
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const error = validate();
  if (error) { showStatus(error, 'error'); return; }

  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = t('form.sending');
  showStatus('', '');
  statusEl.textContent = '';

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'send failed');
    form.reset();
    showStatus('form.ok', 'ok');
  } catch (err) {
    console.error(err);
    showStatus('form.err.send', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = t('form.submit');
  }
});

/* ---------- Init ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
setLang(detectLang());
