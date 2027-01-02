
import './styles.css';

import { calculateFrameSize, formatInches } from './calculations/frameCalculations.js';
import { getShopStatus, SHOP_HOURS } from './hours/shopHours.js';
import { FRAMES, MATS, WALLS } from './data/frames.js';
import { drawFrame } from './designer/drawFrame.js';
import { parseShareParams } from './utils/shareLink.js';
import { getDesigns, saveDesign, deleteDesign } from './storage/designStore.js';

const page = document.body.dataset.page || 'home';

const nav = [
  ['Home', 'index.html', 'home'],
  ['Frame Designer', 'designer.html', 'designer'],
  ['My Designs', 'designs.html', 'designs'],
  ['What We Frame', 'services.html', 'services'],
  ['About & Visit', 'visit.html', 'visit']
];

const footerNote =
  'Concept design prepared by Pooya Ai Agency. Not the official Franklin Custom Frames website.';

const header = () => `
<header class="site-header">
  <a class="brand" href="index.html">
    <span class="brand-corner"></span>
    <span>
      <strong>Franklin Custom Frames</strong>
      <small>LOUISVILLE · SINCE 1984</small>
    </span>
  </a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">☰</button>
  <nav id="main-nav" class="main-nav">
    ${nav.map(([name, url, id]) =>
      `<a href="${url}" ${page === id ? 'aria-current="page"' : ''}>${name}</a>`
    ).join('')}
    <span class="header-status" id="header-status">Shop hours</span>
    <a class="nav-cta" href="designer.html">Design your frame ↗</a>
  </nav>
</header>`;

const footer = () => `
<footer class="site-footer">
  <div class="footer-main">
    <div>
      <a class="brand footer-brand" href="index.html">
        <span class="brand-corner"></span>
        <span>
          <strong>Franklin Custom Frames</strong>
          <small>LOUISVILLE · SINCE 1984</small>
        </span>
      </a>
      <p>Thoughtful framing for the things worth keeping.</p>
    </div>
    <div>
      <h3>Visit the shop</h3>
      <p>2232 Bardstown Road<br>Louisville, KY 40205</p>
      <a href="tel:+15024540123">(502) 454-0123</a>
    </div>
    <div>
      <h3>Explore</h3>
      <a href="designer.html">Frame Designer</a>
      <a href="designs.html">My Designs</a>
      <a href="services.html">What We Frame</a>
      <a href="visit.html">About & Visit</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© <span id="year"></span> Franklin Custom Frames · Louisville, Kentucky</span>
    <span>Concept design prepared by Pooya Ai Agency. Not the official Franklin Custom Frames website.</span>
  </div>
</footer>`;

const formatShopTime = minutes => {
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const suffix = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`;
};

const pages = {
  home: () => `
<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow light">LOUISVILLE, KENTUCKY · FAMILY-OWNED SINCE 1984</span>
    <h1>Give the things you love <em>a place to belong.</em></h1>
    <p>Custom framing, thoughtful details and personal service. Work directly with Frank and Kathy to find the right frame for what matters to you.</p>
    <div class="hero-actions">
      <a class="button button-gold" href="designer.html">Explore the frame designer ↗</a>
      <a class="text-link light-link" href="services.html">Discover what we frame</a>
    </div>
    <div class="hero-note">
      <span class="status-dot"></span>
      <span id="open-status">Checking shop hours…</span>
    </div>
  </div>
  <div class="hero-art">
    <canvas id="home-frame-canvas" aria-label="Interactive example of a framed artwork"></canvas>
    <div class="hero-art-shade"></div>
    <div class="hero-art-caption">THE ART OF KEEPING</div>
    <div class="home-frame-controls" aria-label="Choose a frame finish">
      <button type="button" data-home-frame="walnut" class="is-selected" aria-pressed="true">Walnut</button>
      <button type="button" data-home-frame="antique-gold" aria-pressed="false">Gold</button>
      <button type="button" data-home-frame="ebony" aria-pressed="false">Ebony</button>
    </div>
    <span class="hero-art-index">FRAME IDEAS · EXAMPLE ONLY</span>
  </div>
  <div class="hero-index">01 — MADE TO MEAN MORE</div>
</section>

<section class="section-pad intro-section">
  <div class="section-kicker">01 / THE FRANKLIN DIFFERENCE</div>
  <div class="intro-grid">
    <h2>Some things deserve <em>more than ordinary.</em></h2>
    <div>
      <p class="lead">A family keepsake. A favorite print. A piece of history. The right frame helps tell its story.</p>
      <p>Since 1984, Franklin Custom Frames has helped Louisville customers find thoughtful ways to preserve and display the things they treasure. With more than 1,000 frame samples in the shop, there is room to find a look that feels just right.</p>
      <a class="under-link" href="visit.html">Meet us and plan a visit →</a>
    </div>
  </div>
</section>

<section class="editorial-gallery section-pad">
  <div class="editorial-copy">
    <span class="eyebrow">THE FINISH MATTERS</span>
    <h2>Let the details <em>tell the story.</em></h2>
    <p>From a clean gallery wall to an ornate profile, the right frame gives artwork a thoughtful setting. Explore these visual references as inspiration—not as photographs of Franklin customer projects.</p>
    <a class="under-link" href="designer.html">Explore frame combinations →</a>
  </div>
  <div class="editorial-images">
    <figure>
      <img src="./assets/images/framed-art-living-room.webp" alt="Framed artwork displayed above a fireplace in a refined living room">
      <figcaption>ART IN THE HOME · INSPIRATION</figcaption>
    </figure>
    <figure>
      <img src="./assets/images/portrait-gallery-display.webp" alt="A gallery wall with portraits in decorative frames">
      <figcaption>FRAME DETAILS · INSPIRATION</figcaption>
    </figure>
  </div>
</section>

<section class="process-section section-pad">
  <div class="section-heading">
    <div>
      <span class="eyebrow">A PERSONAL PROCESS</span>
      <h2>Made around <em>your piece.</em></h2>
    </div>
    <p>Good framing starts with a conversation. Bring your piece in and explore the possibilities with Frank and Kathy.</p>
  </div>
  <div class="process-grid">
    <article><span>01</span><h3>Design</h3><p>Explore a frame and mat combination with the online designer.</p></article>
    <article><span>02</span><h3>Print the sheet</h3><p>Bring your design and example measurements to the shop.</p></article>
    <article><span>03</span><h3>Visit Frank & Kathy</h3><p>Review your piece and confirm the right framing approach together.</p></article>
  </div>
</section>

<section class="feature-band">
  <div>
    <span class="eyebrow light">A LOUISVILLE FAMILY BUSINESS</span>
    <h2>Personal attention. <em>Since 1984.</em></h2>
    <p>Work directly with Frank and Kathy, the people behind the shop.</p>
    <a class="button button-outline" href="visit.html">Get to know the shop</a>
  </div>
  <div class="feature-stats">
    <div><strong>1984</strong><span>Established</span></div>
    <div><strong>1,000+</strong><span>Frame samples in shop</span></div>
  </div>
</section>

<section class="closing-cta section-pad">
  <span class="eyebrow">YOUR IDEA, YOUR FRAME</span>
  <h2>Ready to see the <em>possibilities?</em></h2>
  <p>Start exploring frame combinations, then bring your piece to the shop for personal guidance.</p>
  <a class="button button-dark" href="designer.html">Open the frame designer ↗</a>
</section>`,

  designer: () => `
<section class="page-hero">
  <span class="eyebrow light">MAKE IT PERSONAL</span>
  <h1>Frame <em>Designer</em></h1>
  <p>Build a considered starting point for your artwork. Confirm all final measurements and materials in the shop.</p>
</section>

<section class="designer-layout section-pad">
  <div class="designer-controls">
    <div class="step-title">
      <span>01</span>
      <div><h2>Your picture</h2><p>Choose a sample or upload a photo from your device.</p></div>
    </div>

    <div class="sample-row">
      <button class="sample-choice selected" data-sample="one">Sample 01</button>
      <button class="sample-choice" data-sample="two">Sample 02</button>
      <button class="sample-choice" data-sample="three">Sample 03</button>
    </div>

    <label class="upload-control" for="photo-upload">
      Upload your picture
      <input type="file" id="photo-upload" accept="image/jpeg,image/png,image/webp">
    </label>
    <p class="privacy-note">Your photo stays on your device. JPG, PNG or WebP · up to 15 MB.</p>

    <div class="control-pair">
      <label>Picture width (in)<input id="photo-width" type="number" min="4" max="40" step=".25" value="16"></label>
      <label>Picture height (in)<input id="photo-height" type="number" min="4" max="40" step=".25" value="20"></label>
    </div>

    <div class="quick-sizes">
      <span>Quick sizes</span>
      ${['8x10', '11x14', '16x20', '24x36'].map(size =>
        `<button data-size="${size}">${size.replace('x', ' × ')}</button>`
      ).join('')}
    </div>

    <label class="field-label" for="frame-choice">Frame style</label>
    <select id="frame-choice">
      ${FRAMES.map(frame => `<option value="${frame.id}">${frame.name}</option>`).join('')}
    </select>

    <label class="field-label" for="mat-choice">Mat option</label>
    <select id="mat-choice">
      <option value="none">No mat</option>
      <option value="single" selected>Single mat</option>
      <option value="double">Double mat</option>
    </select>

    <label class="field-label" for="mat-width">Mat width (inches)</label>
    <input id="mat-width" type="number" min="1" max="4" step=".25" value="2.5">

    <label class="field-label" for="mat-color">Mat color</label>
    <select id="mat-color">
      ${Array.from({ length: 10 }, (_, i) =>
        `<option value="${MATS[i * 2 + 1]}">${MATS[i * 2]}</option>`
      ).join('')}
    </select>

    <label class="field-label" for="wall-choice">Wall color</label>
    <select id="wall-choice">
      ${WALLS.map(wall => `<option value="${wall.color}">${wall.name}</option>`).join('')}
    </select>

    <label class="field-label" for="design-name">Design name</label>
    <input id="design-name" type="text" maxlength="80" value="My frame design">

    <div class="designer-actions">
      <button class="button button-dark" id="save-design">Save design</button>
      <button class="button button-outline-dark" id="undo-design" disabled>Undo</button>
      <button class="button button-outline-dark" id="redo-design" disabled>Redo</button>
    </div>
    <p id="designer-message" class="form-message" aria-live="polite"></p>
  </div>

  <div class="preview-column">
    <div class="preview-label"><span>LIVE PREVIEW</span><span>EXAMPLE ONLY</span></div>
    <div class="canvas-wrap">
      <canvas id="frame-canvas" aria-label="Live frame preview. Use arrow keys to reposition your uploaded photo." tabindex="0"></canvas>
      <p class="canvas-hint">Drag your photo to adjust the crop · Arrow keys also work</p>
    </div>

    <div class="measurement-card">
      <h3>Your design</h3>
      <p id="measurement-summary">16 × 20 in picture · Single mat · Classic walnut frame</p>
      <div class="measurement-grid">
        <div><span>Glass size</span><strong id="glass-size">21 × 25 in</strong></div>
        <div><span>Outside size</span><strong id="outside-size">23 1/2 × 27 1/2 in</strong></div>
        <div><span>Frame wood length</span><strong id="wood-length">102 in</strong></div>
      </div>
      <small>Example only – the shop will measure your picture.</small>
    </div>

    <p class="sample-disclaimer">Example frames. Over 1,000 real samples are waiting in the shop.</p>

    <div class="export-actions">
      <button class="button button-outline-dark" id="download-design">Download PNG</button>
      <button class="button button-outline-dark" id="share-design">Copy share link</button>
      <button class="button button-outline-dark" id="print-sheet">Print design sheet</button>
    </div>
  </div>
</section>`,

  designs: () => `
<section class="page-hero">
  <span class="eyebrow light">YOUR IDEAS, KEPT CLOSE</span>
  <h1>My <em>Designs</em></h1>
  <p>Your saved designs stay in this browser on this device. Photos are never uploaded.</p>
</section>
<section class="section-pad saved-section">
  <div class="section-heading">
    <div><span class="eyebrow">YOUR COLLECTION</span><h2>Ideas worth <em>returning to.</em></h2></div>
    <a class="button button-dark" href="designer.html">Create a design ↗</a>
  </div>
  <div id="saved-designs" class="saved-grid"><p>Loading your saved designs…</p></div>
</section>`,

  services: () => `
<section class="page-hero">
  <span class="eyebrow light">MADE TO HOLD MEANING</span>
  <h1>What We <em>Frame</em></h1>
  <p>From a favorite print to an object with a story, thoughtful framing gives meaningful pieces a place to belong.</p>
</section>

<section class="section-pad services-section">
  <div class="service-grid">
    <article><span class="service-number">01</span><div class="service-art"><img src="./assets/images/gallery-wall-prints.webp" alt="A carefully arranged gallery wall of framed prints"><span>INSPIRATION · NOT CLIENT WORK</span></div><h3>Prints & posters</h3><p>Give favorite prints, posters and works on paper a considered finish.</p></article>
    <article><span class="service-number">02</span><div class="service-art"><img src="./assets/images/fine-art-gallery-wall.webp" alt="Paintings displayed in a fine-art gallery"><span>INSPIRATION · NOT CLIENT WORK</span></div><h3>Oil paintings</h3><p>Frame paintings with materials and details selected for the piece.</p></article>
    <article><span class="service-number">03</span><div class="service-art"><img src="./assets/images/framed-heirloom-embroidery.webp" alt="Decorative needlework preserved in a wooden frame"><span>INSPIRATION · NOT CLIENT WORK</span></div><h3>Family heirlooms</h3><p>Preserve treasured photographs, documents and keepsakes.</p></article>
    <article><span class="service-number">04</span><div class="service-art"><img src="./assets/images/medal-shadowbox-inspiration.webp" alt="Military medals arranged in a framed shadow box"><span>INSPIRATION · NOT CLIENT WORK</span></div><h3>Shadow boxes</h3><p>Display baby clothes, military and police medals, and sports memorabilia.</p></article>
    <article><span class="service-number">05</span><div class="service-art"><img src="./assets/images/framing-workshop-inspiration.webp" alt="A craftsperson carefully preparing a custom frame in a workshop"><span>WORKSHOP INSPIRATION · NOT FRANKLIN</span></div><h3>Unusual projects</h3><p>Distinctive past project types include car axles and helicopter props.</p></article>
    <article><span class="service-number">06</span><div class="service-art"><img src="./assets/images/ornate-gold-frame-detail.webp" alt="Close detail of an ornate gold decorative frame"><span>FRAME DETAIL · INSPIRATION</span></div><h3>Mirrors</h3><p>Custom mirror framing for personal and commercial accounts.</p></article>
    <article><span class="service-number">07</span><div class="service-art"><img src="./assets/images/framing-workshop-inspiration.webp" alt="Workshop tools and a custom wood frame"><span>UNUSUAL OBJECT · INSPIRATION</span></div><h3>Car axles</h3><p>Oversized automotive keepsakes can be presented as a custom display piece.</p></article>
    <article><span class="service-number">08</span><div class="service-art"><img src="./assets/images/framing-workshop-inspiration.webp" alt="Workshop inspiration for a custom helicopter propeller display"><span>UNUSUAL OBJECT · INSPIRATION</span></div><h3>Helicopter props</h3><p>Distinctive aviation memorabilia deserves a purpose-built display.</p></article>
    <article><span class="service-number">09</span><div class="service-art"><img src="./assets/images/framed-heirloom-embroidery.webp" alt="Textile keepsake displayed in a frame"><span>HEIRLOOM INSPIRATION</span></div><h3>Baby clothes</h3><p>Preserve a meaningful first outfit or other small clothing keepsakes.</p></article>
    <article><span class="service-number">10</span><div class="service-art"><img src="./assets/images/medal-shadowbox-inspiration.webp" alt="Medals arranged in a shadow box"><span>SHADOW BOX INSPIRATION</span></div><h3>Medals</h3><p>Display military, service and personal achievement medals with care.</p></article>
    <article><span class="service-number">11</span><div class="service-art"><img src="./assets/images/medal-shadowbox-inspiration.webp" alt="Sports memorabilia arranged for a framed display"><span>SPORTS MEMORABILIA INSPIRATION</span></div><h3>Sports memorabilia</h3><p>Give keepsakes from teams, games and sporting milestones a dedicated display.</p></article>
  </div>

  <div class="service-list">
    <h2>Additional services</h2>
    <ul>
      <li>Replacing broken glass</li>
      <li>Shrink-wrap</li>
      <li>Dry-mounting</li>
      <li>Museum-quality materials</li>
      <li>Commercial and personal accounts</li>
    </ul>
  </div>

  <div class="review-note">
    <span class="eyebrow">CUSTOMER STORIES</span>
    <div class="review-cards">
      <article>[Real customer review – confirm with client]</article>
      <article>[Real customer review – confirm with client]</article>
      <article>[Real customer review – confirm with client]</article>
    </div>
  </div>

  <p class="photo-disclaimer">All photographs on this page are illustrative references only. They are not Franklin Custom Frames projects, customer work or photographs of the shop. Finished-work photography: [Photo of finished work – ask client].</p>
</section>`,

  visit: () => `
<section class="page-hero">
  <span class="eyebrow light">COME SEE THE POSSIBILITIES</span>
  <h1>About <em>& Visit</em></h1>
  <p>A neighborhood framing shop with a personal approach, serving Louisville since 1984.</p>
</section>

<section class="section-pad story-section">
  <div><span class="eyebrow">OUR STORY</span><h2>Local roots. <em>Personal attention.</em></h2></div>
  <div>
    <p class="lead">Franklin Custom Frames was established in 1984 and is one of Louisville's oldest family-owned custom frame shops.</p>
    <p>Customers work directly with owners Frank and Kathy. Visit the shop to explore more than 1,000 frame samples and discuss framing for artwork, keepsakes and special objects.</p>
    <div class="client-photo-placeholder">[Photo of Frank and Kathy – ask client]</div>
  </div>
</section>

<section class="visit-section">
  <div class="visit-info">
    <span class="eyebrow light">FIND THE SHOP</span>
    <h2>We'd love to <em>see you.</em></h2>
    <p>2232 Bardstown Road<br>Louisville, KY 40205</p>
    <a class="phone-link" href="tel:+15024540123">(502) 454-0123</a>
    <a class="button button-gold" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=2232+Bardstown+Road+Louisville+KY+40205">Get directions ↗</a>
  </div>

  <div class="hours-panel">
    <span class="eyebrow">SHOP HOURS</span>
    <h3>Plan your visit</h3>
    <div class="hours-list">
      ${SHOP_HOURS.map(([day, start, end]) => `
        <div data-day="${day}">
          <span>${day}</span>
          <strong>${start === null ? 'Closed' : `${formatShopTime(start)} – ${formatShopTime(end)}`}</strong>
        </div>
      `).join('')}
    </div>
    <p class="hours-note">Holiday hours: [Confirm with client]. Parking details: [Confirm with client].</p>
    <p id="visit-status" class="visit-status" aria-live="polite"></p>
  </div>
</section>

<section class="map-section">
  <div>
    <span class="eyebrow">FIND YOUR WAY</span>
    <h2>Visit us on <em>Bardstown Road.</em></h2>
    <p>2232 Bardstown Road, Louisville, KY 40205</p>
    <a class="under-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=2232+Bardstown+Road+Louisville+KY+40205">Open directions in Google Maps ↗</a>
  </div>
  <div class="map-panel">
    <iframe title="Map showing 2232 Bardstown Road, Louisville, Kentucky" loading="lazy" src="https://www.google.com/maps?q=2232+Bardstown+Road+Louisville+KY+40205&output=embed"></iframe>
    <small>Map is unavailable offline. Use the address above for directions.</small>
  </div>
</section>

<section class="section-pad contact-section">
  <div>
    <span class="eyebrow">A QUICK QUESTION?</span>
    <h2>Get in <em>touch.</em></h2>
    <p>This browser-only concept form validates your message locally. Nothing is sent.</p>
  </div>
  <form id="contact-form" class="contact-form">
    <label for="contact-name">Your name</label>
    <input id="contact-name" name="name" required maxlength="80">
    <label for="contact-phone">Phone number</label>
    <input id="contact-phone" name="phone" inputmode="tel" placeholder="10-digit US phone number" required>
    <label for="contact-message">How can we help?</label>
    <textarea id="contact-message" name="message" rows="4" required maxlength="1000"></textarea>
    <button class="button button-dark" type="submit">Prepare message</button>
    <p id="contact-result" aria-live="polite"></p>
  </form>
</section>`,

  'not-found': () => `
<section class="not-found section-pad">
  <div class="empty-frame large"></div>
  <span class="eyebrow">404 / PAGE NOT FOUND</span>
  <h1>This frame is <em>empty.</em></h1>
  <p>The page you're looking for may have moved.</p>
  <div>
    <a class="button button-dark" href="index.html">Back to home</a>
    <a class="button button-outline-dark" href="designer.html">Open frame designer</a>
  </div>
</section>`
};


document.querySelector('#app').innerHTML =
  header() + `<main id="main">${(pages[page] || pages['not-found'])()}</main>` + footer();

document.querySelector('#year').textContent = new Date().getFullYear();

/* Navigation */
const menu = document.querySelector('.menu-toggle');
const navEl = document.querySelector('.main-nav');

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navEl.classList.toggle('is-open', open);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navEl.classList.contains('is-open')) {
    navEl.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

/* Shop status */
const status = getShopStatus();

['open-status', 'header-status', 'visit-status'].forEach(id => {
  const element = document.getElementById(id);
  if (element) element.textContent = status;
});

const localDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Kentucky/Louisville',
  weekday: 'long'
}).format(new Date());

document.querySelector(`[data-day="${localDay}"]`)?.classList.add('today');

/* Home-page frame preview: rendered with the same drawing engine as the designer. */
const homeCanvas = document.querySelector('#home-frame-canvas');
if (homeCanvas) {
  const homeState = {
    width: 16, height: 20, frameWidth: 1.25, mat: 'single',
    matWidth: 2.5, matColor: '#F3EEE4', mat2: '#B8892B',
    wall: '#D9D1C5', sample: 'one', frame: 'walnut',
    frameColor: '#6B4226', frameEdge: '#A77A50'
  };
  const renderHomeFrame = () => drawFrame(homeCanvas, homeState);
  document.querySelectorAll('[data-home-frame]').forEach(button => {
    button.addEventListener('click', () => {
      const selected = FRAMES.find(item => item.id === button.dataset.homeFrame) || FRAMES[0];
      homeState.frame = selected.id;
      homeState.frameColor = selected.color;
      homeState.frameEdge = selected.edge;
      document.querySelectorAll('[data-home-frame]').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderHomeFrame();
    });
  });
  renderHomeFrame();
  if ('ResizeObserver' in window) {
    const homeObserver = new ResizeObserver(renderHomeFrame);
    homeObserver.observe(homeCanvas.parentElement);
  }
}


/* Frame designer */
let state = {
  width: 16,
  height: 20,
  frame: 'walnut',
  frameColor: '#6B4226',
  frameWidth: 0.75,
  frameEdge: '#A77A50',
  mat: 'single',
  matWidth: 2.5,
  matColor: '#F3EEE4',
  mat2: '#B8892B',
  wall: '#D9D1C5',
  image: null,
  photoBlob: null,
  offsetX: 0,
  offsetY: 0
};

let history = [];
let future = [];

const canvas = document.querySelector('#frame-canvas');

function snapshot() {
  return { ...state };
}

function draw() {
  if (!canvas) return;

  try {
    const frame = FRAMES.find(item => item.id === state.frame) || FRAMES[0];

    const calc = calculateFrameSize({
      photoWidth: state.width,
      photoHeight: state.height,
      matWidth: state.matWidth,
      mat: state.mat,
      frameWidth: state.frameWidth
    });

    drawFrame(canvas, state);

    document.querySelector('#measurement-summary').textContent =
      `${state.width} × ${state.height} in picture · ${state.mat === 'none' ? 'No mat' : state.mat + ' mat'} · ${frame.name}`;

    document.querySelector('#glass-size').textContent =
      `${formatInches(calc.glassWidth)} × ${formatInches(calc.glassHeight)}`;

    document.querySelector('#outside-size').textContent =
      `${formatInches(calc.outsideWidth)} × ${formatInches(calc.outsideHeight)}`;

    document.querySelector('#wood-length').textContent =
      formatInches(calc.woodLength);

    document.querySelector('#undo-design').disabled = !history.length;
    document.querySelector('#redo-design').disabled = !future.length;

  } catch (error) {
    const message = document.querySelector('#designer-message');
    if (message) message.textContent = error.message || 'Unable to update the preview.';
  }
}

function syncControlsFromState() {
  const values = {
    '#photo-width': state.width,
    '#photo-height': state.height,
    '#frame-choice': state.frame,
    '#mat-choice': state.mat,
    '#mat-width': state.matWidth,
    '#mat-color': state.matColor,
    '#wall-choice': state.wall
  };
  Object.entries(values).forEach(([selector, value]) => {
    const control = document.querySelector(selector);
    if (control) control.value = value;
  });
}

function change(patch) {
  history.push(snapshot());

  if (history.length > 25) history.shift();

  future = [];
  Object.assign(state, patch);
  draw();
}

function readControls() {
  const frame = FRAMES.find(
    item => item.id === document.querySelector('#frame-choice').value
  ) || FRAMES[0];

  const patch = {
    width: Number(document.querySelector('#photo-width').value),
    height: Number(document.querySelector('#photo-height').value),
    frame: frame.id,
    frameWidth: frame.width,
    frameEdge: frame.edge,
    frameColor: frame.color,
    mat: document.querySelector('#mat-choice').value,
    matWidth: Number(document.querySelector('#mat-width').value),
    matColor: document.querySelector('#mat-color').value,
    wall: document.querySelector('#wall-choice').value
  };

  calculateFrameSize({
    photoWidth: patch.width,
    photoHeight: patch.height,
    matWidth: patch.matWidth,
    mat: patch.mat,
    frameWidth: patch.frameWidth
  });

  change(patch);
}

if (canvas) {
  const frameSelect = document.querySelector('#frame-choice');
  const message = document.querySelector('#designer-message');

  frameSelect.value = FRAMES.some(item => item.id === 'walnut')
    ? 'walnut'
    : FRAMES[0].id;

  const showError = error => {
    message.textContent = error.message || 'Please check your settings.';
  };

  document.querySelectorAll(
    '.designer-controls select, .designer-controls input[type="number"]'
  ).forEach(element => {
    element.addEventListener('change', () => {
      try {
        readControls();
        message.textContent = '';
      } catch (error) {
        showError(error);
      }
    });
  });

  document.querySelectorAll('[data-size]').forEach(button => {
    button.addEventListener('click', () => {
      const [width, height] = button.dataset.size.split('x').map(Number);

      document.querySelector('#photo-width').value = width;
      document.querySelector('#photo-height').value = height;

      try {
        readControls();
        message.textContent = '';
      } catch (error) {
        showError(error);
      }
    });
  });

  document.querySelectorAll('[data-sample]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-sample]').forEach(item => {
        item.classList.toggle('selected', item === button);
      });

      change({
        image: null,
        photoBlob: null,
        offsetX: 0,
        offsetY: 0,
        sample: button.dataset.sample
      });

      message.textContent = '';
    });
  });

  const uploadInput = document.querySelector('#photo-upload');
  const uploadLabel = document.querySelector('.upload-control');

  const loadPhoto = file => {
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type) || file.size > 15 * 1024 * 1024) {
      message.textContent = 'Choose a JPG, PNG or WebP image no larger than 15 MB.';
      uploadInput.value = '';
      return;
    }

    const img = new Image();
    const sourceUrl = URL.createObjectURL(file);

    img.onload = () => {
      const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
      const tempCanvas = document.createElement('canvas');

      tempCanvas.width = Math.round(img.width * scale);
      tempCanvas.height = Math.round(img.height * scale);

      const context = tempCanvas.getContext('2d');

      if (!context) {
        URL.revokeObjectURL(sourceUrl);
        message.textContent = 'Your browser could not prepare this image.';
        return;
      }

      context.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);

      tempCanvas.toBlob(blob => {
        URL.revokeObjectURL(sourceUrl);

        if (!blob) {
          message.textContent = 'This image could not be prepared. Please try another file.';
          return;
        }

        const localImage = new Image();
        const previewUrl = URL.createObjectURL(blob);

        localImage.onload = () => {
          change({
            image: localImage,
            photoBlob: blob,
            sample: 'upload',
            offsetX: 0,
            offsetY: 0
          });

          message.textContent = 'Your photo is ready. It stays on this device.';
          URL.revokeObjectURL(previewUrl);
        };

        localImage.onerror = () => {
          URL.revokeObjectURL(previewUrl);
          message.textContent = 'This image could not be opened.';
        };

        localImage.src = previewUrl;
      }, 'image/webp', 0.88);
    };

    img.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      message.textContent = 'This image could not be opened. Please choose another file.';
    };

    img.src = sourceUrl;
  };

  uploadInput.addEventListener('change', event => {
    loadPhoto(event.target.files?.[0]);
  });

  ['dragenter', 'dragover'].forEach(type => {
    uploadLabel.addEventListener(type, event => {
      event.preventDefault();
      uploadLabel.classList.add('is-dragging');
    });
  });

  ['dragleave', 'drop'].forEach(type => {
    uploadLabel.addEventListener(type, event => {
      event.preventDefault();
      uploadLabel.classList.remove('is-dragging');
    });
  });

  uploadLabel.addEventListener('drop', event => {
    loadPhoto(event.dataTransfer?.files?.[0]);
  });

  /* Undo and redo */
  document.querySelector('#undo-design').onclick = () => {
    if (!history.length) return;

    future.push(snapshot());
    state = history.pop();
    syncControlsFromState();
    draw();
  };

  document.querySelector('#redo-design').onclick = () => {
    if (!future.length) return;

    history.push(snapshot());
    state = future.pop();
    syncControlsFromState();
    draw();
  };

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();

      const button = event.shiftKey
        ? document.querySelector('#redo-design')
        : document.querySelector('#undo-design');

      button.click();
    }
  });

  /* Move uploaded photo */
  let drag = null;

  canvas.addEventListener('pointerdown', event => {
    if (!state.image) return;

    drag = {
      x: event.clientX,
      y: event.clientY,
      ox: state.offsetX,
      oy: state.offsetY
    };

    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener('pointermove', event => {
    if (!drag || !state.image) return;

    const dimensions = calculateFrameSize({
      photoWidth: state.width,
      photoHeight: state.height,
      matWidth: state.matWidth,
      mat: state.mat,
      frameWidth: state.frameWidth
    });

    const previewScale = Math.min(
      canvas.clientWidth * 0.68 / dimensions.outsideWidth,
      canvas.clientHeight * 0.72 / dimensions.outsideHeight
    );

    const scaleX = state.image.naturalWidth /
      Math.max(1, state.width * previewScale);

    const scaleY = state.image.naturalHeight /
      Math.max(1, state.height * previewScale);

    state.offsetX = drag.ox - (event.clientX - drag.x) * scaleX;
    state.offsetY = drag.oy - (event.clientY - drag.y) * scaleY;

    draw();
  });

  const finishDrag = () => {
    if (!drag) return;

    history.push({
      ...snapshot(),
      offsetX: drag.ox,
      offsetY: drag.oy
    });

    if (history.length > 25) history.shift();

    future = [];
    drag = null;
    draw();
  };

  canvas.addEventListener('pointerup', finishDrag);
  canvas.addEventListener('pointercancel', finishDrag);

  canvas.addEventListener('keydown', event => {
    if (!state.image) return;

    const movements = {
      ArrowLeft: [12, 0],
      ArrowRight: [-12, 0],
      ArrowUp: [0, 12],
      ArrowDown: [0, -12]
    };

    if (!movements[event.key]) return;

    event.preventDefault();

    const [x, y] = movements[event.key];

    change({
      offsetX: state.offsetX + x,
      offsetY: state.offsetY + y
    });
  });

  draw();

  /* Load a saved design */
  const loadId = new URLSearchParams(location.search).get('load');

  if (loadId) {
    getDesigns().then(items => {
      const item = items.find(entry => entry.id === loadId);

      if (!item) {
        message.textContent = 'The saved design could not be found.';
        return;
      }

      Object.assign(state, item.settings || {});

      if (item.photo) {
        state.photoBlob = item.photo;

        const image = new Image();
        const photoUrl = URL.createObjectURL(item.photo);

        image.onload = () => {
          state.image = image;
          URL.revokeObjectURL(photoUrl);
          draw();
        };

        image.onerror = () => {
          URL.revokeObjectURL(photoUrl);
          message.textContent = 'The saved photo could not be loaded.';
        };

        image.src = photoUrl;
      }

      document.querySelector('#design-name').value =
        item.name || 'My frame design';

      document.querySelector('#photo-width').value = state.width;
      document.querySelector('#photo-height').value = state.height;
      document.querySelector('#frame-choice').value = state.frame;
      document.querySelector('#mat-choice').value = state.mat;
      document.querySelector('#mat-width').value = state.matWidth;
      document.querySelector('#mat-color').value = state.matColor;
      document.querySelector('#wall-choice').value = state.wall;

      draw();
    }).catch(() => {
      message.textContent = 'Could not load this saved design.';
    });
  }

  /* Save design */
  document.querySelector('#save-design').onclick = async () => {
    try {
      const name =
        document.querySelector('#design-name').value.trim() || 'My frame design';

      const item = {
        id: crypto.randomUUID(),
        name,
        updated: Date.now(),
        settings: {
          ...state,
          image: null,
          photoBlob: null
        },
        preview: canvas.toDataURL('image/png'),
        photo: state.photoBlob || null
      };

      await saveDesign(item);
      message.textContent = 'Design saved on this device.';

    } catch (error) {
      message.textContent =
        'Could not save this design. Please check browser storage settings.';
    }
  };

  /* Download PNG */
  document.querySelector('#download-design').onclick = () => {
    try {
      const exportCanvas = document.createElement('canvas');

      Object.defineProperty(exportCanvas, 'clientWidth', { value: 1600 });
      Object.defineProperty(exportCanvas, 'clientHeight', { value: 1200 });

      drawFrame(exportCanvas, state);

      const link = document.createElement('a');
      link.download = 'franklin-frame-design.png';
      link.href = exportCanvas.toDataURL('image/png');
      link.click();

    } catch (error) {
      message.textContent = 'The design image could not be downloaded.';
    }
  };

  /* Share design */
  document.querySelector('#share-design').onclick = async () => {
    const query = new URLSearchParams({
      size: `${state.width}x${state.height}`,
      frame: state.frame,
      mat: state.mat,
      matwidth: String(state.matWidth),
      matcolor: state.matColor,
      wall: state.wall
    });

    const url = `${location.origin}${location.pathname}?${query}`;

    try {
      await navigator.clipboard.writeText(url);
      message.textContent =
        'Share link copied. The recipient will see a sample image, not your private photo.';
    } catch {
      message.textContent = url;
    }
  };

  /* Print design sheet */
  document.querySelector('#print-sheet').onclick = () => {
    try {
      const calc = calculateFrameSize({
        photoWidth: state.width,
        photoHeight: state.height,
        matWidth: state.matWidth,
        mat: state.mat,
        frameWidth: state.frameWidth
      });

      const exportCanvas = document.createElement('canvas');

      Object.defineProperty(exportCanvas, 'clientWidth', { value: 1600 });
      Object.defineProperty(exportCanvas, 'clientHeight', { value: 1200 });

      drawFrame(exportCanvas, state);

      const printWindow = window.open('', '_blank');

      if (!printWindow) {
        message.textContent =
          'Allow the print window in your browser to print this design sheet.';
        return;
      }

      printWindow.document.write(`
        <title>Franklin design sheet</title>
        <style>
          body{font:16px Arial;padding:35px;color:#222}
          h1{font:36px Georgia;color:#7A1F2B}
          img{width:520px;max-width:100%}
          p{line-height:1.7}
        </style>
        <h1>Franklin Custom Frames</h1>
        <img src="${exportCanvas.toDataURL('image/png')}">
        <h2>Bring this sheet to the shop</h2>
        <p>
          Picture: ${state.width} × ${state.height} in<br>
          Glass: ${formatInches(calc.glassWidth)} × ${formatInches(calc.glassHeight)}<br>
          Outside: ${formatInches(calc.outsideWidth)} × ${formatInches(calc.outsideHeight)}<br>
          Frame wood: ${formatInches(calc.woodLength)}
        </p>
        <p>2232 Bardstown Road, Louisville, KY 40205 · (502) 454-0123</p>
        <p>Tuesday–Thursday 10:00 am–5:30 pm · Friday 10:00 am–3:00 pm · Saturday 10:00 am–2:00 pm</p>
        <script>window.onload=()=>window.print()<\/script>
      `);

      printWindow.document.close();

    } catch (error) {
      message.textContent = 'The design sheet could not be prepared for printing.';
    }
  };

  /* Apply shared design settings */
  const params = new URLSearchParams(location.search);

  if (params.has('size')) {
    try {
      const shared = parseShareParams(location.search);
      Object.assign(state, shared);

      const selectedFrame =
        FRAMES.find(item => item.id === state.frame) || FRAMES[0];

      state.frameWidth = selectedFrame.width;
      state.frameEdge = selectedFrame.edge;
      state.frameColor = selectedFrame.color;

      frameSelect.value = state.frame;
      document.querySelector('#photo-width').value = state.width;
      document.querySelector('#photo-height').value = state.height;
      document.querySelector('#mat-choice').value = state.mat;
      document.querySelector('#mat-width').value = state.matWidth;
      document.querySelector('#mat-color').value = state.matColor;
      document.querySelector('#wall-choice').value = state.wall;

      draw();

    } catch (error) {
      message.textContent = 'This shared design link is invalid.';
    }
  }
}

/* Saved designs page */
if (page === 'designs') {
  const root = document.querySelector('#saved-designs');

  let removed = null;
  let undoTimer;

  async function render() {
    const items = await getDesigns();

    if (!items.length) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="empty-frame"></div>
          <h3>Your collection starts here.</h3>
          <p>Save a frame design to find it here whenever you return.</p>
          <a class="button button-dark" href="designer.html">Create your first design</a>
        </div>`;
      return;
    }

    root.innerHTML = items.map(item => `
      <article class="saved-card">
        <img
          src="${String(item.preview || '').startsWith('data:image/png;base64,') ? item.preview : ''}"
          alt="Preview of ${escapeHTML(item.name)}"
        >
        <div>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${new Date(item.updated).toLocaleDateString()}</p>
          <div class="saved-actions">
            <button data-open="${escapeHTML(item.id)}">Open</button>
            <button data-rename="${escapeHTML(item.id)}">Rename</button>
            <button data-copy="${escapeHTML(item.id)}">Copy</button>
            <button data-delete="${escapeHTML(item.id)}">Delete</button>
            <label><input type="checkbox" data-compare="${escapeHTML(item.id)}"> Compare</label>
          </div>
        </div>
      </article>
    `).join('') + `
      <div id="compare-output" class="compare-output" aria-live="polite"></div>`;

    root.querySelectorAll('[data-open]').forEach(button => {
      button.onclick = () => {
        location.href = `designer.html?load=${encodeURIComponent(button.dataset.open)}`;
      };
    });

    root.querySelectorAll('[data-rename]').forEach(button => {
      button.onclick = () => {
        const card = button.closest('.saved-card');
        const title = card.querySelector('h3');
        const input = document.createElement('input');

        input.type = 'text';
        input.maxLength = 80;
        input.value = title.textContent;
        input.setAttribute('aria-label', 'New design name');

        title.replaceWith(input);
        button.textContent = 'Save name';

        button.onclick = async () => {
          try {
            const item = items.find(entry => entry.id === button.dataset.rename);

            if (!item) return;

            item.name = input.value.trim().slice(0, 80) || item.name;
            item.updated = Date.now();

            await saveDesign(item);
            await render();

          } catch {
            button.textContent = 'Could not save';
          }
        };
      };
    });

    root.querySelectorAll('[data-copy]').forEach(button => {
      button.onclick = async () => {
        try {
          const item = items.find(entry => entry.id === button.dataset.copy);

          if (!item) return;

          await saveDesign({
            ...item,
            id: crypto.randomUUID(),
            name: (item.name + ' — Copy').slice(0, 80),
            updated: Date.now()
          });

          await render();

        } catch {
          button.textContent = 'Copy failed';
        }
      };
    });

    root.querySelectorAll('[data-delete]').forEach(button => {
      button.onclick = async () => {
        try {
          const item = items.find(entry => entry.id === button.dataset.delete);

          if (!item) return;

          removed = item;
          await deleteDesign(item.id);
          await render();

          const message = document.createElement('div');
          message.className = 'undo-toast';
          message.innerHTML = 'Design deleted. <button>Undo</button>';

          root.append(message);

          message.querySelector('button').onclick = async () => {
            clearTimeout(undoTimer);

            if (removed) {
              await saveDesign(removed);
              removed = null;
            }

            message.remove();
            await render();
          };

          undoTimer = setTimeout(() => message.remove(), 6000);

        } catch {
          button.textContent = 'Delete failed';
        }
      };
    });

    root.querySelectorAll('[data-compare]').forEach(checkbox => {
      checkbox.onchange = () => {
        const checked = [...root.querySelectorAll('[data-compare]:checked')];

        if (checked.length > 2) {
          checkbox.checked = false;
          return;
        }

        const chosen = checked
          .map(element => items.find(item => item.id === element.dataset.compare))
          .filter(Boolean);

        const output = root.querySelector('#compare-output');

        output.innerHTML = chosen.length
          ? chosen.map(item => `
              <figure>
                <img
                  src="${String(item.preview || '').startsWith('data:image/png;base64,') ? item.preview : ''}"
                  alt="${escapeHTML(item.name)}"
                >
                <figcaption>${escapeHTML(item.name)}</figcaption>
              </figure>
            `).join('') +
            (chosen.length === 2
              ? '<p>Side-by-side design comparison</p>'
              : '<p>Select one more design to compare.</p>')
          : '';
      };
    });
  }

  render().catch(() => {
    root.textContent = 'Your browser could not open its local design library.';
  });
}

/* Escape HTML for saved design names */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

/* Contact form */
document.querySelector('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();

  const phone = document.querySelector('#contact-phone').value.replace(/\D/g, '');
  const output = document.querySelector('#contact-result');

  if (phone.length !== 10) {
    output.textContent = 'Please enter a valid 10-digit US phone number.';
    return;
  }

  output.textContent =
    'Your message is ready. This concept form does not send or store contact information.';
});

/* Map online/offline status */
const mapOffline = () => {
  const note = document.querySelector('.map-panel small');

  if (!note) return;

  note.textContent = navigator.onLine
    ? 'Map provided by Google Maps. Use the address above for directions.'
    : 'Map is unavailable offline. Use 2232 Bardstown Road, Louisville, KY 40205 for directions.';
};

window.addEventListener('online', mapOffline);
window.addEventListener('offline', mapOffline);
mapOffline();

/* Service worker */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(registration => {
        if (registration.waiting) showUpdate();

        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;

          worker?.addEventListener('statechange', () => {
            if (
              worker.state === 'installed' &&
              navigator.serviceWorker.controller
            ) {
              showUpdate();
            }
          });
        });
      })
      .catch(() => {});
  });
}

function showUpdate() {
  if (document.querySelector('.update-bar')) return;

  const bar = document.createElement('div');
  bar.className = 'update-bar';
  bar.innerHTML = 'New version ready – <button>Refresh</button>';

  bar.querySelector('button').onclick = () => location.reload();

  document.body.append(bar);
}
