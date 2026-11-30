/**
 * Wellington Builders - Supabase Testimonials
 */

import { supabase } from './supabase.js';

const TESTIMONIALS_DATA = [
  {
    name: 'K. S. Narayanan & Family',
    project: 'Wellington Crest Cantilever Villas, Race Course',
    role: 'Homeowner [Editable Placeholder]',
    rating: 5,
    avatar: 'KN',
    feedback: '“The structural finish and cantilever aesthetics exceeded our architectural expectations. Wellington Builders maintained absolute clarity during every stage of RCC casting and marble curation. A truly landmark home in Coimbatore.”',
    date: 'March 2026'
  },
  {
    name: 'Dr. Priya Ramachandran',
    project: 'Wellington Zenith Heights, Peelamedu',
    role: 'Apartment Owner [Editable Placeholder]',
    rating: 5,
    avatar: 'PR',
    feedback: '“Being located near TIDEL Park with peaceful Western Ghats breezes makes this the best residential investment in Coimbatore. The attention to sound insulation, natural lighting, and high-speed elevators is remarkable.”',
    date: 'January 2026'
  },
  {
    name: 'V. Anand Kumar',
    project: 'Wellington Green Palms, Saravanampatti',
    role: 'Plot Investor [Editable Placeholder]',
    rating: 5,
    avatar: 'VA',
    feedback: '“Clear DTCP documentation, wide avenue roads with underground cabling, and prompt registration support. Wellington Builders is an exemplar of transparency in Coimbatore real estate development.”',
    date: 'November 2025'
  },
  {
    name: 'Rajesh Subramanian',
    project: 'Wellington Aurora Mansions, Kovaipudur',
    role: 'Villa Owner [Editable Placeholder]',
    rating: 5,
    avatar: 'RS',
    feedback: '“The hillside view and the quality of teak carpentry and German sanitary fittings are top notch. Their engineering team was always accessible to accommodate our custom interior requirements.”',
    date: 'August 2025'
  }
];

document.addEventListener('DOMContentLoaded', async () => {
  const track = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');

  if (!track) return;

  // Fetch approved reviews from Supabase
  let realReviews = [];

  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('name, rating, comment, created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    realReviews = (data || []).map(review => {
      const date = new Date(review.created_at).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric'
      });

      return {
        name: review.name,
        project: 'Verified Customer Review',
        role: 'Customer',
        rating: review.rating,
        avatar: review.name
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map(part => part[0].toUpperCase())
          .join(''),
        feedback: review.comment,
        date: date,
        isReal: true
      };
    });

  } catch (error) {
    console.error('Unable to fetch customer reviews:', error);
  }

  // Combine existing display content with real approved reviews
  const allTestimonials = [...realReviews, ...TESTIMONIALS_DATA];

  // Render Slides
  track.innerHTML = allTestimonials.map(item => `
    <div class="testimonial-slide">
      <i class="fa-solid fa-quote-right quote-icon"></i>

      <div class="testimonial-rating">
        ${Array.from({ length: item.rating }).map(() =>
          '<i class="fa-solid fa-star"></i>'
        ).join('')}
      </div>

      <p class="testimonial-text">${item.feedback}</p>

      <div class="testimonial-author-box">
        <div class="author-avatar">${item.avatar}</div>

        <div class="author-info">
          <h4>${item.name}</h4>
          <span>${item.project} &bull; ${item.role}</span>
          <div>
            <span class="placeholder-tag">
              ${item.isReal ? 'Customer Review' : '[Verified Client Feedback Placeholder]'}
            </span>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Render Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = allTestimonials.map((_, idx) => `
      <div class="slider-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
    `).join('');
  }

  let currentIndex = 0;
  const totalSlides = allTestimonials.length;
  let autoSlideTimer = null;

  const updateSlide = (index) => {
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    const dots = dotsContainer?.querySelectorAll('.slider-dot');

    dots?.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  };

  const nextSlide = () => {
    if (totalSlides <= 1) return;
    updateSlide((currentIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    if (totalSlides <= 1) return;
    updateSlide((currentIndex - 1 + totalSlides) % totalSlides);
  };

  nextBtn?.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
  });

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
  });

  dotsContainer?.querySelectorAll('.slider-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      updateSlide(idx);
      resetAutoSlide();
    });
  });

  const startAutoSlide = () => {
    if (totalSlides <= 1) return;
    autoSlideTimer = setInterval(nextSlide, 6000);
  };

  const resetAutoSlide = () => {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
    startAutoSlide();
  };

  startAutoSlide();

  track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  track.addEventListener('mouseleave', startAutoSlide);
});