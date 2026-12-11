/**
 * Zerotsudios Freelance Website - Shared Site Interactions
 * Handles mobile menu toggle, telemetry bar animations, portfolio filtering,
 * Indonesian Case Study Dossier modals, and contact form submission.
 */
(function () {
  'use strict';

  // Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      menuBtn.setAttribute('aria-expanded', String(isHidden));
    });
  }

  // Telemetry Mastery Bar Observer (.stat-fill)
  const statBars = document.querySelectorAll('.stat-fill');
  if (statBars.length > 0) {
    if ('IntersectionObserver' in window) {
      const statObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animated');
              statObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      statBars.forEach((bar) => statObserver.observe(bar));
    } else {
      statBars.forEach((bar) => bar.classList.add('animated'));
    }
  }

  // Portfolio Category Filter (portofolio.html)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('btn-purple');
          b.classList.add('btn-outline');
        });
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-purple');

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  // Indonesian Case Study Registry (Real Shipped Projects)
  const CASE_STUDIES = {
    rapa: {
      code: 'CASE_01 // COMPANY PROFILE & E-KATALOG',
      status: 'PRODUCTION LIVE',
      category: 'Company Profile & E-Katalog',
      title: 'Rapa Cast Stone',
      subtitle: 'E-Katalog Arsitektur & CMS Produk (500+ Varian Batu Cetak)',
      image: '/images/portfolio/rapa.png',
      challenge:
        'Sebelum digitalisasi, katalog batu cetak arsitektural masih mengandalkan buku PDF berukuran besar dan konsultasi manual, sehingga arsitek kesulitan mencari spesifikasi dimensi dan tekstur secara cepat di lapangan.',
      solution:
        'Dibangun dengan arsitektur TALL Stack (Laravel 10, Livewire, Tailwind CSS, MySQL) lengkap dengan panel admin CMS mudah pakai, pencarian dan filter reaktif tanpa reload halaman, serta optimasi SEO.',
      metrics: [
        { value: '500+', label: 'Item Katalog Aktif' },
        { value: '40%', label: 'Loading Lebih Cepat' },
        { value: '100%', label: 'Update Mandiri CMS' },
      ],
      stack: ['Laravel 10', 'Livewire', 'Tailwind CSS', 'MySQL', 'SEO'],
      liveUrl: 'https://www.rapacaststone.com',
      caseStudyUrl: 'https://zerotsudio.github.io/rapa-case-study.html',
      repoUrl: null,
      serviceParam: 'Company Profile',
    },
    'chatbot-bipa': {
      code: 'CASE_02 // AI & DATA SOLUTIONS',
      status: 'ML PIPELINE',
      category: 'Conversational AI & NLP',
      title: 'Chatbot Perpus Bipa',
      subtitle: 'Asisten Virtual Pencarian Katalog & Panduan Perpustakaan Berbasis IndoBERT',
      image: '/images/portfolio/chatbot-bipa.png',
      challenge:
        'Mahasiswa dan pengunjung Perpustakaan STMIK Bina Patria membutuhkan bantuan cepat 24/7 untuk menanyakan ketersediaan buku, panduan layanan, dan informasi katalog dalam bahasa Indonesia alami.',
      solution:
        'Mengembangkan agen percakapan cerdas berbasis model bahasa IndoBERT (Transformers & PyTorch) yang dilatih memahami konteks pertanyaan akademik dan pencarian katalog perpustakaan.',
      metrics: [
        { value: 'IndoBERT', label: 'Fine-Tuned NLP' },
        { value: '24/7', label: 'Respon Otomatis' },
        { value: 'Kontekstual', label: 'Bahasa Indonesia' },
      ],
      stack: ['Python', 'IndoBERT', 'Transformers', 'PyTorch', 'NLP'],
      liveUrl: null,
      caseStudyUrl: null,
      repoUrl: 'https://github.com/ZEROTSUDIO/Chatbot-Perpus-Bipa',
      serviceParam: 'AI & Data',
    },
    kinovibe: {
      code: 'CASE_03 // FULL-STACK WEB APP',
      status: 'PRODUCTION LIVE',
      category: 'Web Platform & UI/UX',
      title: 'KinoVibe',
      subtitle: 'Platform Review Film Sinematik & Auto Tier-Ranking (S–F)',
      image: '/images/portfolio/kinovibe.png',
      challenge:
        'Sistem rating bintang konvensional (1–5) terlalu datar untuk menilai film blockbuster modern yang memiliki keunggulan berbeda di sisi cerita, visual, aksi, dan hiburan.',
      solution:
        'Platform web full-stack terintegrasi Supabase & TMDB API real-time dengan formula penilaian 4 pilar (Story, Visuals, Action, Fun), modifier preferensi personal, serta klasifikasi Tier List S–F otomatis.',
      metrics: [
        { value: '4 Pilar', label: 'Scoring Engine' },
        { value: 'TMDB', label: 'Live API Sync' },
        { value: 'Supabase', label: 'Cloud Database' },
      ],
      stack: ['JavaScript', 'Supabase', 'TMDB API', 'Tailwind CSS'],
      liveUrl: 'https://kinovibe-eight.vercel.app/',
      caseStudyUrl: 'https://zerotsudio.github.io/kinovibe-case-study.html',
      repoUrl: 'https://github.com/ZEROTSUDIO/KinoVibe-ver-0.1',
      serviceParam: 'Custom Web App',
    },
    'invs-erp': {
      code: 'CASE_04 // MANUFACTURING ERP',
      status: 'PRODUCTION CORE',
      category: 'Sistem Informasi & ERP',
      title: 'INVS Studio Custom',
      subtitle: 'Sistem Pelacakan Produksi Garmen dengan Algoritma Penjadwalan SJF',
      image: null,
      challenge:
        'Antrean pengerjaan pesanan garmen custom sering menumpuk di workstation karena urutan kerja manual tidak mempertimbangkan estimasi durasi pengerjaan tiap batch.',
      solution:
        'Membangun sistem ERP manufaktur berbasis PHP, CodeIgniter, dan MySQL yang mengimplementasikan algoritma Shortest Job First (SJF) untuk mengoptimalkan urutan antrean produksi dan memangkas waktu tunggu.',
      metrics: [
        { value: 'SJF', label: 'Algoritma Antrean' },
        { value: 'Real-Time', label: 'Tracking Produksi' },
        { value: 'CI + MySQL', label: 'Backend Andal' },
      ],
      stack: ['PHP', 'CodeIgniter', 'MySQL', 'Algoritma SJF'],
      liveUrl: null,
      caseStudyUrl: null,
      repoUrl: 'https://github.com/ZEROTSUDIO/invs-studio-custom',
      serviceParam: 'Custom Web App',
    },
    'rapa-invoice': {
      code: 'CASE_05 // BUSINESS WEB TOOL',
      status: 'SHIPPED TOOL',
      category: 'Web Tool & UI Design',
      title: 'Rapa Invoice Generator',
      subtitle: 'Aplikasi Pembuat Invoice Instan dengan Live Preview & Cetak PDF',
      image: '/images/portfolio/invoice.png',
      challenge:
        'Pembuatan tagihan (invoice) secara manual memakai dokumen statis memakan waktu dan rawan salah hitung subtotal maupun format tampilan saat dibuka dari perangkat mobile.',
      solution:
        'Aplikasi web ringan berbasis JavaScript & Tailwind CSS dengan pratinjau invoice real-time saat data diketik, kalkulasi otomatis, serta layout bersih siap cetak atau simpan ke PDF.',
      metrics: [
        { value: 'Real-Time', label: 'Live Preview' },
        { value: 'PDF / Print', label: 'Siap Kirim' },
        { value: 'Responsif', label: 'HP & Desktop' },
      ],
      stack: ['JavaScript', 'Tailwind CSS', 'Print/PDF UI'],
      liveUrl: null,
      caseStudyUrl: 'https://zerotsudio.github.io/invoice-generator-case-study.html',
      repoUrl: null,
      serviceParam: 'UI/UX Design',
    },
  };

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Dynamic Indonesian Case Study Dossier Modal
  const caseStudyTriggers = document.querySelectorAll('[data-case-study]');
  if (caseStudyTriggers.length > 0) {
    let modal = document.getElementById('case-study-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'case-study-modal';
      modal.className = 'modal-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'cs-modal-title');
      modal.innerHTML =
        '<div class="modal-box modal-box-lg">' +
          '<div class="title-bar">' +
            '<span id="cs-modal-code">CASE_STUDY // DOSSIER</span>' +
            '<button type="button" data-modal-close class="badge-lilac text-[10px] font-extrabold cursor-pointer">TUTUP &#10005;</button>' +
          '</div>' +
          '<div id="cs-modal-content" class="modal-body-scroll p-5 sm:p-7 space-y-5"></div>' +
        '</div>';
      document.body.appendChild(modal);
    }

    const modalCodeEl = document.getElementById('cs-modal-code');
    const modalContentEl = document.getElementById('cs-modal-content');

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-case-study]');
      if (!trigger) return;

      e.preventDefault();
      const id = trigger.getAttribute('data-case-study');
      const item = CASE_STUDIES[id];
      if (!item || !modalContentEl) return;

      if (modalCodeEl) {
        modalCodeEl.textContent = item.code;
      }

      const visualBlock = item.image
        ? '<div class="border-2 border-[#0A090D] bg-[#0A0812] overflow-hidden shadow-[4px_4px_0_#0A090D]">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" class="w-full max-h-64 object-cover object-top">' +
          '</div>'
        : '<div class="border-2 border-[#0A090D] bg-[#0A0812] text-white p-5 font-mono text-xs shadow-[4px_4px_0_#7C3AED]">' +
            '<div class="flex justify-between items-center border-b border-[#38225C] pb-2 mb-3 text-[10px] text-[#DDD6FE]">' +
              '<span>SYSTEM // SJF SCHEDULER</span>' +
              '<span class="text-[#4EE085] font-bold">STATUS: STABLE</span>' +
            '</div>' +
            '<p class="font-bold text-sm text-[#C06BF0]">&gt; ALGO: SHORTEST JOB FIRST (SJF)</p>' +
            '<p class="text-[#DDD6FE] mt-1">&gt; QUEUE: REAL-TIME WORKSTATION SYNC</p>' +
            '<p class="text-white/80 mt-2 text-[11px]">GARMENT PRODUCTION ERP SUITE // CODEIGNITER + MYSQL</p>' +
          '</div>';

      const metricsHtml = item.metrics
        .map(
          (m) =>
            '<div class="bg-[#F4F1FA] border-2 border-[#0A090D] p-3 text-center">' +
              '<div class="font-display text-2xl text-[#7C3AED] leading-none">' + escapeHtml(m.value) + '</div>' +
              '<div class="font-mono text-[10px] font-bold uppercase text-[#0A090D] mt-1">' + escapeHtml(m.label) + '</div>' +
            '</div>'
        )
        .join('');

      const stackHtml = item.stack
        .map((tech) => '<span class="badge-white text-[10px]">' + escapeHtml(tech) + '</span>')
        .join('');

      const externalActions = [];
      if (item.liveUrl) {
        externalActions.push(
          '<a href="' + escapeHtml(item.liveUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-outline text-xs py-2.5 px-4">Kunjungi Website Live &#8599;</a>'
        );
      }
      if (item.caseStudyUrl) {
        externalActions.push(
          '<a href="' + escapeHtml(item.caseStudyUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-outline text-xs py-2.5 px-4">Technical Case Study (EN) &#8599;</a>'
        );
      }
      if (item.repoUrl) {
        externalActions.push(
          '<a href="' + escapeHtml(item.repoUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-outline text-xs py-2.5 px-4">Source Code GitHub &#8599;</a>'
        );
      }

      const kontakHref = '/kontak?layanan=' + encodeURIComponent(item.serviceParam);

      modalContentEl.innerHTML =
        visualBlock +
        '<div class="space-y-2">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="badge-lilac text-[10px] font-extrabold">' + escapeHtml(item.category) + '</span>' +
            '<span class="badge-dark text-[10px]">' + escapeHtml(item.status) + '</span>' +
          '</div>' +
          '<h3 id="cs-modal-title" class="font-display text-3xl uppercase tracking-tight text-[#0A090D]">' + escapeHtml(item.title) + '</h3>' +
          '<p class="font-mono text-xs font-bold text-[#4B4556]">' + escapeHtml(item.subtitle) + '</p>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' + metricsHtml + '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#4B4556]">' +
          '<div class="bg-[#F4F1FA] border-2 border-[#0A090D] p-4">' +
            '<span class="font-mono text-[10px] font-bold uppercase text-[#7C3AED] block mb-1">Tantangan Klien</span>' +
            '<p class="leading-relaxed">' + escapeHtml(item.challenge) + '</p>' +
          '</div>' +
          '<div class="bg-white border-2 border-[#0A090D] p-4">' +
            '<span class="font-mono text-[10px] font-bold uppercase text-[#0A090D] block mb-1">Solusi &amp; Arsitektur</span>' +
            '<p class="leading-relaxed">' + escapeHtml(item.solution) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap gap-2">' + stackHtml + '</div>' +
        '<div class="border-t-2 border-[#0A090D] pt-4 flex flex-wrap items-center gap-3">' +
          '<a href="' + kontakHref + '" class="btn-purple text-xs py-2.5 px-5">Buat Proyek Serupa &rarr;</a>' +
          externalActions.join('') +
        '</div>';

      if (window.Zerotsudios && typeof window.Zerotsudios.openModal === 'function') {
        window.Zerotsudios.openModal('case-study-modal');
      } else {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  // Pre-fill service select on kontak.html from ?layanan= query param
  const serviceSelect = document.getElementById('layanan-select');
  if (serviceSelect) {
    const params = new URLSearchParams(window.location.search);
    const layanan = params.get('layanan');
    if (layanan) {
      const option = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === layanan.toLowerCase()
      );
      if (option) serviceSelect.value = option.value;
    }
  }

  // Contact Form Handler (Web3Forms / Formspree ready + WhatsApp fallback)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const statusEl = document.getElementById('form-status');
      const formData = new FormData(contactForm);
      const accessKey = formData.get('access_key');

      // If placeholder key is still present, show helpful toast & open WhatsApp option
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        if (window.Zerotsudios) {
          window.Zerotsudios.toast('MODE DEMO: ISI ACCESS KEY WEB3FORMS ATAU KIRIM VIA WHATSAPP', 'info');
        }
        if (statusEl) {
          statusEl.classList.remove('hidden');
          statusEl.innerHTML =
            '<span class="font-bold">Info Demo:</span> Form siap digunakan! Ganti <code>YOUR_WEB3FORMS_ACCESS_KEY</code> di <code>kontak.html</code> dengan key Web3Forms Anda (gratis), atau klik tombol WhatsApp di bawah untuk langsung chat.';
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'MENGIRIM...';
      }

      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        const data = await res.json();

        if (res.ok && (data.success || data.ok)) {
          contactForm.reset();
          if (window.Zerotsudios) {
            window.Zerotsudios.toast('PESAN BERHASIL TERKIRIM!', 'success');
          }
          if (statusEl) {
            statusEl.classList.remove('hidden');
            statusEl.innerHTML =
              '<span class="font-bold text-[#0A090D]">Terima kasih!</span> Pesan Anda sudah kami terima. Kami akan membalas maksimal 1x24 jam kerja.';
          }
        } else {
          throw new Error(data.message || 'Gagal mengirim pesan');
        }
      } catch (err) {
        if (window.Zerotsudios) {
          window.Zerotsudios.toast('GAGAL MENGIRIM. GUNAKAN WHATSAPP.', 'error');
        }
        if (statusEl) {
          statusEl.classList.remove('hidden');
          statusEl.textContent = 'Terjadi kendala jaringan. Silakan hubungi kami langsung melalui WhatsApp.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'KIRIM BRIEF PROYEK →';
        }
      }
    });
  }
})();
