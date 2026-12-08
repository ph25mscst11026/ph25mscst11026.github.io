const ROOT = 'https://sites.google.com/phy.iith.ac.in/nakshatraclubiith/';

const LINK = {
  join: 'https://forms.gle/Aj2BMW956E4D1ffZ9',
  visit: 'https://forms.gle/RCKMXHGw44EB5mc8A',
  contact:
    'https://docs.google.com/document/d/1QOB46JDh4qiODFbCZzXCXMC_3gyrsVDEkLAt-_jeMSk/edit?tab=t.0',
  youtube:
    'https://www.youtube.com/channel/UC2A3mjHvSrJ8iCKsbEYJwIg/featured',
  facebook:
    'https://www.facebook.com/Nakshatra-Astronomy-Club-IITH-110156584797522/',
  instagram: 'https://www.instagram.com/nakshatra.astroclub_iith/',
  location: 'https://www.iith.ac.in/about/aboutiith/#reach',
  homeVideo1: 'https://www.youtube.com/watch?v=rvVcG7-d3DI',
  homeVideo2: 'https://www.youtube.com/watch?v=9o7j15hPg5k',
  webbVideo: 'https://www.youtube.com/watch?v=6VqG3Jazrfs',
  chandrayaanVideo: 'https://www.youtube.com/watch?v=92sDjg8OGhg',
};

const nav = [
  ['Home', 'index.html'],
  ['Objects of Interest', 'objects-of-interest.html'],
  ['Events', 'events.html'],
  ['Activities Around', 'activities-around.html'],
  ['ADO', 'ado.html'],
  ['Members Area', 'members-area.html'],
  ['Gallery', 'gallery.html'],
];

const path = location.pathname.split('/').pop() || 'index.html';
const pageTitle = {
  'index.html': 'Home',
  'objects-of-interest.html': 'Objects of Interest',
  'events.html': 'Events',
  'activities-around.html': 'Activities Around',
  'ado.html': 'Advanced Darksky Observatory',
  'members-area.html': 'Members Area',
  'gallery.html': 'Gallery',
};

document.title = `${pageTitle[path] || 'Home'} — Nakshatra Astronomy Club IITH`;

const ext = (url, label, cls = 'text-link') =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

const orig = (slug) => ext(ROOT + slug, 'Read More');

const socialLinks = () => `
  <a href="${LINK.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on Facebook" title="Facebook">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.1-2.6-.1-2.7 0-4.6 1.6-4.6 4.6v1.9H7v3.2h2.6V21h3.9Z"/></svg>
  </a>
  <a href="${LINK.youtube}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on YouTube" title="YouTube">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" fill="#0b1020"/></svg>
  </a>
  <a class="social-instagram" href="${LINK.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on Instagram" title="Instagram">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
  </a>
`;

function shell(content) {
  document.body.classList.toggle('members-page', path === 'members-area.html');
  document.body.dataset.page = path.replace(/\.html$/, '');
  document.querySelector('#app').innerHTML = `
    <header class="site-header" id="header">
      <a class="brand" href="index.html" aria-label="Nakshatra home">
        <span class="brand-mark"><img src="assets/home-0.png" alt=""></span>
        <span class="brand-type">
          <strong>NAKSHATRA</strong>
          <small>Astronomy Club · IITH</small>
        </span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">
        ${nav
          .map(([t, u]) => `<a href="${u}" ${path === u ? 'aria-current="page"' : ''}>${t}</a>`)
          .join('')}
      </nav>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded="false">
        <span></span>
        <span></span>
      </button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
        ${nav
          .map(
            ([t, u], i) =>
              `<a href="${u}" ${path === u ? 'aria-current="page"' : ''}><span>0${i + 1}</span>${t}</a>`
          )
          .join('')}
      </nav>
    </header>
    <main id="main">${content}</main>
    <footer class="site-footer" id="footer">
      <div class="footer-main">
        <div class="footer-identity">
          <a class="footer-brand" href="index.html">NAKSHATRA</a>
          <p>Astronomy Club · IIT Hyderabad</p>
        </div>
        <nav class="footer-column" aria-label="Footer links">
          <h2>Explore</h2>
          <a href="${LINK.join}" target="_blank" rel="noopener noreferrer">Join the club</a>
          <a href="${LINK.visit}" target="_blank" rel="noopener noreferrer">Telescope visits</a>
          <a href="${LINK.location}" target="_blank" rel="noopener noreferrer">Location</a>
        </nav>
        <div class="footer-column footer-contact">
          <h2>Contact</h2>
          <a href="mailto:nakshtra.astroclub@phy.iith.ac.in">nakshtra.astroclub@phy.iith.ac.in</a>
          <a href="${LINK.contact}" target="_blank" rel="noopener noreferrer">Contact document</a>
          <div class="footer-social" aria-label="Social media">${socialLinks()}</div>
        </div>
      </div>
      <div class="footer-bottom">
        <small>© 2026 Nakshatra Astronomy Club IITH</small>
      </div>
    </footer>
    <dialog id="lightbox" class="lightbox">
      <button class="lightbox-close" type="button" aria-label="Close image">×</button>
      <button class="lightbox-prev" type="button" aria-label="Previous image">‹</button>
      <figure>
        <img src="" alt="">
        <figcaption></figcaption>
      </figure>
      <button class="lightbox-next" type="button" aria-label="Next image">›</button>
    </dialog>
  `;

  setup();
}

const heroSlides = [
  { src: 'assets/home-slide-eclipse.webp', alt: 'Partial solar eclipse photographed through a telescope', caption: 'Partial Solar Eclipse on 24 October 2022' },
  { src: 'assets/home-slide-outreach.webp', alt: 'Visitors gathering for a Nakshatra astronomy outreach session', caption: 'Sharing the sky with our community' },
  { src: 'assets/home-slide-telescope-demo.webp', alt: 'Nakshatra members demonstrating a telescope to visitors', caption: 'Exploring the night sky together' },
  { src: 'assets/home-slide-moon.webp', alt: 'The full Moon photographed through a telescope', caption: 'A closer look at the Moon' },
  { src: 'assets/home-slide-club-group.webp', alt: 'Nakshatra club members beside a telescope at night', caption: 'The people behind Nakshatra' },
  { src: 'assets/home-slide-lunar-craters.webp', alt: 'Detailed telescope photograph of lunar craters', caption: 'Details on the lunar surface' },
  { src: 'assets/home-slide-stargazing.webp', alt: 'An observer looking through a telescope', caption: 'A night of stargazing' },
  { src: 'gallary/WhatsApp%20Image%202026-12-01%20at%2022.59.31.jpeg', alt: 'Three Nakshatra members standing beside a telescope under the night sky', caption: 'Nakshatra under the night sky', className: 'hero-carousel-slide--club-night' },
];

const hero = `
  <section class="hero" id="top">
    <div class="hero-nebula" aria-hidden="true"></div>
    <p class="hero-image-credit">Milky Way · <a href="https://www.magnific.com/free-photos-vectors/high-resolution-space" target="_blank" rel="noopener noreferrer">Image source: Magnific</a></p>
    <div class="hero-layout">
      <div class="hero-content">
        <h1>Welcome!</h1>
        <div class="hero-copy">
          <p>The Nakshatra Astronomy Club IITH is part of the Department of Physics, IIT Hyderabad. Here, we are making an endeavour to grow interests and scientific temper among young generations in the field of Astronomy and Space Research.</p>
          <p>Promoting outreach culture in astronomy through talks, observational sessions, and ideas. Looking at the night sky through a Telescope is super-exciting, but sharing the joy and the knowledge with your friends and spreading the interest is another level of success that we want to achieve through our activities. Here we are to be thrilled with you.</p>
        </div>
        <div class="hero-ctas">
          <a href="#mission" class="button button-light">Explore Nakshatra</a>
          <a href="events.html" class="button button-ghost">What’s happening</a>
        </div>
      </div>
      <div class="hero-carousel" role="region" aria-roledescription="carousel" aria-label="Nakshatra photo highlights" tabindex="0">
        <div class="hero-carousel-stage">
          <div class="hero-carousel-track">
            ${[heroSlides.at(-1), ...heroSlides, heroSlides[0]].map((slide, i) => `<div class="hero-carousel-slide${slide.className ? ` ${slide.className}` : ''}" aria-hidden="${i !== 1}"><img src="${slide.src}" alt="${slide.alt}" width="640" height="640" draggable="false"${i === 1 ? ' fetchpriority="high"' : ''}></div>`).join('')}
          </div>
        </div>
        <p class="hero-carousel-caption">${heroSlides[0].caption}</p>
        <div class="hero-carousel-dots" role="group" aria-label="Choose a photo">
          ${heroSlides.map((slide, i) => `<button type="button" data-slide="${i}" aria-label="Show photo ${i + 1}: ${slide.caption}" aria-pressed="${i === 0}"></button>`).join('')}
        </div>
      </div>
    </div>
  </section>
`;

const home = `${hero}
  <section class="home-spotlight" id="spotlight" aria-labelledby="home-spotlight-title">
    <div class="home-spotlight-inner">
      <div class="home-spotlight-copy">
        <p class="eyebrow">RECENT ACTIVITY · 4 DECEMBER 2026</p>
        <h2 id="home-spotlight-title">Spotlight</h2>
        <h3>Europa Clipper, seen from IIT Hyderabad</h3>
        <p>Nakshatra members and IIT Hyderabad faculty joined NASA JPL scientist Dr Murthy Gudipati to capture images of Europa Clipper during its Earth flyby. Their observation was part of the global Eyes on Europa campaign.</p>
        <div class="home-spotlight-links">
          <a class="button" href="https://www.instagram.com/p/DgkhG97k4Lr/?evlk=MWtjaTJncHc5OWU1Ng%3D%3D" target="_blank" rel="noopener noreferrer">See the observation</a>
          <div class="home-spotlight-press" aria-label="News coverage">
            <span>IN THE NEWS</span>
            <a href="https://timesofindia.indiatimes.com/city/hyderabad/iith-team-captures-snaps-of-nasa-spacecraft-during-earth-flyby/articleshow/136487958.cms" target="_blank" rel="noopener noreferrer">Times of India</a>
            <a href="https://dailypioneer.com/hyderabad/iit-hyderabad-team-captures-imagesof-nasas-europa-clipper" target="_blank" rel="noopener noreferrer">The Daily Pioneer</a>
            <a href="https://telanganatoday.com/iith-team-observes-europa-clipper" target="_blank" rel="noopener noreferrer">Telangana Today</a>
          </div>
        </div>
      </div>
      <div class="home-spotlight-gallery" aria-label="Europa Clipper observation photos">
        <figure class="home-spotlight-image home-spotlight-poster">
          <img src="assets/europa-clipper-iith-2026.webp" alt="IIT Hyderabad poster announcing the team's Europa Clipper observation" width="1080" height="1350" loading="lazy" decoding="async">
        </figure>
        <figure class="home-spotlight-image home-spotlight-team-one">
          <img src="gallary/IITH Team-1.jpeg" alt="IIT Hyderabad observation team beside a large telescope on a rooftop at night" width="1600" height="1200" loading="lazy" decoding="async">
        </figure>
        <figure class="home-spotlight-image home-spotlight-team-two">
          <img src="gallary/IITH Team-2.jpeg" alt="IIT Hyderabad students and researchers with their telescope during the Europa Clipper observation" width="1600" height="1200" loading="lazy" decoding="async">
        </figure>
      </div>
    </div>
  </section>
  <section class="mission mission-overview section-pad" id="mission" aria-labelledby="mission-title">
    <div class="mission-intro">
      <div>
        <h2 id="mission-title">What do we do?</h2>
      </div>
      <p>Nakshatra Astronomy Club, part of the Department of Physics at IIT Hyderabad, brings astronomy closer through observation sessions, science explanations, and public lectures.</p>
    </div>
    <div class="mission-features">
      <article class="mission-feature">
        <div class="mission-feature-copy">
          <p class="eyebrow">LOOK THROUGH THE TELESCOPE</p>
          <h3>Astronomy observation sessions</h3>
          <p>Our observation sessions use the club’s 14-inch telescope to explore celestial events, nebulae, and planets. Informal discussions and small quizzes turn each session into a shared discovery.</p>
        </div>
        <figure class="mission-feature-media"><img src="assets/home-1.jpg" alt="Nakshatra members looking through a telescope under a crescent Moon" loading="lazy" decoding="async"></figure>
      </article>
      <article class="mission-feature mission-feature-reverse">
        <div class="mission-feature-copy">
          <p class="eyebrow">PASS ON THE CURIOSITY</p>
          <h3>For school &amp; college students</h3>
          <p>With a large telescope, young students can study celestial objects in greater detail. Stargazing training, observing astronomical transients, and working with celestial images help build a deeper connection with space.</p>
        </div>
        <figure class="mission-feature-media"><img src="assets/home-slide-telescope-demo.webp" alt="Children and visitors taking part in a Nakshatra telescope observation session" loading="lazy" decoding="async"></figure>
      </article>
    </div>
  </section>
  <section class="video-links">
    <div class="video-links-inner">
      <p class="eyebrow">FROM THE ORIGINAL SITE</p>
      <div class="video-grid">
        <figure class="video-card">
          <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/rvVcG7-d3DI" title="Nakshatra Astronomy Club Drone Shot 1" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
        </figure>
        <figure class="video-card">
          <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/9o7j15hPg5k" title="Nakshatra Astronomy Club Drone Shot 2" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
        </figure>
      </div>
    </div>
  </section>
  <section class="join-band" id="join">
    <p class="eyebrow">EVERY GREAT JOURNEY BEGINS WITH A QUESTION</p>
    <h2>Bring your <em>curiosity</em></h2>
    <p>Join Nakshatra, or request a visit to the telescope if you are outside IIT Hyderabad.</p>
    <div>
      ${ext(LINK.join, 'Join Nakshatra', 'button button-light')}
      ${ext(LINK.visit, 'Request a visit', 'button button-ghost')}
    </div>
  </section>
`;

function pageHead(k, title, sub, extraClass = '') {
  return `<section class="page-hero${extraClass ? ` ${extraClass}` : ''}"><div class="page-hero-glow"></div><p class="eyebrow">${k}</p><h1>${title}</h1><p>${sub}</p></section>`;
}

const objects = [
  [
    'Lunar eclipses',
    [
      `Moon is natural satellite of earth and rotate around the earth ,but it brights when sun'slight incident on it. Lunar eclipse occurs when earth's shadows block the sun 'slight which otherwise reflects off the moon . There are basically three types : partial,total and penumbral with the most dramatic being a total lunar eclipse in which earth shadow completely cover the moon`,
    ],
    'object-lunar-eclipse.webp',
    'The Moon during a lunar eclipse, photographed by NASA',
    'https://science.nasa.gov/moon/',
  ],
  [
    'Conjunctions',
    [
      `Conjuctions occurs when two objects appear to be close together in sky having either same right ascension or same ecliptic longitude observed from earth`,
      `A number of coordinate systems are used in astronomy to define where an object appears in the sky, similar to the latitude and longitude system we use on the Earth. The first, the celestial coordinate system of right ascension and declination, is fixed to certain standard points in the sky and is aligned with the tilt of the Earth.`,
      `Another, known as the ecliptic coordinate system, is fixed instead to the orientation of our Solar System within our galaxy and is measured in ecliptic latitude and longitude.`,
    ],
    'object-conjunction.webp',
    'Jupiter and Saturn appearing close together in the evening sky',
    'https://earthsky.org/astronomy-essentials/definition-conjunction-astronomy/',
  ],
  [
    'Transits',
    [
      `when a celestial body passes directly between a larger body and the observer. As viewed from a particular vantage point, the transiting body appears to move across the face of the larger body, covering a small portion of it.In our own Solar System it is possible to view the transit of Mercury or Venus across the face of the Sun`,
    ],
    'object-transit.webp',
    'The Moon crossing the face of the Sun in an image from NASA’s Solar Dynamics Observatory',
    'https://spaceplace.nasa.gov/transits/en/',
  ],
  [
    'Nebulae',
    [
      `A cloud of gas and dust located between stars and/or surrounding stars. Nebulae are often places where stars form.`,
      `The Helix Nebula is a layered and complex cloud of gas expelled and illuminated by the dying star at its center. Some nebulae (more than one nebula) come from the gas and dust thrown out by the explosion of a dying star, such as a supernova. Other nebulae are regions where new stars are beginning to form. For this reason, some nebulae are called "star nurseries"`,
    ],
    'object-helix.webp',
    'The Helix Nebula in a NASA space telescope image',
    'https://spaceplace.nasa.gov/nebula/en/',
  ],
  [
    'Nearby galaxies',
    [
      `Our planetary system is located in an outer spiral arm of the Milky Way galaxy.although several dozen minor galaxies lie closer to our Milky Way, the Andromeda galaxy is the closest large spiral galaxy to ours. Excluding the Large and Small Magellanic Clouds, visible from Earth's Southern Hemisphere, the Andromeda galaxy is the brightest external galaxy .The Andromeda Galaxy, also known as Messier 31, M31, or NGC 224 and originally the Andromeda Nebula, is a barred spiral galaxy approximately 2.5 million light-years from Earth.`,
    ],
    'object-galaxy.webp',
    'A nearby spiral galaxy photographed by the Hubble Space Telescope',
  ],
  [
    'Meteor showers & comets',
    [
      `A meteor is a space rock—or meteoroid—that enters Earth's atmosphere. As the space rock falls toward Earth, the resistance—or drag—of the air on the rock makes it extremely hot. What we see is a "shooting star." That bright streak is not actually the rock, but rather the glowing hot air as the hot rock zips through the atmosphere.`,
      `When Earth encounters many meteoroids at once, we call it a meteor shower.`,
    ],
    'object-meteor.webp',
    'A meteor streaking across a star-filled night sky',
  ],
];

const objectsPage = `${pageHead('01 / CELESTIAL FIELD GUIDE', 'Objects of <em>Interest</em>', 'A starting point for the phenomena that make us stop and look up.')}
  <section class="object-list">
    ${objects
      .map(
        (o, i) => `
          <article class="object-item">
            <div class="object-photo">
              <img src="assets/${o[2]}" alt="${o[3]}" loading="lazy">
            </div>
            <div class="object-text">
              <h2>${o[0]}</h2>
              ${o[1].map((paragraph) => `<p>${paragraph}</p>`).join('')}
              ${o[4] ? ext(o[4], 'Read More') : ''}
            </div>
          </article>
        `
      )
      .join('')}
  </section>
`;

const eventMeteorShowers = [
  {
    "title": "Leonid Meteor Showers",
    "image": "assets/events-1.jpg",
    "alt": "Leonid meteor shower radiant marked near the constellation Leo",
    "body": "The annual Leonid meteor shower is expected to reach peak activity tonight, November 17, at about 10:40 p.m. EST. Leonid meteor showers occur when the Earth runs into a stream of small icy debris left behind by comet Tempel-Tuttle as it moves about the Sun &",
    "more": "https://earthsky.org/astronomy-essentials/everything-you-need-to-know-leonid-meteor-shower/"
  },
  {
    "title": "Geminid Meteor Showers",
    "image": "assets/events-2.jpg",
    "alt": "Geminid meteor shower radiant marked near Gemini",
    "body": "The Geminids are a prolific meteor shower caused by the object 3200 Phaethon,which is thought to be a Palladian asteroid with a \"rock comet\" orbit.The meteors from this shower are slow moving, can be seen in December and usually peak around December 4–16 &",
    "more": "https://blogs.nasa.gov/Watch_the_Skies/tag/geminids/"
  },
  {
    "title": "Ursid meteor showers",
    "image": "assets/events-3.png",
    "alt": "Ursid meteor shower radiant marked near Ursa Minor",
    "body": "Ursid meteor showers will radiate from the constellation Ursa Minor .The Ursids’ peak is in this year probably the midnight of December 21 and morning of December 22, The Ursids is a minor meteor shower producing about 5-10 meteors per hour. It is produced by dust grains left behind by comet Tuttle, which was first discovered in 1790."
  }
];

const eventCalendarGroups = [
  {
    "label": "January — April",
    "dates": [
      "January 2 - New Moon 18:35 UTC",
      "January 3,4 - Quadrantids Meteor Shower",
      "January 7 - Mercury at Greatest Eastern Elongation",
      "January 17 - Full Moon 18:48 EST (23:48 UTC)",
      "February 1 -New Moon 05:48 UTC",
      "February 16 -Full Moon 11:57 EST (16:57 UTC)",
      "February 16 - Mercury at Greatest Western Elongation",
      "March 2 - New Moon 17:38 UTC",
      "March 18 - Full Moon 03:17 EST (08:17 UTC)",
      "March 20 - March Equinox",
      "April 1 - New Moon 06:27 UTC",
      "April 16 - Full Moon 14:55 ET (19:55 UTC)",
      "April 22, 23 - Lyrids Meteor Shower",
      "April 29 -Mercury at Greatest Eastern Elongation.",
      "April 30 - New Moon 20:30 UTC.",
      "April 30 -Partial Solar Eclipse"
    ],
    "notes": [
      {
        "title": "Quadrantids Meteor Shower.",
        "body": "The Quadrantids is an above average shower, with up to 40 meteors per hour at its peak. It is thought to be produced by dust grains left behind by an extinct comet known as 2003 EH1,The shower runs annually from January 1-5. It peaks this year on the night of the 3rd and morning of the 4th.The thin, crescent moon will set early in the evening leaving dark skies for what should be an excellent show. Best viewing will be from a dark location after midnight. Meteors will radiate from the constellation Bootes, but can appear anywhere in the sky."
      },
      {
        "title": "March Equinox",
        "body": ". The March equinox occurs at 15:24 UTC. The Sun will shine directly on the equator and there will be nearly equal amounts of day and night throughout the world. This is also the first day of spring (vernal equinox) in the Northern Hemisphere and the first day of fall (autumnal equinox) in the Southern Hemisphere."
      },
      {
        "title": "Lyrids Meteor Shower.",
        "body": "The Lyrids is an average shower, usually producing about 20 meteors per hour at its peak. It is produced by dust particles left behind by comet C/1861 G1 Thatcher, which was discovered in 1861. The shower runs annually from April 16-25. It peaks this year on the night of the night of the 22nd and morning of the 23rd. These meteors can sometimes produce bright dust trails that last for several seconds."
      },
      {
        "title": "Mercury at Greatest Eastern Elongation.",
        "body": "The planet Mercury reaches greatest eastern elongation of 20.6 degrees from the Sun. This is the best time to view Mercury since it will be at its highest point above the horizon in the evening sky. Look for the planet low in the western sky just after sunset."
      },
      {
        "title": "New Moon.",
        "body": "The Moon will located on the same side of the Earth as the Sun and will not be visible in the night sky. This phase occurs at 20:30 UTC. This is the best time of the month to observe faint objects such as galaxies and star clusters because there is no moonlight to interfere."
      }
    ]
  },
  {
    "label": "May — August",
    "dates": [
      "May 6, 7 -Eta Aquarids Meteor Shower.",
      "May 16 -Full Moon. 00:14 ET (05:14 UTC)",
      "May 16 -Total Lunar Eclipse",
      "May 30 -New Moon 11:32 UTC.",
      "June 14 -Full Moon, Supermoon 07:52 ET (12:52 UTC)",
      "June 16 -Mercury at Greatest Western Elongation.",
      "June 21 -June Solstice",
      "June 29 -New Moon. 02:53 UTC",
      "July 13 -Full Moon, Supermoon 14:37 ET (19:37 UTC)",
      "July 28 - New Moon 17:55 UTC",
      "July 28, 29 -Delta Aquarids Meteor Shower.",
      "August 12 -Full Moon, Supermoon 02:36 UTC",
      "August 12, 13 -Perseids Meteor Shower.",
      "August 14 -Saturn at Opposition"
    ],
    "notes": [
      {
        "title": "Eta Aquarids Meteor Shower.",
        "body": "The Eta Aquarids is an above average shower, capable of producing up to 60 meteors per hour at its peak. Most of the activity is seen in the Southern Hemisphere. In the Northern Hemisphere, the rate can reach about 30 meteors per hour. It is produced by dust particles left behind by comet Halley, which has been observed since ancient times. The shower runs annually from April 19 to May 28. It peaks this year on the night of May 6 &read",
        "more": "https://www.seasky.org/astronomy/astronomy-calendar-2022.html"
      },
      {
        "title": "Total Lunar Eclipse.",
        "body": "A total lunar eclipse occurs when the Moon passes completely through the Earth's dark shadow, or umbra. During this type of eclipse, the Moon will gradually get darker and then take on a rusty or blood red color. The eclipse will be visible throughout all of North America, Greenland, the Atlantic Ocean, and parts of western Europe and western Africa"
      },
      {
        "title": "June Solstice.",
        "body": "The June solstice occurs at 09:05 UTC. The North Pole of the earth will be tilted toward the Sun, which will have reached its northernmost position in the sky and will be directly over the Tropic of Cancer at 23.44 degrees north latitude. This is the first day of summer (summer solstice) in the Northern Hemisphere and the first day of winter (winter solstice) in the Southern Hemisphere."
      },
      {
        "title": "Delta Aquarids Meteor Shower",
        "body": ". The Delta Aquarids is an average shower that can produce up to 20 meteors per hour at its peak. It is produced by debris left behind by comets Marsden and Kracht. The shower runs annually from July 12 to August 23. It peaks this year on the night of July 28 and morning of July 29. This is a great year for this shower because the new moon means dark skies for what should be an excellent. Best viewing will be from a dark location after midnight. Meteors will radiate from the constellation Aquarius, but can appear anywhere in the sky."
      }
    ]
  },
  {
    "label": "August — October",
    "dates": [
      "August 27 - New Moon.08:17 UTC",
      "August 27 -Mercury at Greatest Eastern Elongation",
      "September 10 - Full Moon05:59 ET (10:59 UTC)",
      "September 16 - Neptune at Opposition",
      "September 23 - September Equinox",
      "September 25 - New Moon. 21:55 UTC.",
      "September 26 - Jupiter at Opposition.",
      "October 7 - Draconids Meteor Shower.",
      "October 8 - Mercury at Greatest Western Elongation.",
      "October 9 - Full Moon 16:55 ET (21:55 UTC)",
      "October 21, 22 - Orionids Meteor Shower.",
      "October 25 - New Moon. 10:49 UTC",
      "October 25 - Partial Solar Eclipse."
    ],
    "notes": [
      {
        "title": "Neptune at Opposition.",
        "body": "The blue giant planet will be at its closest approach to Earth and its face will be fully illuminated by the Sun. It will be brighter than any other time of the year and will be visible all night long. This is the best time to view and photograph Neptune. Due to its extreme distance from Earth, it will only appear as a tiny blue dot in all but the most powerful telescopes."
      },
      {
        "title": "Draconids Meteor Shower.",
        "body": "The Draconids is a minor meteor shower producing only about 10 meteors per hour. It is produced by dust grains left behind by comet 21P Giacobini-Zinner, which was first discovered in 1900. The Draconids is an unusual shower in that the best viewing is in the early evening instead of early morning like most other showers. The shower runs annually from October 6-10 and peaks this year on the the night of the 7th &",
        "more": "https://www.seasky.org/astronomy/astronomy-calendar-2022.html"
      },
      {
        "title": "Orionids Meteor Shower.",
        "body": "The Orionids is an average shower producing up to 20 meteors per hour at its peak. It is produced by dust grains left behind by comet Halley, which has been known and observed since ancient times. The shower runs annually from October 2 to November 7. It peaks this year on the night of October 21 and the morning of October 22."
      },
      {
        "title": "Partial Solar Eclipse.",
        "body": "A partial solar eclipse occurs when the Moon covers only a part of the Sun, sometimes resembling a bite taken out of a cookie. A partial solar eclipse can only be safely observed with a special solar filter or by looking at the Sun's reflection. This partial eclipse will be best seen in parts of western Russia and Kazakhstan. It will be best seen from central Russia with over 80% coverage."
      }
    ]
  },
  {
    "label": "November — December",
    "dates": [
      "November 4, 5 - Taurids Meteor Shower.",
      "November 8 - Full Moon 06:02 EST (11:02 UTC)",
      "November 8- Total Lunar Eclipse.",
      "November 9 - Uranus at Opposition.",
      "November 17, 18 - Leonids Meteor Shower.",
      "November 23 - New Moon. 22:58 UTC",
      "December 8 - Full Moon 04:08 UTC)",
      "December 8 - Mars at Opposition.",
      "December 13, 14 - Geminids Meteor Shower.",
      "December 21 - December Solstice",
      "December 21 - Mercury at Greatest Eastern Elongation.",
      "December 21, 22 - Ursids Meteor Shower",
      "December 23 - New Moon 10:17 UTC"
    ],
    "notes": [
      {
        "title": "Taurids Meteor Shower.",
        "body": "The Taurids is a long-running minor meteor shower producing only about 5-10 meteors per hour. It is unusual in that it consists of two separate streams. The first is produced by dust grains left behind by Asteroid 2004 TG10. The second stream is produced by debris left behind by Comet 2P Encke. The shower runs annually from September 7 to December 10. It peaks this year on the the night of November 4."
      },
      {
        "title": "Uranus at Opposition",
        "body": ". The blue-green planet will be at its closest approach to Earth and its face will be fully illuminated by the Sun. It will be brighter than any other time of the year and will be visible all night long. This is the best time to view Uranus. Due to its distance, it will only appear as a tiny blue-green dot in all but the most powerful telescopes."
      },
      {
        "title": "Mars at Opposition.",
        "body": "The red planet will be at its closest approach to Earth and its face will be fully illuminated by the Sun. It will be brighter than any other time of the year and will be visible all night long. This is the best time to view and photograph Mars. A medium-sized telescope will allow you to see some of the dark details on the planet's orange surface."
      },
      {
        "title": "Ursids Meteor Shower",
        "body": ". The Ursids is a minor meteor shower producing about 5-10 meteors per hour. It is produced by dust grains left behind by comet Tuttle, which was first discovered in 1790. The shower runs annually from December 17-25. It peaks this year on the the night of the 21st and morning of the 22nd. This year, the nearly new moon will leave dark skies for what should be a really good show. Best viewing will be just after midnight from a dark location far away from city lights. Meteors will radiate from the constellation Ursa Minor, but can appear anywhere in the sky."
      }
    ]
  }
];


const eventText = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const eventMore = (url) => `<a class="events-inline-link" href="${url}" target="_blank" rel="noopener noreferrer">More</a>`;
const eventNote = (note) => `<p><strong>${eventText(note.title)}</strong>${note.body.startsWith('.') ? '' : ' '}${eventText(note.body)}${note.more ? ` ${eventMore(note.more)}` : ''}</p>`;

const eventsPage = `${pageHead('02 / EVENTS', 'Events', 'Past workshops, meteor showers, and the 2022 celestial calendar.', 'events-page-hero')}
  <div class="events-page-body">
    <section class="events-past events-container" aria-labelledby="events-past-title">
      <h2 id="events-past-title">Past Events:</h2>
      <div class="events-workshop">
        <h3>National Workshop on Beginner's Astronomy 11-13 December, 2023</h3>
        <p>Organized by IUCAA and Department of Physics, IIT Hyderabad</p>
      </div>
    </section>
    <section class="events-showers events-container" aria-labelledby="events-showers-title">
      <h2 id="events-showers-title">What's happening in the sky?</h2>
      <div class="events-shower-grid">
        ${eventMeteorShowers.map((shower) => `
          <article class="events-shower-card">
            <img src="${shower.image}" alt="${shower.alt}" loading="lazy" decoding="async">
            <div class="events-shower-copy">
              <h3>${eventText(shower.title)}</h3>
              <p>${eventText(shower.body)}${shower.more ? ` ${eventMore(shower.more)}` : ''}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
    <section class="events-calendar events-container" aria-labelledby="events-calendar-title">
      <h2 id="events-calendar-title">Celestial Event <span>2022</span></h2>
      <div class="events-calendar-groups">
        ${eventCalendarGroups.map((group) => `
          <section class="events-calendar-group" aria-label="${group.label}">
            <h3>${group.label}</h3>
            <ul class="events-calendar-dates">
              ${group.dates.map((date) => `<li>${eventText(date)}</li>`).join('')}
            </ul>
            <div class="events-calendar-notes">
              ${group.notes.map(eventNote).join('')}
            </div>
          </section>
        `).join('')}
      </div>
    </section>
  </div>
`;

const activityStories = [
  {
    date: '27 November 2026', datetime: '2026-11-27', agency: 'ISRO · India',
    title: 'India tests an engine for its next launch vehicle',
    description: 'ISRO completed a 200-second test of the gas generator for a high-thrust liquid oxygen and methane engine. The engine is being developed for India’s Next Generation Launch Vehicle, and the test demonstrated stable combustion at a simulated 60% thrust level.',
    image: 'assets/activity-isro-engine.webp', alt: 'ISRO engine test at the propulsion complex in Mahendragiri', credit: 'Image: ISRO',
    url: 'https://www.isro.gov.in/ISRO_EN/Gas_Generator_for_high_thrust_LOX_Methane_engine.html',
  },
  {
    date: '25 November 2026', datetime: '2026-11-25', agency: 'ESA · Europe',
    title: 'Hera reveals the aftermath of an asteroid impact',
    description: 'ESA’s Hera spacecraft has returned close views of Dimorphos, the asteroid struck by NASA’s DART mission in 2022. The images show a flattened face with a crater roughly the size of a stadium, along with hundreds of previously unseen boulders around the asteroid pair.',
    image: 'assets/activity-hera-asteroid.webp', alt: 'Artist’s impression of ESA’s Hera spacecraft approaching an asteroid', credit: 'Illustration: ESA',
    url: 'https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact',
  },
  {
    date: '24 November 2026', datetime: '2026-11-24', agency: 'ESA · Europe',
    title: 'Euclid spots a quasar from the early universe',
    description: 'ESA’s Euclid telescope identified a distant quasar seen as it was just 630 million years after the Big Bang. Its central black hole has a mass estimated at 360 million Suns, offering a new clue to how massive black holes grew so early in cosmic history.',
    image: 'assets/activity-euclid-quasar.webp', alt: 'Euclid image of the distant quasar J1504+6252 in a field of galaxies', credit: 'Image: ESA / Euclid Consortium / NASA',
    url: 'https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-breaks-own-quasar-record-by-40-million-years',
  },
  {
    date: '23 November 2026', datetime: '2026-11-23', agency: 'ESA / JAXA · Europe & Japan',
    title: 'BepiColombo enters orbit around Mercury',
    description: 'The joint ESA and JAXA mission reached Mercury orbit on 21 November after an eight-year journey. A software issue cut its insertion burn short, but the spacecraft is safe in a stable orbit as teams prepare to separate its two science orbiters.',
    image: 'assets/activity-bepicolombo-mercury.webp', alt: 'Artist’s impression of BepiColombo entering orbit around Mercury', credit: 'Illustration: ESA',
    url: 'https://www.esa.int/articles/about-us/directorates/operations/bepicolombo-safely-in-mercury-orbit-despite-unexpected-challenge',
  },
  {
    date: '18 November 2026', datetime: '2026-11-18', agency: 'NASA · United States',
    title: 'Webb helps reconstruct a stellar merger',
    description: 'Observations from the James Webb Space Telescope helped astronomers trace how two stars merged in the Andromeda galaxy. Webb observed the system, nicknamed Bao, just 47 days after its eruption peaked, giving researchers a rare view of a stellar merger’s aftermath.',
    image: 'assets/activity-webb-merger.webp', alt: 'Andromeda galaxy and observations of the stellar merger nicknamed Bao', credit: 'Image: NASA / ESA / CSA / STScI',
    url: 'https://science.nasa.gov/missions/webb/nasa-data-clinches-first-of-its-kind-stellar-merger/',
  },
];

const activitiesPage = `
  <section class="page-hero activities-page-hero" aria-labelledby="activities-title">
    <h1 id="activities-title">What's happening around the world?</h1>
  </section>
  <section class="activities-page-body" aria-label="Recent space activity">
    <div class="activities-feed">
      ${activityStories.map((story) => `
        <article class="activity-story">
          <figure class="activity-story-media">
            <a href="${story.url}" target="_blank" rel="noopener noreferrer" aria-label="Read ${story.title}"><img src="${story.image}" alt="${story.alt}" loading="lazy" decoding="async"></a>
            <figcaption>${story.credit}</figcaption>
          </figure>
          <div class="activity-story-content">
            <p class="activity-story-meta"><time datetime="${story.datetime}">${story.date}</time><span aria-hidden="true">·</span>${story.agency}</p>
            <h2>${story.title}</h2>
            <p>${story.description}</p>
            <a class="activity-story-link" href="${story.url}" target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
        </article>
      `).join('')}
    </div>
  </section>
`;

const adoSlides = [
  ['assets/ado-gallery-1.webp', 'The Advanced Darksky Observatory dome at IIT Hyderabad'],
  ['assets/ado-gallery-2.webp', 'Close view of lunar craters through a telescope'],
  ['assets/ado-gallery-3.webp', 'The Moon photographed through the observatory telescope'],
  ['assets/ado-gallery-4.webp', 'Group photograph outside the observatory'],
  ['assets/ado-gallery-5.webp', 'Equipment inside the observatory dome'],
  ['assets/ado-gallery-6.webp', 'Dr. K. Radhakrishnan speaking at the inauguration'],
  ['assets/ado-gallery-7.webp', 'Audience at the observatory inauguration'],
];

const adoFacts = [
  'The massive 900 kg dome is semi-automatic with remote operation and automatically tracks the movement of celestial sources across the sky. It is in the process of upgradation with fully robotic functioning with rain and cloud sensors auto-tracking of celestial sources.',
  'It will host a 0.5-meter Robotic optical telescope (largest among small telescope categories) which will have a magnification of ~1000x, capabilities of resolving a structure as small as 25 km on the surface of the moon, individual rings of Saturn, detecting active galaxies up to 1.5 Giga light-years (1419 billion light years) distance.',
  'The limiting apparent visual magnitude of the proposed system will be 16.8, which allows us to detect and monitor at least 160 million stars, 1126 galaxies, 370 nebulas and all planets with their satellites.',
  'Adaptive optic assisted camera will be utilised for imaging, which will be the first of its kind. The camera will improve the image resolution drastically such that individual cyclones on the surface of Jupiter can be tracked. This will also be a testbed for future Adaptive Optics Research in the institute.',
  'The observatory will produce the sharpest images so far for a 0.5 m telescope and provide a unique image and filter spectroscopy databank from individual observation to researchers and the public.',
  'Due to its full robotic capabilities, the observatory will soon be integrated into the NASA’s Global Telescope Network (GTN) system for urgent alerts to the scientific communities on transient celestial events, asteroids, and meteorites.',
  'It will also complement ISRO’s current and future space-based astronomical observatories like AstroSat, and Polix.',
];

const adoPage = `${pageHead('04 / THE OBSERVATORY', 'Advanced Darksky Observatory (ADO)', 'IIT Hyderabad')}
  <div class="ado-page-body">
    <section class="ado-introduction" aria-label="About the Advanced Darksky Observatory">
      <p>The Advanced Darksky Observatory at IIT Hyderabad is the first in-campus research observatory among all IITs which aims to provide both cutting edge astronomy and engineering research.</p>
      <p>It was inaugurated by Dr. K. Radhakrishnan (former Chairman, ISRO) on 28th February, 2023.</p>
    </section>
    <section class="ado-content" aria-label="Observatory photographs and details">
      <div class="ado-media">
        <figure class="ado-telescope-photo"><img src="assets/ado-1.jpg" alt="Telescope structure inside the Advanced Darksky Observatory" loading="lazy" decoding="async"></figure>
        <div class="ado-gallery" role="region" aria-roledescription="carousel" aria-label="Advanced Darksky Observatory photographs" tabindex="0">
          <div class="ado-gallery-stage">
            <div class="ado-gallery-track">
              ${[adoSlides.at(-1), ...adoSlides, adoSlides[0]].map((slide, i) => `<div class="ado-gallery-slide" aria-hidden="${i !== 1}"><img src="${slide[0]}" alt="${slide[1]}" decoding="async" draggable="false"></div>`).join('')}
            </div>
          </div>
          <div class="ado-gallery-dots" role="group" aria-label="Choose an observatory photo">
            ${adoSlides.map((slide, i) => `<button type="button" data-ado-slide="${i}" aria-label="Show photo ${i + 1}: ${slide[1]}" aria-pressed="${i === 0}"></button>`).join('')}
          </div>
        </div>
      </div>
      <ul class="ado-facts">${adoFacts.map((fact) => `<li>${fact}</li>`).join('')}</ul>
    </section>
    <section class="ado-people" aria-label="Observatory contacts">
      <div class="ado-people-inner">
        <div class="ado-contact-group">
          <h2>Faculty Incharge:</h2>
          <p>Dr. Mayukh Pahari</p>
          <p>Assistant Professor</p>
          <p>IIT Hyderabad</p>
          <p>Email: mayukh@phy@iith.ac.in</p>
        </div>
        <div class="ado-contact-group ado-students">
          <h2>Student Incharge:</h2>
          <div>
            <div><p>Vishal Jadolia</p><p>Department of Physics</p><p>IIT Hyderabad</p><p>Email: ph23resch11022@iith.ac.in</p></div>
            <div><p>Anurag Baruah</p><p>Department of Physics</p><p>IIT Hyderabad</p><p>Email: ph24resch11002@iith.ac.in</p></div>
          </div>
        </div>
      </div>
    </section>
  </div>
`;

const memberGroups = [
  ['01', 'Organization of Events', 'Group O', 'Plan astronomical events and observation sessions, and care for equipment. Participation is limited to IIT Hyderabad members.'],
  ['02', 'Public Lectures and Presentations', 'Group P', 'Deliver lectures for students, including those outside IIT Hyderabad, and organize presentations and discussions.'],
  ['03', 'Astronomy Updates and Webpage', 'Group E', 'Share upcoming astronomy events and maintain the webpage with observations and other relevant information.'],
  ['04', 'Observation and Crowd Management', 'Group C', 'Coordinate invitee lists, guests, and student participation during night sky observations. Participation is limited to the IITH community.'],
  ['05', 'Supporting Group', 'Group S', 'Share experience, ideas, and activity plans; promote club activities and help identify speakers.'],
];

const memberSections = [
  ['Faculty Members', [
    ['Prof. B. S. Murty', 'Founding Member', 'Director, IIT Hyderabad'],
    ['Dr. Mayukh Pahari', 'Faculty in Charge', 'Assistant Professor, Physics'],
    ['Prof. Manish K. Niranjan', 'Faculty Member', 'Physics, IIT Hyderabad'],
  ]],
  ['Secretaries', [
    ['Vishal Jadoliya', 'Secretary', 'PhD Scholar, Department of Physics'],
    ['Megha Tomer', 'Secretary', 'PhD Scholar, Department of Physics'],
    ['Anurag Baruah', 'Secretary', 'PhD Scholar, Department of Physics'],
  ]],
  ['Assistant Secretaries', [
    ['Samaresh Basani', 'Assistant Secretary', 'Physics Lab Assistant'],
    ['T. Chengappa', 'Assistant Secretary', 'Technical Superintendent'],
  ]],
  ['Members', ['Akash Neogy', 'Shivanshu Pandey', 'Sanjeev K', 'Abhinav Jamwal', 'Shruti Naikwadi', 'Lilabati Tandi', 'Vratesh Kapri', 'Nilesh Kanwar', 'Apratim'].map(name => [name, 'Member', 'IIT Hyderabad'])],
  ['Past Members', ['Anish Sarkar', 'Khushi Lalit', 'Akansha Sharma', 'Rushikesh Nilapalle', 'Ambica Govind', 'Shree Suman', 'Tanmoy Dutta', 'Sumanta Biswas', 'Aman Srivastava'].map(name => [name, 'Past Member', 'Nakshatra Astronomy Club'])],
];

const memberCard = ([name, role, detail]) => {
  const initials = name.replace(/^(Prof\.|Dr\.)\s*/, '').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return `<article class="member-profile"><div class="member-portrait" aria-hidden="true"><span>${initials}</span></div><h3>${name}</h3><p class="member-role">${role}</p><p class="member-description">${detail}</p></article>`;
};

const membersPage = `
  <div class="members-redesign">
    <header class="members-page-head">
      <h1>Members area</h1>
      <p>Curiosity brings us together. The universe keeps us exploring.</p>
    </header>
    <section class="members-intro" aria-label="Join Nakshatra">
      <div class="members-intro-inner">
        <blockquote class="members-quote">
          <span class="members-label">JOIN THE JOURNEY</span>
          <p>“Alone we can do so little; together we can do so much.”</p>
          <cite>— Helen Keller</cite>
        </blockquote>
        <div class="members-application">
          <p>The original Members Area describes five interest groups. Choose where your skills and curiosity fit, then use the club’s official form to join.</p>
          <div class="members-application-links">
            <a class="members-join" href="${LINK.join}" target="_blank" rel="noopener noreferrer">Open the join form</a>
            <a class="members-visit" href="${LINK.visit}" target="_blank" rel="noopener noreferrer">Telescope visit form</a>
          </div>
        </div>
      </div>
    </section>
    <section class="members-groups" aria-labelledby="members-groups-title">
      <div class="members-layout">
        <h2 id="members-groups-title" class="visually-hidden">Interest groups</h2>
        <div class="members-groups-grid">${memberGroups.map(([number, name, code, description]) => `<article class="members-group"><span class="members-group-number">${number}</span><div><h3>${name}</h3><span class="members-group-code">(${code})</span><p>${description}</p></div></article>`).join('')}</div>
      </div>
    </section>
    <section class="members-directory" aria-labelledby="members-directory-title">
      <div class="members-layout">
        <h2 id="members-directory-title" class="visually-hidden">Club members</h2>
        ${memberSections.slice(0, -1).map(([title, people]) => `<section class="members-directory-section"><h2>${title}</h2><div class="members-profile-grid">${people.map(memberCard).join('')}</div></section>`).join('')}
      </div>
    </section>
    <section class="members-past" aria-labelledby="members-past-title">
      <div class="members-layout">
        <div class="members-directory-section"><h2 id="members-past-title">Past Members</h2><div class="members-profile-grid">${memberSections[memberSections.length - 1][1].map(memberCard).join('')}</div></div>
      </div>
    </section>
  </div>
`;

const galleryItems = [
  ['assets/gallery-1.jpg', '14-inch telescope pictured on the original club gallery', 'THE TELESCOPE'],
  ['assets/gallery-2.png', 'Original gallery image of a news feature about the 14-inch telescope', 'IIT-H TELESCOPE LAUNCH'],
  ['gallary/847998476_18116082571957295_6187152459327308387_n.webp', 'Saturn and nearby moons against a dark sky', 'SATURN AND ITS MOONS'],
  ['gallary/848350973_18116082559957295_6751839867901508264_n.webp', 'Saturn photographed through a telescope', 'SATURN THROUGH THE TELESCOPE'],
  ['gallary/852194661_18117050302957295_4021639813925421246_n.webp', 'Annotated image of Saturn and its rings', 'THE RINGS OF SATURN'],
  ['gallary/854668491_18117828436957295_4556057931423331146_n.webp', 'Jupiter with several of its moons labelled', 'JUPITER AND ITS MOONS'],
  ['gallary/855611954_18117050293957295_1264724531312104584_n.webp', 'Saturn with the Cassini Division labelled', 'CASSINI DIVISION'],
  ['gallary/855692250_18117828424957295_9039849935455649119_n.webp', 'Jupiter with its Great Red Spot labelled', 'JUPITER’S GREAT RED SPOT'],
  ['gallary/912324897_18080337581751598_6232037727980362287_n.webp', 'Partially illuminated Moon against a black sky', 'THE MOON'],
  ['gallary/912349923_18080337593751598_7536430069089913155_n.webp', 'Close view of the Moon and its cratered edge', 'LUNAR TERMINATOR'],
  ['gallary/913278514_18080337584751598_8427944892619979496_n.webp', 'Close-up of the lunar surface', 'LUNAR SURFACE'],
  ['gallary/913463579_18080337629751598_6490636310075275638_n.webp', 'Craters on the surface of the Moon', 'LUNAR CRATERS'],
  ['gallary/918198386_18080540948751598_2272670949441838565_n.webp', 'Pink and white nebula photographed through a telescope', 'NEBULA'],
  ['gallary/926950445_18125373793957295_8931778118246872874_n.webp', 'Nearly full Moon with visible surface detail', 'MOON IN DETAIL'],
  ['gallary/WhatsApp%20Image%202026-12-01%20at%2022.59.31.jpeg', 'Three Nakshatra members standing beside a telescope under the night sky', 'NAKSHATRA UNDER THE NIGHT SKY'],
  ['gallary/WhatsApp%20Image%202026-12-01%20at%2022.59.33.jpeg', 'Close photograph of the nearly full Moon against a black sky', 'THE MOON THROUGH OUR TELESCOPE'],
];

const galleryTile = (image, index) => `
  <button class="gallery-item${index >= 2 ? ' gallery-item--observation' : ''}" type="button" data-gallery="${index}" aria-label="View ${image[2]}">
    <img src="${image[0]}" alt="${image[1]}" loading="lazy">
  </button>
`;

const galleryPage = `${pageHead('06 / GALLERY', 'Through the <em>lens</em>', 'Telescope views and moments from Nakshatra.')}
  <section class="section-pad gallery-section">
    <h3 class="gallery-period-heading">October–November 2026</h3>
    <div class="gallery-grid gallery-grid--recent">
      ${galleryItems.slice(2).map((image, index) => galleryTile(image, index + 2)).join('')}
    </div>
  </section>
  <section class="gallery-archive" aria-labelledby="gallery-archive-title">
    <h3 id="gallery-archive-title" class="gallery-archive-heading">IIT-H launches 14 inch telescope for astronomical observations</h3>
    <div class="gallery-grid gallery-grid--archive">
      ${galleryItems.slice(0, 2).map(galleryTile).join('')}
    </div>
  </section>
`;

const pages = {
  'index.html': home,
  'objects-of-interest.html': objectsPage,
  'events.html': eventsPage,
  'activities-around.html': activitiesPage,
  'ado.html': adoPage,
  'members-area.html': membersPage,
  'gallery.html': galleryPage,
};

shell(pages[path] || home);

function setup() {
  const btn = document.querySelector('.menu-toggle'), menu = document.querySelector('.mobile-nav');

  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    menu.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      btn.click();
      btn.focus();
    }
  });

  const header = document.querySelector('#header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 30);

  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  setupReveal();
  setupGallery();
  setupHeroCarousel();
  setupAdoGallery();
  setupStars();
}

function setupAdoGallery() {
  const gallery = document.querySelector('.ado-gallery');
  if (!gallery) return;

  const stage = gallery.querySelector('.ado-gallery-stage');
  const track = gallery.querySelector('.ado-gallery-track');
  const slides = [...gallery.querySelectorAll('.ado-gallery-slide')];
  const dots = [...gallery.querySelectorAll('[data-ado-slide]')];
  let current = 0;
  let position = 1;
  let animating = false;
  let timer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateDots() {
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== position)));
  }

  function showSlide(index) {
    if (animating) return;
    const next = (index + adoSlides.length) % adoSlides.length;
    if (next === current) return;
    position = next === 0 && current === adoSlides.length - 1 ? adoSlides.length + 1
      : next === adoSlides.length - 1 && current === 0 ? 0 : next + 1;
    current = next;
    animating = !reducedMotion.matches;
    track.style.transition = reducedMotion.matches ? 'none' : '';
    track.style.transform = `translateX(-${position * 100}%)`;
    updateDots();
    if (reducedMotion.matches) settleSlide();
  }

  function settleSlide() {
    if (position === 0 || position === adoSlides.length + 1) {
      position = position === 0 ? adoSlides.length : 1;
      track.style.transition = 'none';
      track.style.transform = `translateX(-${position * 100}%)`;
      track.offsetWidth;
      track.style.transition = '';
    }
    animating = false;
    updateDots();
  }

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') settleSlide();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); restartTimer(); }));
  let pointerStart;
  stage.addEventListener('pointerdown', (event) => {
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(current + (deltaX < 0 ? 1 : -1));
      restartTimer();
    }
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
      restartTimer();
    }
  });

  function stopTimer() { clearInterval(timer); }
  function startTimer() {
    stopTimer();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 5000);
  }
  function restartTimer() { stopTimer(); startTimer(); }
  gallery.addEventListener('mouseenter', stopTimer);
  gallery.addEventListener('mouseleave', () => {
    if (!gallery.contains(document.activeElement)) startTimer();
  });
  gallery.addEventListener('focusin', stopTimer);
  gallery.addEventListener('focusout', (event) => {
    if (!gallery.contains(event.relatedTarget)) startTimer();
  });
  document.addEventListener('visibilitychange', restartTimer);
  reducedMotion.addEventListener('change', restartTimer);
  startTimer();
}

function setupHeroCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;

  const stage = carousel.querySelector('.hero-carousel-stage');
  const track = carousel.querySelector('.hero-carousel-track');
  const slides = [...carousel.querySelectorAll('.hero-carousel-slide')];
  const caption = carousel.querySelector('.hero-carousel-caption');
  const dots = [...carousel.querySelectorAll('[data-slide]')];
  let current = 0;
  let position = 1;
  let animating = false;
  let timer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateDetails() {
    caption.textContent = heroSlides[current].caption;
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== position)));
  }

  function showSlide(index) {
    if (animating) return;
    const next = (index + heroSlides.length) % heroSlides.length;
    if (next === current) return;
    position = next === 0 && current === heroSlides.length - 1 ? heroSlides.length + 1
      : next === heroSlides.length - 1 && current === 0 ? 0 : next + 1;
    current = next;
    animating = !reducedMotion.matches;
    track.style.transition = reducedMotion.matches ? 'none' : '';
    track.style.transform = `translateX(-${position * 100}%)`;
    updateDetails();
    if (reducedMotion.matches) settleSlide();
  }

  function settleSlide() {
    if (position === 0 || position === heroSlides.length + 1) {
      position = position === 0 ? heroSlides.length : 1;
      track.style.transition = 'none';
      track.style.transform = `translateX(-${position * 100}%)`;
      track.offsetWidth;
      track.style.transition = '';
    }
    animating = false;
    updateDetails();
  }

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') settleSlide();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
  let pointerStart;
  stage.addEventListener('pointerdown', (event) => {
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(current + (deltaX < 0 ? 1 : -1));
      restartTimer();
    }
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
      restartTimer();
    }
  });

  function stopTimer() { clearInterval(timer); }
  function startTimer() {
    stopTimer();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 5000);
  }
  function restartTimer() { stopTimer(); startTimer(); }
  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', () => {
    if (!carousel.contains(document.activeElement)) startTimer();
  });
  carousel.addEventListener('focusin', stopTimer);
  carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) startTimer();
  });
  dots.forEach((dot) => dot.addEventListener('click', restartTimer));
  document.addEventListener('visibilitychange', restartTimer);
  reducedMotion.addEventListener('change', restartTimer);
  startTimer();
}

function setupReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll(
    '.mission,.feature-links,.join-band,.object-item,.event-feature,.editorial-list article,.ado-feature,.ado-details,.members-opening,.groups article,.team-grid,.gallery-item'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 }
  );

  targets.forEach((el) => io.observe(el));
}

function setupGallery() {
  const items = [...document.querySelectorAll('[data-gallery]')], dialog = document.querySelector('#lightbox');

  if (!items.length) return;

  let current = 0;
  const order = items.map((item) => Number(item.dataset.gallery));

  const show = (i) => {
    current = (i + items.length) % items.length;
    const image = galleryItems[order[current]];
    dialog.querySelector('img').src = image[0];
    dialog.querySelector('img').alt = image[1];
    dialog.querySelector('figcaption').textContent = image[2];
  };

  items.forEach((item, i) =>
    item.addEventListener('click', () => {
      show(i);
      dialog.showModal();
    })
  );

  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

function setupStars() {
  const canvas = document.querySelector('#starfield');

  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w,
    h,
    stars = [],
    frame = 0,
    active = true,
    visible = false,
    running = false;

  function resize() {
    w = canvas.width = canvas.clientWidth * devicePixelRatio;
    h = canvas.height = canvas.clientHeight * devicePixelRatio;

    const count = Math.min(180, Math.max(70, Math.round(canvas.clientWidth / 8)));

    stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (i % 17 === 0 ? 1.55 : 0.55) * devicePixelRatio,
      z: 0.2 + Math.random() * 0.8,
      a: 0.22 + Math.random() * 0.65,
    }));

    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235,240,255,${s.a * (0.88 + 0.12 * Math.sin(frame * 0.015 + s.x))})`;
      ctx.fill();
    });
  }

  function tick() {
    if (!active || !visible) {
      running = false;
      return;
    }

    frame++;
    draw();
    requestAnimationFrame(tick);
  }

  function start() {
    if (active && visible && !running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver(
    (e) => {
      visible = e[0].isIntersecting;
      canvas.closest('.hero').classList.toggle('hero-out-of-view', !visible || document.hidden);
      start();
    },
    { threshold: 0 }
  );

  io.observe(canvas);
  addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    active = !document.hidden;
    canvas.closest('.hero').classList.toggle('hero-out-of-view', !visible || document.hidden);
    start();
  });

  resize();
}

