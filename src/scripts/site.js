/**
 * Zerotsudios Freelance Website - Shared Site Interactions
 * Handles mobile menu toggle, portfolio category filtering, and contact form submission.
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
