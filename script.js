
const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
let testimonials = [
    { name: "Namya Gala", img: "PETSHOP/img-4.jpeg",
      review: "Loved the service by both brothers.Loki enjoyed the environment of the studio. Its very calm.Will visit again" },
    { name: "Mehul Gosalia", img: "PETSHOP/img-4.jpeg",
      review: "I had a great experience at Furry Foots dog grooming center! The place was very clean and well-maintained, which shows how seriously they take hygiene. My pet Max came back looking and smelling fantastic. The owner was especially helpful and clearly cares about both the pets and the customers. Highly recommended for all pet lovers." },
    { name: "Neha mangtani", img: "PETSHOP/img-4.jpeg",
      review: "Staff is very friendly & service was amazing" },
    { name: "Rohan Shah", img: "PETSHOP/img-4.jpeg",
      review: "Furry Foots has been amazing! Super sweet and genuine people who really take care of the pets. You can tell they truly care and it makes a huge difference." },
    { name: "Jaiswal roma", img: "PETSHOP/img-4.jpeg",
      review: "The service was very good, the way everything is explained is commendable, my Gucci is very happy" },
    { name: "Shrushti manwar", img: "PETSHOP/img-4.jpeg",
      review: "Just took my dog to get groomed. The staff were super friendly. He's usually a little nervous with grooming, but they were so patient and gentle with him.He came out looking and smelling amazing....and clean, fluffy.Really happy with the whole experience. You can tell they genuinely care about the animals. Definitely going back!." },
    { name: "Aarshik", img: "PETSHOP/img-4.jpeg",
      review: "Excellent grooming service! The team is professional, caring, and ensures every pet feels comfortable. The owner themself take utmost care and attention to provide a stress free grooming to our fur baby. The studio is spotless and hygienic. Highly recommended!" },
    { name: "Anjum Khan", img: "PETSHOP/img-4.jpeg",
      review: "Impressive, great service, the staff handle my babies very nicely" },
    { name: "Yash mevada", img: "PETSHOP/img-4.jpeg",
      review: "The boys are very sweet! They gave a fantastic hair cut & hair spa to Enzo. Very happy with the outcome. Must visit." },
    { name: "Shweta more", img: "PETSHOP/img-4.jpeg",
      review: "A very well service for pet I brought my angel for grooming and bathing the experience was very good" },
    { name: "Ishika chauhan", img: "PETSHOP/img-4.jpeg",
      review: "Amazing experience. From hygiene to everything was just perfect. They groomed my pet so well with excellent care." },
    { name: "Francis pinto", img: "PETSHOP/img-4.jpeg",
      review: "Very happy with service provided. Have been to many places for a perfect pet grooming but this was the best place I have ever come across. They made my pet feel like home. Definitely we visiting you guyzz again Furry Foots. See you soon. Thanks alot" },
    { name: "Asmita dhuri", img: "PETSHOP/img-4.jpeg",
      review: "We found the best pet grooming experience at Furry Foots, owned by the Meet. The staff here are truly kind and professional, making sure every pet feels comfortable and loved. My cat, Joy, had an incredible time; he absolutely loved the company and his pampering spa session. He left looking fabulous and feeling incredibly relaxed." },
    { name: "Saber ishaq", img: "PETSHOP/img-4.jpeg",
      review: "extremely professional and great job done, my dogs were comfortable and looked fresh when they were done! would definitely be sending my dogs back for the services provided" },
    { name: "Namrata poswal", img: "PETSHOP/img-4.jpeg",
      review: "Great grooming experience! Staff was gentle and caring. My dog looked clean, happy, and smelled amazing. Highly recommend!" },
    { name: "Hirender choudhary", img: "PETSHOP/img-4.jpeg",
      review: "I absolutely loved my experience. My baby bruno enjoyed it very much and they handled him with extreme love and care! Will definitely visit again" },
    { name: "Deepak choudhary", img: "PETSHOP/img-4.jpeg",
      review: "I had an awesome experience with your pet grooming service! I'm really happy with the care and attention given to my dog. A special thanks the entire staff they handled my dog very carefully and patiently. Truly professional service. Highly recommended!Thank you Furry foots" },
    { name: "Divya mehta", img: "PETSHOP/img-4.jpeg",
      review: "I couldn't be happier with the grooming service my pet received! My pet had quite a few knots, but they were so gentle and took care of everything without causing any pain. The groomers were super kind and caring. I'm really happy with how everything turned out!" },
    { name: "Blazing fire gaming", img: "PETSHOP/img-4.jpeg",
      review: "Had a fantastic experience at Furry Foots! The groomers were kind, skilled, and made my pet feel completely at ease. The attention to detail, cleanliness, and genuine care they provide is unmatched. My furry friend came out looking better than ever soft, clean, and tail-wagging happy. 5 stars all the way!" },
];
 
const track = document.getElementById('marqueeTrack');

function createTestimonialCard(testimonial, idx) {
    const card = document.createElement('article');
    card.className = 't-card';
    card.dataset.idx = idx;

    const top = document.createElement('div');
    top.className = 't-card-top';
    const details = document.createElement('div');
    const name = document.createElement('div');
    name.className = 't-name';
    name.textContent = testimonial.name;
    details.appendChild(name);

    if (testimonial.pet) {
        const pet = document.createElement('div');
        pet.className = 't-pet';
        pet.textContent = testimonial.pet;
        details.appendChild(pet);
    }

    top.appendChild(details);
    card.appendChild(top);

    const review = document.createElement('p');
    review.className = 't-review';
    review.textContent = testimonial.review;
    card.appendChild(review);

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 't-more';
    more.setAttribute('aria-label', 'Read full testimonial');
    more.textContent = '\u2022\u2022\u2022';
    card.appendChild(more);

    return card;
}

function checkTestimonialOverflow() {
    if (!track) return;

    track.querySelectorAll('.t-card').forEach(card => {
        const review = card.querySelector('.t-review');
        const button = card.querySelector('.t-more');
        button.classList.toggle('show', review.scrollHeight > review.clientHeight + 1);
    });
}

function renderTestimonials(items) {
    if (!track || !items.length) return;

    testimonials = items;
    const fragment = document.createDocumentFragment();
    for (let copy = 0; copy < 2; copy += 1) {
        items.forEach((testimonial, idx) => {
            fragment.appendChild(createTestimonialCard(testimonial, idx));
        });
    }
    track.replaceChildren(fragment);
    track.style.setProperty('--marquee-duration', `${Math.max(20, items.length * 4)}s`);
    requestAnimationFrame(checkTestimonialOverflow);
}

if (track) {
    renderTestimonials(testimonials);
    window.addEventListener('load', checkTestimonialOverflow);
    window.addEventListener('resize', checkTestimonialOverflow);
 
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const cardModal = document.getElementById('cardModal');
 
    function openOverlay(el) {
        el.classList.add('open');
        requestAnimationFrame(() => el.classList.add('visible'));
    }
    function closeOverlay(el) {
        el.classList.remove('visible');
        setTimeout(() => el.classList.remove('open'), 220);
    }
 
    track.addEventListener('click', e => {
        const btn = e.target.closest('.t-more');
        if (!btn) return;

        const idx = btn.closest('.t-card').dataset.idx % testimonials.length;
        const t = testimonials[idx];
        document.getElementById('modalName').textContent = t.name;
        document.getElementById('modalReview').textContent = t.review;
        openOverlay(cardModal);
    });
 
    document.querySelectorAll('[data-close-lightbox]').forEach(b =>
        b.addEventListener('click', () => closeOverlay(lightbox)));
    document.querySelectorAll('[data-close-modal]').forEach(b =>
        b.addEventListener('click', () => closeOverlay(cardModal)));
 
    [lightbox, cardModal].forEach(overlay => {
        overlay.addEventListener('click', e => {
            if (e.target === overlay) closeOverlay(overlay);
        });
    });
 
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeOverlay(lightbox);
            closeOverlay(cardModal);
        }
    });
}

    const petGallery = document.querySelector('.p-img-container');
    
    if (petGallery) {
        petGallery.addEventListener('click', e => {
            const card = e.target.closest('.p-card');
            if (!card) return;
    
            const bg = getComputedStyle(card).backgroundImage; // e.g. url("PETSHOP/img-5.jpeg")
            const match = bg.match(/url\(["']?(.*?)["']?\)/);
            if (!match) return;
    
            lightboxImg.src = match[1];
            lightboxImg.alt = card.getAttribute('aria-label') || "Furry Foots gallery photo";
            openOverlay(lightbox);
        });
    }

    const SANITY_PROJECT_ID = '6c3osizq';
    const SANITY_DATASET = 'production';
    const SANITY_API_VERSION = '2026-02-01';

    async function loadSanityContent() {
        const endpoint = new URL(
            `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`
        );
        endpoint.searchParams.set(
            'query',
            '*[_type in ["galleryImage", "testimonial"]] | order(sortOrder asc, _createdAt asc){_id, _type, reviewerName, petName, review, alt, objectPosition, "imageUrl": image.asset->url}'
        );
        endpoint.searchParams.set('perspective', 'published');

        const response = await fetch(endpoint);
        if (!response.ok) {
            throw new Error(`Sanity query failed with HTTP ${response.status}`);
        }

        const payload = await response.json();
        if (!Array.isArray(payload.result)) {
            throw new Error('Sanity query returned an invalid result');
        }

        const images = payload.result.filter(
            item => item._type === 'galleryImage' && typeof item.imageUrl === 'string' && typeof item.alt === 'string'
        );
        const reviews = payload.result
            .filter(
                item => item._type === 'testimonial' && typeof item.reviewerName === 'string' && typeof item.review === 'string'
            )
            .map(item => ({name: item.reviewerName, pet: item.petName, review: item.review}));

        if (images.length) renderGallery(images);
        if (reviews.length) renderTestimonials(reviews);
    }

    function renderGallery(images) {
        const gallery = document.getElementById('petImgContainer');
        if (!gallery) return;

        const fragment = document.createDocumentFragment();
        images.forEach(image => {
            if (!image.imageUrl.startsWith('https://cdn.sanity.io/')) return;

            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'p-card';
            card.setAttribute('aria-label', image.alt);
            card.style.backgroundImage = `url("${image.imageUrl}")`;
            if (typeof image.objectPosition === 'string') {
                card.style.backgroundPosition = image.objectPosition;
            }
            fragment.appendChild(card);
        });
        gallery.replaceChildren(fragment);
    }

    loadSanityContent().catch(error => {
        console.error('Unable to load published Sanity content; keeping the local page content.', error);
    });

const footerYear = document.getElementById('footerYear');
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('petImgContainer');
  const prevBtn = document.querySelector('.p-scroll-prev');
  const nextBtn = document.querySelector('.p-scroll-next');

  const scrollAmount = () => {
    const card = container.querySelector('.p-card');
    const cardWidth = card ? card.getBoundingClientRect().width : 170;
    const gap = parseFloat(getComputedStyle(container).columnGap || getComputedStyle(container).gap) || 12;
    return (cardWidth + gap) * 2; // scroll ~2 cards per click, tweak as you like
  };

  prevBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });
});