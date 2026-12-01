/**
 * Wellington Builders - Visual Gallery & Lightbox Logic
 */

const GALLERY_ITEMS = [
  {
    src: '/Galary img/pollachi img.jpg',
    category: 'architecture',
    categoryName: 'Exterior Work',
    title: 'Pollachi Exterior Design & Roofing Project',
    desc: 'Exterior design and roofing work completed in Pollachi in 2018.'
  },
  {
    src: '/Galary img/project img1.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 1',
    desc: 'A glimpse into the craftsmanship and quality of Wellington Builders & Developers, Coimbatore.'
  },
  {
    src: '/Galary img/project img2.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 2',
    desc: 'Quality construction and thoughtful design by Wellington Builders & Developers.'
  },
  {
    src: '/Galary img/project img3.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 3',
    desc: 'Residential and commercial excellence across Coimbatore and beyond.'
  },
  {
    src: '/Galary img/project img4.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 4',
    desc: 'Every detail handled with care and responsibility by our experienced team.'
  },
  {
    src: '/Galary img/project img5.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 5',
    desc: 'Practical engineering and quality workmanship in every project we undertake.'
  },
  {
    src: '/Galary img/project img6.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 6',
    desc: 'Built with experience, earned through trust — Wellington Builders & Developers.'
  },
  {
    src: '/Galary img/project img7.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 7',
    desc: 'Spaces designed to stand the test of time, crafted with attention to every detail.'
  },
  {
    src: '/Galary img/project img8.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 8',
    desc: 'From residential homes to commercial buildings — quality at every stage.'
  },
  {
    src: '/Galary img/project img9.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 9',
    desc: 'Decades of construction experience reflected in every project we complete.'
  },
  {
    src: '/Galary img/project img10.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 10',
    desc: 'Interior and exterior works executed with professional care and skill.'
  },
  {
    src: '/Galary img/project img11.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 11',
    desc: 'Reliable construction services built on a foundation of trust and workmanship.'
  },
  {
    src: '/Galary img/project img12.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 12',
    desc: 'Site engineering and project execution handled with expertise and responsibility.'
  },
  {
    src: '/Galary img/project img13.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 13',
    desc: 'Each project a reflection of our commitment to quality and honest work.'
  },
  {
    src: '/Galary img/project img14.png',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders – Project Gallery 14',
    desc: 'Wellington Builders & Developers — building better spaces across Coimbatore.'
  },
  {
    src: '/Galary img/project img 15.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 15',
    desc: 'Exterior walkway and paving details from Project 15.'
  },
  {
    src: '/Galary img/project img 16.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 16',
    desc: 'Doorway and exterior finish details from Project 16.'
  },
  {
    src: '/Galary img/project img 18.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 18',
    desc: 'Exterior facade, terrace and entrance details from Project 18.'
  },
  {
    src: '/Galary img/project  img 19.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 19',
    desc: 'Porch and entrance finish details from Project 19.'
  },
  {
    src: '/Galary img/project img 20.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 20',
    desc: 'Exterior facade and entrance design from Project 20.'
  },
  {
    src: '/Galary img/project img 21.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 21',
    desc: 'Exterior elevation and terrace details from Project 21.'
  },
  {
    src: '/Galary img/project img 22.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 22',
    desc: 'Exterior construction and facade work from Project 22.'
  },
  {
    src: '/Galary img/project img 23.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 23',
    desc: 'Exterior architecture and construction details from Project 23.'
  },
  {
    src: '/Galary img/project img 24.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 24',
    desc: 'Residential facade and exterior finish details from Project 24.'
  },
  {
    src: '/Galary img/project img 25.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 25',
    desc: 'Exterior elevation and masonry details from Project 25.'
  },
  {
    src: '/Galary img/project img 26.jpeg',
    category: 'architecture',
    categoryName: 'Architecture',
    title: 'Wellington Builders — Project Gallery 26',
    desc: 'Exterior architectural details from Project 26.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const galleryGrid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxDots = document.getElementById('lightbox-dots');

  let activeIndex = 0;
  let currentFilteredList = [...GALLERY_ITEMS];

  // Render Gallery Items
  const renderGallery = (items) => {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = items.map((item, index) => `
      <div class="gallery-item" data-category="${item.category}" data-index="${index}">
        <img src="${item.src}" alt="${item.title}" class="gallery-img" loading="lazy" decoding="async">
      </div>
    `).join('');

    const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

      galleryItems.forEach(el => io.observe(el));
    } else {
      galleryItems.forEach(el => el.classList.add('is-visible'));
    }

    galleryItems.forEach(el => {
      el.addEventListener('click', () => {
        const itemIndex = parseInt(el.getAttribute('data-index'), 10);
        openLightbox(itemIndex);
      });
    });
  };

  if (galleryGrid) {
    renderGallery(GALLERY_ITEMS);
  }

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        currentFilteredList = [...GALLERY_ITEMS];
      } else {
        currentFilteredList = GALLERY_ITEMS.filter(item => item.category === filter);
      }
      renderGallery(currentFilteredList);
    });
  });

  // Lightbox functions
  const openLightbox = (index) => {
    if (!lightbox || !currentFilteredList[index]) return;
    activeIndex = index;
    renderLightboxDots();
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    const item = currentFilteredList[activeIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxDots?.querySelectorAll('.carousel-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === activeIndex);
      if (index === activeIndex) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  };

  const renderLightboxDots = () => {
    if (!lightboxDots) return;
    lightboxDots.innerHTML = currentFilteredList.map((item, index) => `
      <button class="carousel-dot${index === activeIndex ? ' active' : ''}" type="button" data-index="${index}" aria-label="Show image: ${item.title}"${index === activeIndex ? ' aria-current="true"' : ''}></button>
    `).join('');
  };

  const showNext = () => {
    activeIndex = (activeIndex + 1) % currentFilteredList.length;
    updateLightboxContent();
  };

  const showPrev = () => {
    activeIndex = (activeIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
    updateLightboxContent();
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxNext?.addEventListener('click', showNext);
  lightboxPrev?.addEventListener('click', showPrev);
  lightboxDots?.addEventListener('click', event => {
    const dot = event.target.closest('.carousel-dot');
    if (!dot) return;
    activeIndex = Number(dot.dataset.index);
    updateLightboxContent();
  });

  // Close on outside click
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
});
