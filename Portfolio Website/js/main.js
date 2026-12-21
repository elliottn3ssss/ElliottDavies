const portfolioItems = [
  {
    title: "Live Event Tracking",
    tag: "Live Event Production",
    image: "assets/portfolio/live-event-tracking.jpeg",
    alt: "Live event tracking console illuminated in a dark production setting."
  },
  {
    title: "Champions for Kids 2026",
    description: "LED wall and stage production for Champions for Kids at Rogers Convention Center.",
    credit: "Avad3 with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/champions-for-kids-2026-led-wall.jpeg",
    alt: "Champions for Kids stage with a wide LED wall displaying a winter scene."
  },
  {
    title: "Champions for Kids — Stage Setup",
    description: "Behind-the-scenes view of the event's LED wall and stage setup at Rogers Convention Center.",
    credit: "Avad3 with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/champions-for-kids-2026-stage-setup.jpeg",
    alt: "Large LED wall and production equipment being set up for Champions for Kids."
  },
  {
    title: "Crystal Bridges — Building Bridges",
    description: "LED walls set for the Building Bridges event at Crystal Bridges.",
    credit: "Forge Productions with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/crystal-bridges-building-bridges-2026-led-walls.jpeg",
    alt: "Three Crystal Bridges displays onstage in the museum's event space."
  },
  {
    title: "Mercy Gala — O' Night Divine",
    description: "Event production for Mercy Gala's O' Night Divine at Rogers Convention Center.",
    credit: "Avad3 with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/mercy-gala-2026-o-night-divine.jpeg",
    alt: "Mercy Gala ballroom set with colorful event visuals across the stage and ceiling."
  },
  {
    title: "Mercy Gala - O' Night Divine",
    description: "Marquee lettering and event decor at the Mercy Gala at Rogers Convention Center.",
    credit: "Stellar Party Co",
    tag: "Live Event Production",
    image: "assets/portfolio/mercy-gala-2026-stellarpartyco-marquee-lettering.jpeg",
    alt: "Illuminated Mercy Ball marquee lettering surrounded by reflective decor."
  },
  {
    title: "Mercy Gala - O' Night Divine",
    description: "Commercial backdrop installations & vinyl at Rogers Convention Center.",
    credit: "Stellar Party Co",
    tag: "Live Event Production",
    image: "assets/portfolio/mercy-gala-o-divine-night-backdrop-vinyl.jpeg",
    alt: "Mercy Gala commercial backdrop installations and vinyl in the venue lobby."
  },
  {
    title: "UA Fall Commencements 2026",
    description: "Stage and venue setup for the University of Arkansas fall commencements at Bud Walton Arena.",
    credit: "Avad3 with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/ua-fall-commencements-2026.jpeg",
    alt: "University of Arkansas commencement venue with seating and stage screens."
  },
  {
    title: "Roller Red Carpet",
    description: "LED Wall & Stagecraft at Fayetteville Town Center.",
    credit: "Avad3 with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/roller-red-carpet-fayetteville-town-center.jpeg",
    alt: "Roller Red Carpet stage and runway with an LED wall at Fayetteville Town Center."
  },
  {
    title: "Live Event Pyrotechnics",
    description: "Pyrotechnics for live events.",
    credit: "Rockdove with Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/live-event-pyrotechnics-rockdove.jpeg",
    alt: "Pyrotechnics and red smoke over a stadium field during a live event."
  },
  {
    title: "Cosmic Canopy",
    description: "Outdoor Lighting Installation at Crystal Bridges.",
    credit: "Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/cosmic-canopy-outdoor-lighting-crystal-bridges.jpeg",
    alt: "Cosmic Canopy bench illuminated in blue and magenta outdoor lighting at Crystal Bridges."
  },
  {
    title: "Stagecraft — Walmart Amphitheatre",
    description: "Stagecraft at Walmart Amphitheatre.",
    credit: "AWE Local Crew",
    tag: "Live Event Production",
    image: "assets/portfolio/stagecraft-walmart-amphitheatre.jpeg",
    alt: "Concert stage with lighting, video screens, and audience at Walmart Amphitheatre."
  },
  {
    title: "Outdoor Venue Stagecraft",
    description: "Outdoor venue stagecraft at The Momentary.",
    credit: "Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/outdoor-venue-stagecraft-the-momentary.jpeg",
    alt: "Outdoor stage beneath a white canopy at The Momentary."
  },
  {
    title: "Heartland Summit",
    description: "Stagecraft and LED wall at The Record.",
    credit: "Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/heartland-summit-the-record.jpeg",
    alt: "Heartland Summit stage with LED walls and seating at The Record."
  },
  {
    title: "LED Warehouse",
    description: "Large-scale LED check-ins and inventory at Christ in Youth.",
    credit: "Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/led-warehouse-christ-in-youth.jpeg",
    alt: "LED panels and production equipment organized in a warehouse."
  },
  {
    title: "Theatre Seating & Stage Craft",
    description: "Theatre seating and stage craft at the Victory Theatre.",
    credit: "Ozark Production Services",
    tag: "Live Event Production",
    image: "assets/portfolio/theatre-seating-stagecraft-victory-theatre.jpeg",
    alt: "Theatre seating and stage lighting at the Victory Theatre."
  }
];

const audioTracks = [
  { title: "New Pair, Don't Care", role: "Tracked, Produced, Mixed, & Mastered", src: "assets/audio/new-pair-dont-care.mp3" },
  { title: "Neon Hours", role: "Tracked, Produced, Mixed, & Mastered", src: "assets/audio/ElliottDavies_NeonNours_Mastering Session 2026.9.mp3" }
];

const videos = [
  { id: "TPZcdZRf-rU", caption: "Live event stagecraft and LED video wall work." },
  { id: "hmObrynIyAg", caption: "LED Warehouse." }
];

const renderPortfolio = () => {
  const grid = document.querySelector("[data-portfolio-grid]");
  if (!grid) return;

  grid.insertAdjacentHTML(
    "afterbegin",
    portfolioItems
      .map(
        ({ title, description, credit, tag, image, alt }) => `
          <article class="project-card">
            <div class="project-media">
              <img src="${image}" alt="${alt}" loading="lazy" decoding="async" />
              <span class="project-tag">${tag}</span>
            </div>
            <div class="project-content">
              <h2>${title}</h2>
              ${description ? `<p>${description}</p>` : ""}
              ${credit ? `<p>Credit: ${credit}</p>` : ""}
            </div>
          </article>
        `
      )
      .join("")
  );
};

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
};

const initAudioPlayer = () => {
  const player = document.querySelector("[data-audio-player]");
  if (!player) return;

  const audio = player.querySelector("[data-audio-element]");
  const playButton = player.querySelector("[data-audio-play]");
  const playIcon = player.querySelector("[data-audio-play-icon]");
  const progress = player.querySelector("[data-audio-progress]");
  const title = player.querySelector("[data-audio-title]");
  const role = player.querySelector("[data-audio-role]");
  const currentTime = player.querySelector("[data-audio-current]");
  const duration = player.querySelector("[data-audio-duration]");
  const trackList = player.querySelector("[data-audio-track-list]");

  trackList.innerHTML = audioTracks
    .map(
      (track, index) => `
        <button class="audio-track${index === 0 ? " is-active" : ""}" type="button" data-track-index="${index}">
          <span class="audio-track-number">0${index + 1}</span>
          <span class="audio-track-info">
            <strong>${track.title}</strong>
            <small>${track.role}</small>
          </span>
          <span aria-hidden="true">↗</span>
        </button>
      `
    )
    .join("");

  const loadTrack = (index) => {
    const track = audioTracks[index];
    audio.src = track.src;
    title.textContent = track.title;
    role.textContent = track.role;
    progress.value = "0";
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    trackList.querySelectorAll(".audio-track").forEach((item, itemIndex) => {
      item.classList.toggle("is-active", itemIndex === index);
    });
  };

  playButton.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch((error) => {
        console.error("Unable to play the selected track.", error);
      });
    } else {
      audio.pause();
    }
  });

  progress.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });
  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    progress.value = audio.duration ? String((audio.currentTime / audio.duration) * 100) : "0";
    currentTime.textContent = formatTime(audio.currentTime);
  });
  audio.addEventListener("play", () => {
    playIcon.textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Pause selected track");
  });
  audio.addEventListener("pause", () => {
    playIcon.textContent = "▶";
    playButton.setAttribute("aria-label", "Play selected track");
  });
  trackList.addEventListener("click", (event) => {
    const trackButton = event.target.closest("[data-track-index]");
    if (trackButton) loadTrack(Number(trackButton.dataset.trackIndex));
  });

  loadTrack(0);
};

const renderVideos = () => {
  const grid = document.querySelector("[data-video-grid]");
  if (!grid) return;

  grid.innerHTML = videos
    .map(
      ({ id, caption }) => `
        <article class="video-card">
          <div class="video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${id}"
              title="${caption}"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
          <p>${caption}</p>
        </article>
      `
    )
    .join("");
};

const initMobileNavigation = () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
};

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

renderPortfolio();
initAudioPlayer();
renderVideos();
initMobileNavigation();
