let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');


menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}


let sections = document.querySelectorAll ('section');
let navLinks = document.querySelectorAll ('header nav a');

// Navigasi Aktif saat Scroll (Scrollspy)
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Anda bisa sesuaikan nilai 150
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                // Pilih link yang href-nya mengandung id dari section yang aktif
                let activeLink = document.querySelector('header nav a[href*=' + id + ']');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            });
        }
    });

    // Header menjadi 'sticky' saat scroll
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
};

// Menutup menu mobile setelah link di-klik
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

document.addEventListener("DOMContentLoaded", () => {

  const boxInfo = document.querySelector(".box-info");
  const imageVP = document.querySelector(".image-viewport");
  const listInfo = document.querySelector(".list-info");
  const listImg  = document.querySelector(".list-img");
  const nextBtn  = document.querySelector(".next-btn");
  const prevBtn  = document.querySelector(".prev-btn");

  if (!boxInfo || !imageVP) return;

  const slides = document.querySelectorAll(".list-info .info");
  const total  = slides.length;

  let index = 0;

  const render = () => {
    const hInfo = boxInfo.clientHeight;
    const hImg  = imageVP.clientHeight;

    listInfo.style.transform = `translate3d(0, ${-index * hInfo}px, 0)`;
    listImg.style.transform  = `translate3d(0, ${-index * hImg}px, 0)`;

    // reset scroll internal
    slides.forEach(s => {
      const sc = s.querySelector(".info-scroll");
      if (sc) sc.scrollTop = 0;
    });
  };

  nextBtn?.addEventListener("click", () => {
    index = (index + 1) % total;
    render();
  });

  prevBtn?.addEventListener("click", () => {
    index = (index - 1 + total) % total;
    render();
  });

  window.addEventListener("resize", render);

  render();
});