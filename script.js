window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 20) {
        nav.style.background = 'rgba(255, 214, 231, 0.95)';
        nav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        nav.style.padding = '8px 20px';
    } else {
        nav.style.background = '#ffd6e7';
        nav.style.boxShadow = 'none';
        nav.style.padding = '10px 20px';
    }
});

// 2. PENGATURAN MUNCULNYA ELEMEN SAAT DI SCROLL
const pengamat = new IntersectionObserver((masuk) => {
    masuk.forEach(bagian => {
        if (bagian.isIntersecting) {
            // Berikan efek muncul dengan jeda sedikit biar urut
            setTimeout(() => {
                bagian.target.style.opacity = '1';
                bagian.target.style.transform = 'translateY(0) translateX(0) scale(1)';
                bagian.target.style.filter = 'blur(0px)';
                
                // Khusus Batang Skill: Isi perlahan
                if (bagian.target.classList.contains('skill-item')) {
                    const isi = bagian.target.querySelector('.fill');
                    isi.style.width = isi.getAttribute('data-lebar') || isi.style.getPropertyValue('--target-width');
                    isi.style.filter = 'brightness(1.1)';
                }
            }, 150);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });


// ==========================================
// SAAT HALAMAN SUDAH SIAP DIBUKA
// ==========================================
document.addEventListener('DOMContentLoaded', function() {

    // --------------------------
    // ANIMASI TEKS BERANDA MUNCUL SATU PER SATU
    // --------------------------
    const teksH1 = document.querySelector('.home-text h1');
    const teksH2 = document.querySelector('.home-text h2');
    const tombolUtama = document.querySelector('.btn');

    teksH1.style.opacity = '0';
    teksH1.style.transform = 'translateX(-30px)';
    teksH1.style.transition = 'all 1s cubic-bezier(0.19, 1, 0.22, 1)';
    
    teksH2.style.opacity = '0';
    teksH2.style.transform = 'translateX(-30px)';
    teksH2.style.transition = 'all 1s cubic-bezier(0.19, 1, 0.22, 1) 0.2s';
    
    tombolUtama.style.opacity = '0';
    tombolUtama.style.transform = 'translateY(20px)';
    tombolUtama.style.transition = 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1) 0.4s';

    // Jalankan animasi beranda
    setTimeout(() => { teksH1.style.opacity = '1'; teksH1.style.transform = 'translateX(0)'; }, 100);
    setTimeout(() => { teksH2.style.opacity = '1'; teksH2.style.transform = 'translateX(0)'; }, 300);
    setTimeout(() => { tombolUtama.style.opacity = '1'; tombolUtama.style.transform = 'translateY(0)'; }, 500);


    // --------------------------
    // SETTING AWAL SEMUA ELEMEN UNTUK ANIMASI SCROLL
    // --------------------------
    const gayaMunculBawah = { opacity: '0', transform: 'translateY(30px)', filter: 'blur(4px)', transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)' };
    const gayaMunculKiri = { opacity: '0', transform: 'translateX(-40px)', filter: 'blur(4px)', transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)' };
    const gayaMunculSkala = { opacity: '0', transform: 'scale(0.7)', filter: 'blur(4px)', transition: 'all 0.7s cubic-bezier(0.19, 1, 0.22, 1)' };

    // Judul Bagian
    document.querySelectorAll('.section-title').forEach(el => {
        Object.assign(el.style, gayaMunculBawah);
        pengamat.observe(el);
        
        // Garis bawah judul animasi
        el.style.position = 'relative';
        const garis = document.createElement('span');
        garis.style.cssText = `
            position: absolute; bottom: -6px; left: 50%; width: 0%; height: 3px; 
            background: linear-gradient(to right, #ffd6e7, #a0d8ff); border-radius: 10px;
            transform: translateX(-50%); transition: width 1s ease 0.5s;
        `;
        el.appendChild(garis);
        pengamat.observe(el);
        el.addEventListener('transitionend', () => { if(el.style.opacity === '1') garis.style.width = '80px'; });
    });

    // Bagian Tentang Saya
    const tentang = document.querySelector('.about');
    Object.assign(tentang.style, gayaMunculKiri);
    pengamat.observe(tentang);

    // Skill Item & Batang
    document.querySelectorAll('.skill-item').forEach((el, idx) => {
        Object.assign(el.style, gayaMunculBawah);
        el.style.transitionDelay = `${idx * 0.1}s`; // Muncul bertahap
        const isi = el.querySelector('.fill');
        isi.style.width = '0%';
        isi.style.transition = 'width 1.5s cubic-bezier(0.19, 1, 0.22, 1), filter 0.3s ease';
        isi.setAttribute('data-lebar', isi.style.getPropertyValue('--target-width'));
        pengamat.observe(el);

        // Efek Hover Ikon Skill
        const ikon = el.querySelector('i');
        ikon.style.transition = 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)';
        el.addEventListener('mouseover', () => {
            ikon.style.transform = 'scale(1.3) rotate(12deg)';
            ikon.style.filter = 'drop-shadow(0 0 8px currentColor)';
        });
        el.addEventListener('mouseout', () => {
            ikon.style.transform = 'scale(1) rotate(0deg)';
            ikon.style.filter = 'none';
        });
    });

    // Kartu Proyek - Muncul membesar + memantul
    document.querySelectorAll('.project-card').forEach((el, idx) => {
        Object.assign(el.style, gayaMunculSkala);
        el.style.transitionDelay = `${idx * 0.15}s`;
        pengamat.observe(el);

        // Efek Hover Kartu KEREN BANGET
        el.style.overflow = 'hidden';
        el.addEventListener('mouseover', () => {
            el.style.transform = 'translateY(-12px) scale(1.05)';
            el.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
            el.querySelector('img').style.transform = 'scale(1.2) rotate(2deg)';
            el.querySelector('h3').style.color = '#1572B6';
            el.querySelector('h3').style.transform = 'scale(1.1)';
        });
        el.addEventListener('mouseout', () => {
            el.style.transform = 'translateY(0) scale(1)';
            el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
            el.querySelector('img').style.transform = 'scale(1) rotate(0deg)';
            el.querySelector('h3').style.color = '#333';
            el.querySelector('h3').style.transform = 'scale(1)';
        });
        
        // Gambar di dalam kartu
        const gambar = el.querySelector('img');
        gambar.style.transition = 'all 0.6s ease';
        const judul = el.querySelector('h3');
        judul.style.transition = 'all 0.3s ease';
    });

    // Bagian Kontak
    const kontak = document.querySelector('.contact-container');
    Object.assign(kontak.style, gayaMunculBawah);
    pengamat.observe(kontak);

    // Footer
    const footer = document.querySelector('footer');
    Object.assign(footer.style, {opacity: '0', transition: 'opacity 1.2s ease'});
    pengamat.observe(footer);


    // --------------------------
    // ANIMASI FOTO BERANDA MELAYANG HALUS
    // --------------------------
    const fotoProfil = document.querySelector('.home-img img');
    fotoProfil.style.transition = 'all 0.6s ease';
    let arah = 1;
    let posisi = 0;
    
    setInterval(() => {
        posisi += 0.6 * arah;
        if (posisi > 8 || posisi < -8) arah *= -1;
        fotoProfil.style.transform = `translateY(${posisi}px)`;
    }, 50);

    fotoProfil.addEventListener('mouseover', () => {
        fotoProfil.style.transform = 'scale(1.1) rotate(8deg) !important';
        fotoProfil.style.borderColor = '#a0d8ff';
        fotoProfil.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
    });
    fotoProfil.addEventListener('mouseout', () => {
        fotoProfil.style.borderColor = 'white';
        fotoProfil.style.boxShadow = 'none';
    });


    // --------------------------
    // EFEK IKON SOSMED BERPUTAR & MELAYANG
    // --------------------------
    document.querySelectorAll('.social a').forEach(ikon => {
        ikon.style.cssText = `
            display: flex; align-items: center; justify-content: center;
            width: 35px; height: 35px; border-radius: 50%;
            background: rgba(255,255,255,0.4);
            transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
            text-decoration: none; color: #333;
        `;
        ikon.addEventListener('mouseover', () => {
            ikon.style.transform = 'translateY(-6px) rotate(360deg)';
            ikon.style.background = 'linear-gradient(45deg, #a0d8ff, #ffd6e7)';
            ikon.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            ikon.style.color = 'white';
        });
        ikon.addEventListener('mouseout', () => {
            ikon.style.transform = 'translateY(0) rotate(0deg)';
            ikon.style.background = 'rgba(255,255,255,0.4)';
            ikon.style.boxShadow = 'none';
            ikon.style.color = '#333';
        });
    });


    // --------------------------
    // SCROLL LANCAR KETIKA KLIK MENU
    // --------------------------
    document.querySelectorAll('nav a').forEach(tombol => {
        tombol.style.transition = 'all 0.3s ease';
        tombol.addEventListener('mouseover', () => {
            tombol.style.padding = '2px 4px';
            tombol.style.color = '#1572B6';
        });
        tombol.addEventListener('mouseout', () => {
            tombol.style.padding = '0';
            tombol.style.color = '#333';
        });

        tombol.addEventListener('click', function(e) {
            e.preventDefault();
            const tujuan = document.querySelector(this.getAttribute('href'));
            tujuan.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });


    // --------------------------
    // TOMBOL CONTACT ME BERKEDIP & LONCAT
    // --------------------------
    const tombolKontak = document.querySelector('.btn');
    tombolKontak.style.transition = 'all 0.4s ease';
    setInterval(() => {
        tombolKontak.style.transform = 'scale(1.03)';
        setTimeout(() => { tombolKontak.style.transform = 'scale(1)'; }, 800);
    }, 2000);

    tombolKontak.addEventListener('mouseover', () => {
        tombolKontak.style.transform = 'translateY(-4px)';
        tombolKontak.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
        tombolKontak.style.background = '#a0d8ff';
    });
    tombolKontak.addEventListener('mouseout', () => {
        tombolKontak.style.transform = 'translateY(0)';
        tombolKontak.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        tombolKontak.style.background = '#ccebff';
    });

    tombolKontak.addEventListener('click', () => {
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });


    // --------------------------
    // INPUT FORM BERGERAK KETIKA DI KLIK
    // --------------------------
    document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
        input.style.transition = 'all 0.3s ease';
        input.addEventListener('focus', () => {
            input.style.transform = 'translateX(8px)';
            input.style.border = '2px solid #a0d8ff';
            input.style.boxShadow = '0 0 0 4px rgba(160, 216, 255, 0.2)';
        });
        input.addEventListener('blur', () => {
            input.style.transform = 'translateX(0)';
            input.style.border = 'none';
            input.style.boxShadow = 'none';
        });
    });

    // Tombol Kirim Form
    const tombolKirim = document.querySelector('.contact-form button');
    tombolKirim.style.transition = 'all 0.3s ease';
    tombolKirim.addEventListener('mouseover', () => {
        tombolKirim.style.background = '#a0d8ff';
        tombolKirim.style.color = 'white';
        tombolKirim.style.transform = 'translateY(-2px)';
    });
    tombolKirim.addEventListener('mouseout', () => {
        tombolKirim.style.background = 'white';
        tombolKirim.style.color = '#333';
        tombolKirim.style.transform = 'translateY(0)';
    });

});