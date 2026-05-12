// =========================================
// LA GENZY TRAVEL – script.js
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- DATA ----
  const paketUmrah = [
    {
      type: 'Umrah Reguler',
      title: 'Paket Umrah Reguler 9 Hari',
      icon: '🕋',
      tanggal: 'Juli 2026',
      hotel_makkah: 'Hotel Bintang 4 Makkah',
      hotel_madinah: 'Hotel Bintang 4 Madinah',
      maskapai: 'Saudia Airlines',
      harga: 'IDR 29.500.000',
      seat: 35,
      featured: false
    },
    {
      type: 'Umrah Plus',
      title: 'Paket Umrah Plus 12 Hari',
      icon: '✈️',
      tanggal: 'Agustus 2026',
      hotel_makkah: 'Hotel Bintang 5 Makkah',
      hotel_madinah: 'Hotel Bintang 5 Madinah',
      maskapai: 'Qatar Airways',
      harga: 'IDR 38.500.000',
      seat: 20,
      featured: true
    },
    {
      type: 'Umrah Ramadhan',
      title: 'Paket Umrah Ramadhan 14 Hari',
      icon: '🌙',
      tanggal: 'Ramadhan 2027',
      hotel_makkah: 'Hotel Bintang 5 Makkah',
      hotel_madinah: 'Hotel Bintang 5 Madinah',
      maskapai: 'Garuda Indonesia',
      harga: 'IDR 45.000.000',
      seat: 15,
      featured: false
    }
  ];

  const paketHaji = [
    {
      type: 'Haji Plus',
      title: 'Paket Haji Plus Resmi',
      icon: '🕌',
      tanggal: '2027',
      hotel_makkah: 'Hotel Bintang 5 – Dekat Masjidil Haram',
      hotel_madinah: 'Hotel Bintang 5 – Dekat Masjid Nabawi',
      maskapai: 'Garuda Indonesia',
      harga: 'IDR 115.000.000',
      seat: 50,
      featured: true
    },
    {
      type: 'Haji Furoda',
      title: 'Paket Haji Furoda (Tanpa Antri)',
      icon: '🏕️',
      tanggal: '2026',
      hotel_makkah: 'Hotel Bintang 5 Makkah',
      hotel_madinah: 'Hotel Bintang 5 Madinah',
      maskapai: 'Saudi Airlines',
      harga: 'Hubungi Kami',
      seat: 10,
      featured: false
    }
  ];

  const testimoniData = [
    {
      nama: 'Hj. Fatimah Sari',
      lokasi: 'Makassar, Sulsel',
      teks: 'Alhamdulillah, perjalanan umrah bersama LA Genzy sangat luar biasa. Pembimbing sangat amanah, hotel nyaman, dan semua fasilitas terpenuhi. Sangat recommended!',
      rating: 5
    },
    {
      nama: 'Bapak Ahmad Fauzi',
      lokasi: 'Gowa, Sulsel',
      teks: 'Pelayanan sangat profesional dari awal hingga kembali ke tanah air. Anak-anak saya sangat senang dan perjalanan berjalan lancar. Terima kasih LA Genzy Travel!',
      rating: 5
    },
    {
      nama: 'Ibu Nurhayati',
      lokasi: 'Bone, Sulsel',
      teks: 'Ini perjalanan umrah pertama saya dan LA Genzy membuat saya merasa sangat terlayani. Pembimbingnya sabar dan ilmu ibadahnya sangat dalam. Barakallah!',
      rating: 5
    },
    {
      nama: 'Ustaz Ramli, S.Ag',
      lokasi: 'Pare-Pare, Sulsel',
      teks: 'Saya sudah menggunakan jasa LA Genzy Travel sebanyak 3 kali. Konsistensi kualitas pelayanan mereka luar biasa. Insya Allah akan berangkat lagi!',
      rating: 5
    },
    {
      nama: 'Hj. Marwah Daud',
      lokasi: 'Palopo, Sulsel',
      teks: 'Paket umrah plus benar-benar sepadan dengan harga. Hotel bintang lima, makan enak dengan menu Indonesia, dan tour leader yang sangat berpengalaman.',
      rating: 5
    }
  ];

  const galeriData = [
    { icon: '🕋', label: 'Masjidil Haram, Makkah' },
    { icon: '🕌', label: 'Masjid Nabawi, Madinah' },
    { icon: '✈️', label: 'Keberangkatan Jamaah' },
    { icon: '🌅', label: 'Panorama Arafah' },
    { icon: '🏨', label: 'Hotel Penginapan' },
    { icon: '🤲', label: 'Momen Ibadah' }
  ];


  // ---- RENDER PAKET UMRAH ----
  const paketGrid = document.getElementById('paketGrid');
  paketUmrah.forEach(p => {
    paketGrid.innerHTML += renderPaketCard(p);
  });

  // ---- RENDER PAKET HAJI ----
  const hajiGrid = document.getElementById('hajiGrid');
  paketHaji.forEach(p => {
    hajiGrid.innerHTML += renderPaketCard(p);
  });

  function renderPaketCard(p) {
    return `
    <div class="paket-card ${p.featured ? 'featured' : ''}">
      ${p.featured ? '<div class="paket-featured-badge">⭐ Terpopuler</div>' : ''}
      <div class="paket-img">${p.icon}</div>
      <div class="paket-body">
        <div class="paket-type">${p.type}</div>
        <h3 class="paket-title">${p.title}</h3>
        <div class="paket-info">
          <div class="paket-info-row"><i class="fas fa-calendar-alt"></i> ${p.tanggal}</div>
          <div class="paket-info-row"><i class="fas fa-hotel"></i> ${p.hotel_makkah}</div>
          <div class="paket-info-row"><i class="fas fa-mosque"></i> ${p.hotel_madinah}</div>
          <div class="paket-info-row"><i class="fas fa-plane"></i> ${p.maskapai}</div>
        </div>
        <div class="paket-price">
          <div class="paket-price-label">Harga Mulai</div>
          <div class="paket-price-value">${p.harga}</div>
          <div class="paket-price-sub">/orang (include semua fasilitas)</div>
        </div>
        <div class="paket-seat"><i class="fas fa-users"></i> Sisa Seat: ${p.seat} orang</div>
        <a href="https://wa.me/6281234567890?text=Assalamualaikum, saya tertarik dengan ${encodeURIComponent(p.title)}" 
           target="_blank" class="btn-primary">
          <i class="fab fa-whatsapp"></i> Daftar Sekarang
        </a>
      </div>
    </div>`;
  }


  // ---- DATA WISATA DOMESTIK ----
  const wisataDomestik = [
    {
      type: 'Wisata Alam',
      title: 'Labuan Bajo & Komodo',
      icon: '🦎',
      tanggal: 'Open Trip – Setiap Bulan',
      durasi: '4 Hari 3 Malam',
      hotel: 'Hotel / Resort Bintang 3',
      maskapai: 'Lion Air / Citilink',
      harga: 'IDR 6.500.000',
      seat: 30,
      featured: true
    },
    {
      type: 'Wisata Budaya',
      title: 'Bali – Ubud, Kuta & Uluwatu',
      icon: '🌴',
      tanggal: 'Open Trip – Setiap Bulan',
      durasi: '5 Hari 4 Malam',
      hotel: 'Villa / Hotel Bintang 4',
      maskapai: 'Garuda / Batik Air',
      harga: 'IDR 5.200.000',
      seat: 35,
      featured: false
    },
    {
      type: 'Wisata Alam',
      title: 'Raja Ampat – Papua Barat',
      icon: '🐠',
      tanggal: 'Trip Terbatas',
      durasi: '6 Hari 5 Malam',
      hotel: 'Eco-Resort Tepi Pantai',
      maskapai: 'Garuda + Susi Air',
      harga: 'IDR 12.500.000',
      seat: 16,
      featured: false
    },
    {
      type: 'Wisata Budaya',
      title: 'Yogyakarta & Borobudur',
      icon: '🏯',
      tanggal: 'Open Trip – Setiap Minggu',
      durasi: '3 Hari 2 Malam',
      hotel: 'Hotel Bintang 3',
      maskapai: 'Lion Air / Garuda',
      harga: 'IDR 3.200.000',
      seat: 40,
      featured: false
    },
    {
      type: 'Wisata Bahari',
      title: 'Lombok & Gili Islands',
      icon: '🏖️',
      tanggal: 'Open Trip – Setiap Bulan',
      durasi: '4 Hari 3 Malam',
      hotel: 'Hotel Bintang 3-4',
      maskapai: 'Citilink / Batik Air',
      harga: 'IDR 4.500.000',
      seat: 28,
      featured: false
    },
    {
      type: 'Wisata Alam',
      title: 'Toraja & Bugis – Sulsel Heritage',
      icon: '⛰️',
      tanggal: 'Open Trip – Setiap Bulan',
      durasi: '3 Hari 2 Malam',
      hotel: 'Hotel Bintang 3',
      maskapai: 'Darat / Sewa Bus AC',
      harga: 'IDR 2.800.000',
      seat: 45,
      featured: false
    }
  ];

  // ---- DATA WISATA INTERNASIONAL ----
  const wisataInt = [
    {
      type: 'Timur Tengah',
      title: 'Dubai & Abu Dhabi – UAE',
      icon: '🌆',
      tanggal: 'Setiap Bulan',
      durasi: '5 Hari 4 Malam',
      hotel: 'Hotel Bintang 4-5',
      maskapai: 'Emirates / Air Arabia',
      harga: 'IDR 16.500.000',
      seat: 25,
      featured: true
    },
    {
      type: 'Asia Timur',
      title: 'Turki – Istanbul & Cappadocia',
      icon: '🕌',
      tanggal: 'Setiap Bulan',
      durasi: '9 Hari 8 Malam',
      hotel: 'Hotel Bintang 4',
      maskapai: 'Turkish Airlines',
      harga: 'IDR 22.500.000',
      seat: 25,
      featured: false
    },
    {
      type: 'Asia Timur',
      title: 'Jepang – Tokyo, Kyoto & Osaka',
      icon: '⛩️',
      tanggal: 'Musim Semi & Gugur',
      durasi: '8 Hari 7 Malam',
      hotel: 'Hotel Bintang 4',
      maskapai: 'Japan Airlines / ANA',
      harga: 'IDR 28.000.000',
      seat: 20,
      featured: false
    },
    {
      type: 'Asia',
      title: 'Korea Selatan – Seoul & Jeju',
      icon: '🌸',
      tanggal: 'Setiap Bulan',
      durasi: '7 Hari 6 Malam',
      hotel: 'Hotel Bintang 4',
      maskapai: 'Korean Air / Asiana',
      harga: 'IDR 20.000.000',
      seat: 22,
      featured: false
    },
    {
      type: 'Eropa',
      title: 'Eropa 3 Negara – Paris, Amsterdam & Swiss',
      icon: '🗼',
      tanggal: 'Musim Panas & Dingin',
      durasi: '12 Hari 11 Malam',
      hotel: 'Hotel Bintang 4',
      maskapai: 'Emirates / Qatar Airways',
      harga: 'IDR 52.000.000',
      seat: 15,
      featured: false
    },
    {
      type: 'Asia Tenggara',
      title: 'Malaysia & Singapura Combo',
      icon: '🦁',
      tanggal: 'Setiap Bulan',
      durasi: '5 Hari 4 Malam',
      hotel: 'Hotel Bintang 3-4',
      maskapai: 'AirAsia / Scoot',
      harga: 'IDR 8.500.000',
      seat: 35,
      featured: false
    }
  ];

  // ---- RENDER WISATA CARDS ----
  function renderWisataCard(p) {
    return `
    <div class="paket-card wisata-card ${p.featured ? 'featured' : ''}">
      ${p.featured ? '<div class="paket-featured-badge">⭐ Terlaris</div>' : ''}
      <div class="paket-img wisata-img">${p.icon}</div>
      <div class="paket-body">
        <div class="paket-type">${p.type}</div>
        <h3 class="paket-title">${p.title}</h3>
        <div class="paket-info">
          <div class="paket-info-row"><i class="fas fa-calendar-alt"></i> ${p.tanggal}</div>
          <div class="paket-info-row"><i class="fas fa-clock"></i> ${p.durasi}</div>
          <div class="paket-info-row"><i class="fas fa-hotel"></i> ${p.hotel}</div>
          <div class="paket-info-row"><i class="fas fa-plane"></i> ${p.maskapai}</div>
        </div>
        <div class="paket-price">
          <div class="paket-price-label">Harga Mulai</div>
          <div class="paket-price-value">${p.harga}</div>
          <div class="paket-price-sub">/orang (include fasilitas)</div>
        </div>
        <div class="paket-seat"><i class="fas fa-users"></i> Sisa Seat: ${p.seat} orang</div>
        <a href="https://wa.me/6281234567890?text=Halo%20LA%20Genzy%20Travel%2C%20saya%20tertarik%20dengan%20paket%20${encodeURIComponent(p.title)}" 
           target="_blank" class="btn-primary">
          <i class="fab fa-whatsapp"></i> Daftar Sekarang
        </a>
      </div>
    </div>`;
  }

  const domGrid = document.getElementById('wisataDomestikGrid');
  wisataDomestik.forEach(p => { domGrid.innerHTML += renderWisataCard(p); });

  const intGrid = document.getElementById('wisataIntGrid');
  wisataInt.forEach(p => { intGrid.innerHTML += renderWisataCard(p); });

  // ---- WISATA TABS ----
  document.querySelectorAll('.wisata-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wisata-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.wisata-tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  // ---- UPDATE GALERI DATA ----
  const galeriDataUpdated = [
    { image: 'assest/gmbar/masjidil_haram.jpg', label: 'Masjidil Haram, Makkah' },
    { icon: '🕌', label: 'Masjid Nabawi, Madinah' },
    { icon: '✈️', label: 'Keberangkatan Jamaah' },
    { icon: '🌅', label: 'Panorama Arafah' },
    { icon: '🦎', label: 'Labuan Bajo – Komodo' },
    { icon: '🗼', label: 'Menara Eiffel, Paris' },
    { icon: '⛩️', label: 'Kuil Fushimi Inari, Kyoto' },
    { icon: '🌆', label: 'Dubai Skyline, UAE' },
    { icon: '🌴', label: 'Pantai Kuta, Bali' },
  ];

  const galeriGridEl = document.getElementById('galeriGrid');

if (galeriGridEl) {
  galeriGridEl.innerHTML = '';

  galeriDataUpdated.forEach(g => {

    const div = document.createElement('div');
    div.className = 'galeri-item';

    div.innerHTML = `
      <div class="galeri-placeholder">
        <img src="${g.image}" alt="${g.label}">
      </div>

      <div class="galeri-overlay">
        <span>${g.label}</span>
      </div>
    `;

    galeriGridEl.appendChild(div);

  });
  }


  // ---- RENDER TESTIMONI ----
  const track = document.getElementById('testimoniTrack');
  const dotsContainer = document.getElementById('sliderDots');
  let activeSlide = 0;
  const visibleCount = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;

  testimoniData.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testimoni-card';
    card.innerHTML = `
      <div class="testimoni-stars">${'★'.repeat(t.rating)}</div>
      <p class="testimoni-text">${t.teks}</p>
      <div class="testimoni-author">
        <div class="author-avatar">${t.nama.charAt(0)}</div>
        <div>
          <div class="author-name">${t.nama}</div>
          <div class="author-loc"><i class="fas fa-map-marker-alt" style="color:var(--gold);font-size:0.7rem"></i> ${t.lokasi}</div>
        </div>
      </div>
    `;
    track.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goSlide(index) {
    const max = testimoniData.length - visibleCount();
    activeSlide = Math.max(0, Math.min(index, max));
    const cardWidth = track.querySelector('.testimoni-card').offsetWidth + 24;
    track.style.transform = `translateX(-${activeSlide * cardWidth}px)`;
    document.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === activeSlide);
    });
  }

  // Auto-play slider
  let sliderInterval = setInterval(() => {
    const max = testimoniData.length - visibleCount();
    goSlide(activeSlide >= max ? 0 : activeSlide + 1);
  }, 4000);

  document.getElementById('testimoniSlider').addEventListener('mouseenter', () => clearInterval(sliderInterval));
  document.getElementById('testimoniSlider').addEventListener('mouseleave', () => {
    sliderInterval = setInterval(() => {
      const max = testimoniData.length - visibleCount();
      goSlide(activeSlide >= max ? 0 : activeSlide + 1);
    }, 4000);
  });


  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      backTop.classList.add('show');
    } else {
      navbar.classList.remove('scrolled');
      backTop.classList.remove('show');
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 150) current = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    // Add btn-nav inside mobile menu
    const btnNav = document.querySelector('.btn-nav');
    if (navLinks.classList.contains('open')) {
      const clone = btnNav.cloneNode(true);
      clone.id = 'btnNavMobile';
      navLinks.appendChild(clone);
    } else {
      const mob = document.getElementById('btnNavMobile');
      if (mob) mob.remove();
    }
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });


  // ---- INTERSECTION OBSERVER (AOS-like) ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('visible'), parseInt(delay));
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
  document.querySelectorAll('.keunggulan-item, .fasilitas-item').forEach(el => observer.observe(el));

  // Tentang text animation
  const tentangText = document.querySelector('.tentang-text');
  if (tentangText) observer.observe(tentangText);


  // ---- COUNTER ANIMATION ----
  const counters = document.querySelectorAll('.stat-num');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 16);
  }


  // ---- PARTICLES ----
  const particleContainer = document.getElementById('particles');
  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = Math.random() * 4 + 's';
    p.style.opacity = Math.random() * 0.7 + 0.2;
    particleContainer.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }
  setInterval(createParticle, 600);


  // ---- KONTAK FORM (WhatsApp) ----
  document.getElementById('btnKirim').addEventListener('click', () => {
    const nama = document.getElementById('formNama').value.trim();
    const wa = document.getElementById('formWa').value.trim();
    const paket = document.getElementById('formPaket').value;
    const pesan = document.getElementById('formPesan').value.trim();

    if (!nama || !wa) {
      alert('Mohon isi nama dan nomor WhatsApp Anda.');
      return;
    }

    const msg = `Assalamualaikum, saya *${nama}* (${wa}) ingin konsultasi tentang *${paket || 'Paket Umrah/Haji'}*.\n\n${pesan || 'Mohon informasi lebih lanjut.'}`;
    window.open('https://wa.me/6281234567890?text=' + encodeURIComponent(msg), '_blank');
  });


  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

});
