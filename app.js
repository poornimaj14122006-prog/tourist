/**
 * VOYA — Curated Travel Selection Studio
 * Interactive destination filtering, custom trip configuration,
 * comparison matrix, style matcher, and shortlist persistence.
 */

const DESTINATIONS = [
  {
    id: "amalfi",
    name: "Amalfi Coast & Ravello",
    country: "Italy",
    vibe: "Coastal & Islands",
    styles: ["Luxury Retreat", "Slow & Wellness"],
    tier: "luxury",
    bestSeasons: ["Spring (Mar–May)", "Summer (Jun–Aug)", "Autumn (Sep–Nov)"],
    seasonLabel: "May – Oct",
    climate: "24°C Sunny Mediterranean",
    flightHours: 8.5,
    rating: 4.94,
    baseNightlyPerPerson: 285,
    baseFlightPerPerson: 720,
    image: "assets/amalfi.jpg",
    tagline: "Cliffside lemon terraces, Riva wooden boats, and pastel villages above the Tyrrhenian Sea.",
    quizProfile: { pace: "slow", climate: "warm", stay: "boutique" },
    stays: [
      {
        id: "amalfi-boutique",
        name: "Palazzo Miramare Cliff Suites",
        type: "Boutique Hotel",
        desc: "Sea-view balcony, infinity plunge pool & private beach club access.",
        nightlyDelta: 0
      },
      {
        id: "amalfi-villa",
        name: "Casa Limonaia Private Villa",
        type: "Private Villa",
        desc: "Restored 18th-century hillside estate with panoramic dining pergola.",
        nightlyDelta: 115
      },
      {
        id: "amalfi-sanctuary",
        name: "Ravello Belvedere Sanctuary",
        type: "Heritage Retreat",
        desc: "Cloistered garden suites perched 350m above Positano bay.",
        nightlyDelta: 75
      }
    ],
    addons: [
      { id: "capri-boat", name: "Private Riva Boat to Capri", desc: "Full-day skipper, hidden grottos & prosecco onboard.", price: 460, perPerson: false },
      { id: "lemon-cook", name: "Chef's Lemon Grove Cooking Class", desc: "Handmade pasta & limoncello tasting in Ravello.", price: 145, perPerson: true },
      { id: "path-gods", name: "Guided Path of the Gods Walk", desc: "Sunrise coastal trail with local historian & picnic.", price: 95, perPerson: true },
      { id: "pompeii-vip", name: "Private Pompeii & Vineyard Tour", desc: "After-hours archaeologist access + Mt. Vesuvius lunch.", price: 210, perPerson: true }
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Naples & Cliffside Check-In", detail: "Chauffeur coastal transfer along Sorrento Peninsula with sunset aperitivo." },
      { day: "Day 2", title: "Ravello Gardens & Terrace Dining", detail: "Morning stroll through Villa Cimbrone followed by sea-to-table tasting menu." },
      { day: "Day 3", title: "Tyrrhenian Sea Day", detail: "Cruise past Li Galli islets, anchor in turquoise coves, and explore Capri." },
      { day: "Day 4+", title: "Amalfi Artisans & Slow Mornings", detail: "Paper-mill heritage walk, beach club lounging, and twilight coastal farewell." }
    ]
  },
  {
    id: "kyoto",
    name: "Kyoto & Arashiyama",
    country: "Japan",
    vibe: "Cultural Cities",
    styles: ["Cultural Immersion", "Slow & Wellness"],
    tier: "boutique",
    bestSeasons: ["Spring (Mar–May)", "Autumn (Sep–Nov)"],
    seasonLabel: "Mar – May, Oct – Nov",
    climate: "18°C Crisp & Serene",
    flightHours: 12.5,
    rating: 4.97,
    baseNightlyPerPerson: 220,
    baseFlightPerPerson: 980,
    image: "assets/kyoto.svg",
    tagline: "Lantern-lit machiya lanes, mossy Zen temples, kaiseki artistry, and cedar-scented morning mist.",
    quizProfile: { pace: "culture", climate: "crisp", stay: "heritage" },
    stays: [
      {
        id: "kyoto-ryokan",
        name: "Higashiyama Cedar Ryokan",
        type: "Traditional Ryokan",
        desc: "Tatami suites, private hinoki cypress bath & seasonal kaiseki.",
        nightlyDelta: 45
      },
      {
        id: "kyoto-machiya",
        name: "Gion Artisanal Machiya",
        type: "Restored Townhouse",
        desc: "Private courtyard garden steps from Pontocho Alley.",
        nightlyDelta: 0
      },
      {
        id: "kyoto-river",
        name: "Arashiyama River Pavilion",
        type: "Design Sanctuary",
        desc: "Minimalist glass-and-bamboo suites along the Katsura River.",
        nightlyDelta: 90
      }
    ],
    addons: [
      { id: "tea-master", name: "Private Uji Matcha Tea Ceremony", desc: "Hosted inside a 300-year-old sub-temple garden.", price: 130, perPerson: true },
      { id: "nishiki-food", name: "Evening Gion & Nishiki Culinary Walk", desc: "Small-group sake pairing and izakaya hidden gems.", price: 125, perPerson: true },
      { id: "bamboo-dawn", name: "Dawn Bamboo Grove & Zen Meditation", desc: "Before-crowds walk with resident monk.", price: 110, perPerson: true },
      { id: "shinkansen-nara", name: "Nara & Uji Heritage Day Excursion", desc: "Private guide & express rail transfers.", price: 185, perPerson: true }
    ],
    itinerary: [
      { day: "Day 1", title: "Bullet Train Arrival & Lantern Walk", detail: "Check into your Gion quarter stay and dine along Shirakawa canal." },
      { day: "Day 2", title: "Dawn at Fushimi Inari & Higashiyama", detail: "Early vermilion torii ascent, Kiyomizu-dera views, and pottery studios." },
      { day: "Day 3", title: "Arashiyama Mist & Tea Ritual", detail: "Riverboat crossing, mossy temple gardens, and Uji matcha pairing." },
      { day: "Day 4+", title: "Philosopher's Path & Kaiseki Finale", detail: "Quiet canal strolls, Nishiki market tastings, and cedar onsen soak." }
    ]
  },
  {
    id: "alps",
    name: "Dolomites & Engadin Alps",
    country: "Switzerland & Italy",
    vibe: "Alpine & Peaks",
    styles: ["Adventure & Trek", "Luxury Retreat"],
    tier: "luxury",
    bestSeasons: ["Summer (Jun–Aug)", "Winter (Dec–Feb)", "Autumn (Sep–Nov)"],
    seasonLabel: "Year-Round",
    climate: "14°C Crisp Alpine Air",
    flightHours: 9.0,
    rating: 4.92,
    baseNightlyPerPerson: 265,
    baseFlightPerPerson: 790,
    image: "assets/alps.jpg",
    tagline: "Glass-and-timber chalets mirrored in glacial lakes, granite spires, and thermal spa rituals.",
    quizProfile: { pace: "active", climate: "crisp", stay: "heritage" },
    stays: [
      {
        id: "alps-chalet",
        name: "Lago Verde Timber Chalet",
        type: "Alpine Chalet",
        desc: "Floor-to-ceiling peak views, fireplace & cedar sauna deck.",
        nightlyDelta: 40
      },
      {
        id: "alps-lodge",
        name: "Cortina Design Mountain Lodge",
        type: "Boutique Lodge",
        desc: "Ski-in / trailhead access with indoor-outdoor thermal pool.",
        nightlyDelta: 0
      },
      {
        id: "alps-eco",
        name: "Sanctuary Rifugio High-Altitude",
        type: "Glass Eco-Suite",
        desc: "Stargazing roof, organic alpine kitchen & e-bike fleet.",
        nightlyDelta: 85
      }
    ],
    addons: [
      { id: "heli-peaks", name: "Panoramic Alpine Glacier Flight", desc: "35-minute helicopter sweep across jagged Dolomite ridges.", price: 390, perPerson: true },
      { id: "guided-ridge", name: "Private Ridge Trek & Mountain Hut Lunch", desc: "Tailored pace route with certified UIAGM mountain guide.", price: 165, perPerson: true },
      { id: "thermal-spa", name: "Alpine Forest Thermal Ritual", desc: "Private pine-infused steam, cold plunge & deep recovery massage.", price: 155, perPerson: true },
      { id: "bernina-rail", name: "First-Class Panoramic Glacier Rail", desc: "Reserved observation car with champagne alpine brunch.", price: 210, perPerson: true }
    ],
    itinerary: [
      { day: "Day 1", title: "Scenic Mountain Ascent", detail: "Arrive at your timber-and-glass sanctuary above the emerald lake." },
      { day: "Day 2", title: "High Meadow Trails & Rifugio Lunch", detail: "Cable-car ridge walk followed by wood-fired polenta and mountain cheeses." },
      { day: "Day 3", title: "Glacial Lake Kayak & Thermal Spa", detail: "Morning paddle on still water, afternoon cedar sauna and stargazing." },
      { day: "Day 4+", title: "Panoramic Rail & Alpine Villages", detail: "Leisurely valley rail journey and artisanal bakery tastings." }
    ]
  },
  {
    id: "wadi-rum",
    name: "Wadi Rum & Petra Sanctuary",
    country: "Jordan",
    vibe: "Desert & Sanctuary",
    styles: ["Adventure & Trek", "Cultural Immersion"],
    tier: "explorer",
    bestSeasons: ["Spring (Mar–May)", "Autumn (Sep–Nov)", "Winter (Dec–Feb)"],
    seasonLabel: "Oct – Apr",
    climate: "22°C Dry Golden Sun",
    flightHours: 10.0,
    rating: 4.89,
    baseNightlyPerPerson: 165,
    baseFlightPerPerson: 690,
    image: "assets/desert.jpg",
    tagline: "Lantern-lit desert camps beneath rose sandstone cliffs, ancient carved canyons, and Milky Way skies.",
    quizProfile: { pace: "active", climate: "arid", stay: "sanctuary" },
    stays: [
      {
        id: "rum-tent",
        name: "Moon Valley Luxury Tented Camp",
        type: "Desert Sanctuary",
        desc: "Private canvas suite with stargazing deck & Bedouin firepit.",
        nightlyDelta: 0
      },
      {
        id: "rum-dome",
        name: "Rose Cliff Panoramic Dome",
        type: "Stargazing Dome",
        desc: "Transparent night-sky roof nestled against towering canyon walls.",
        nightlyDelta: 60
      },
      {
        id: "rum-petra",
        name: "Petra Canyon Heritage Lodge",
        type: "Heritage Stone Lodge",
        desc: "Carved limestone suites minutes from the Siq entrance.",
        nightlyDelta: 30
      }
    ],
    addons: [
      { id: "petra-night", name: "Petra Back-Trail & Candlelit Treasury", desc: "Hidden Monastery approach with local Bedouin guide.", price: 140, perPerson: true },
      { id: "jeep-sunset", name: "Private 4x4 Red Dunes Sunset Expedition", desc: "Sandstone arches, canyon tea & dusk dune overlook.", price: 120, perPerson: false },
      { id: "astro-session", name: "Astronomer Deep-Sky Telescope Night", desc: "Guided desert stargazing with hot cardamom coffee.", price: 85, perPerson: true },
      { id: "hot-balloon", name: "Dawn Desert Hot-Air Balloon", desc: "Sunrise drift over sandstone mesas and crimson dunes.", price: 245, perPerson: true }
    ],
    itinerary: [
      { day: "Day 1", title: "Desert Threshold & Lantern Camp", detail: "Arrive at twilight as sandstone cliffs glow crimson around your camp." },
      { day: "Day 2", title: "Red Dunes & Ancient Petroglyphs", detail: "4x4 exploration across sweeping canyons and Bedouin zarb dinner under stars." },
      { day: "Day 3", title: "Petra's Hidden Mountain Trail", detail: "Enter via the back trail to the Monastery and descend past rose facades." },
      { day: "Day 4+", title: "Dawn Balloon & Dead Sea Float", detail: "Sunrise over the valley before optional mineral spa decompression." }
    ]
  },
  {
    id: "bali",
    name: "Ubud & Sidemen Valley",
    country: "Indonesia",
    vibe: "Tropical Jungle",
    styles: ["Slow & Wellness", "Luxury Retreat"],
    tier: "explorer",
    bestSeasons: ["Spring (Mar–May)", "Summer (Jun–Aug)", "Autumn (Sep–Nov)"],
    seasonLabel: "Apr – Oct",
    climate: "28°C Warm & Lush",
    flightHours: 14.5,
    rating: 4.91,
    baseNightlyPerPerson: 150,
    baseFlightPerPerson: 860,
    image: "assets/bali.svg",
    tagline: "Emerald rice terraces, jungle infinity pools, temple water blessings, and farm-to-leaf dining.",
    quizProfile: { pace: "slow", climate: "warm", stay: "sanctuary" },
    stays: [
      {
        id: "bali-jungle",
        name: "Ayung Canopy Infinity Sanctuary",
        type: "Eco-Luxury Retreat",
        desc: "Cantilevered bamboo villa with private plunge pool over rainforest.",
        nightlyDelta: 35
      },
      {
        id: "bali-terrace",
        name: "Sidemen Rice Terrace Pavilions",
        type: "Boutique Villas",
        desc: "Open-air teak suites facing Mt. Agung and quiet valley paths.",
        nightlyDelta: 0
      },
      {
        id: "bali-wellness",
        name: "Tirta Holistic Healing Estate",
        type: "Wellness Resort",
        desc: "Daily yoga shala, botanical spa & organic plant-forward kitchen.",
        nightlyDelta: 65
      }
    ],
    addons: [
      { id: "water-purify", name: "Private Temple Purification & Healer", desc: "Sacred spring ritual with cultural guide.", price: 95, perPerson: true },
      { id: "bali-cycle", name: "Sunrise Valley E-Bike & Village Coffee", desc: "Ride past terraced paddies and artisan silver workshops.", price: 85, perPerson: true },
      { id: "flower-spa", name: "2-Hour Balinese Flower Bath & Massage", desc: "Frangipani outdoor pavilion beside the river gorge.", price: 115, perPerson: true },
      { id: "private-chef", name: "Candlelit Jungle Deck Tasting Dinner", desc: "Five-course Indonesian archipelago menu for your group.", price: 180, perPerson: false }
    ],
    itinerary: [
      { day: "Day 1", title: "Rainforest Arrival & Sunset Plunge", detail: "Settle into your canopy terrace with ginger-lemongrass welcome ritual." },
      { day: "Day 2", title: "Emerald Terraces & Sacred Springs", detail: "Morning ridge walk through Sidemen followed by temple water blessing." },
      { day: "Day 3", title: "Artisan Craft & Botanical Spa", detail: "Batik workshop, organic spice garden lunch, and riverside massage." },
      { day: "Day 4+", title: "Mt. Batur Sunrise or Slow Pool Days", detail: "Choose volcanic sunrise views or unhurried reading beside the infinity pool." }
    ]
  },
  {
    id: "iceland",
    name: "Westfjords & South Coast",
    country: "Iceland",
    vibe: "Nordic & Aurora",
    styles: ["Adventure & Trek", "Slow & Wellness"],
    tier: "boutique",
    bestSeasons: ["Autumn (Sep–Nov)", "Winter (Dec–Feb)", "Summer (Jun–Aug)"],
    seasonLabel: "Sep – Mar (Aurora)",
    climate: "4°C Crisp & Dramatic",
    flightHours: 6.5,
    rating: 4.95,
    baseNightlyPerPerson: 240,
    baseFlightPerPerson: 610,
    image: "assets/iceland.svg",
    tagline: "Basalt sea cliffs, geothermal lagoons steaming under emerald auroras, and Nordic glass cabins.",
    quizProfile: { pace: "culture", climate: "crisp", stay: "boutique" },
    stays: [
      {
        id: "ice-glass",
        name: "Aurora Fjord Glass Cabins",
        type: "Nordic Glass Cabin",
        desc: "Heated panoramic glass roof & private outdoor geothermal tub.",
        nightlyDelta: 65
      },
      {
        id: "ice-design",
        name: "Reykjavik & Moss Design Hotel",
        type: "Boutique Hotel",
        desc: "Lava-field geothermal spa access and Nordic tasting kitchen.",
        nightlyDelta: 0
      },
      {
        id: "ice-lodge",
        name: "Black Sand Wilderness Lodge",
        type: "Remote Lodge",
        desc: "Minimalist cedar suites overlooking thundering coastal waterfalls.",
        nightlyDelta: 45
      }
    ],
    addons: [
      { id: "aurora-hunt", name: "Private Aurora Super-Jeep & Photographer", desc: "Real-time cloud-gap routing + pro night portraits.", price: 240, perPerson: false },
      { id: "glacier-ice", name: "Blue Ice Cave & Glacier Hike", desc: "Certified crampon trek inside luminous Vatnajökull ice.", price: 195, perPerson: true },
      { id: "geothermal-vip", name: "Sky & Forest Geothermal Ritual Pass", desc: "Seven-step cold plunge, steam & ocean-cliff lagoon.", price: 115, perPerson: true },
      { id: "whale-fjord", name: "Silent Electric Fjord Whale Sail", desc: "Humpback spotting & hot cinnamon buns onboard.", price: 130, perPerson: true }
    ],
    itinerary: [
      { day: "Day 1", title: "Lava Fields & Geothermal Soak", detail: "Land at Keflavík and unwind immediately in steaming mineral waters." },
      { day: "Day 2", title: "Waterfalls & Black Basalt Beaches", detail: "Walk behind Seljalandsfoss and watch Atlantic waves crash on Reynisfjara." },
      { day: "Day 3", title: "Glacier Lagoon & Aurora Watch", detail: "Drift past floating icebergs before an evening northern lights vigil." },
      { day: "Day 4+", title: "Westfjords & Reykjavík Café Culture", detail: "Scenic coastal drive, wool ateliers, and Nordic sourdough bakeries." }
    ]
  }
];

const TRANSPORT_OPTIONS = [
  { id: "economy", name: "Economy Saver", desc: "Checked bag + curated seat selection", pricePerPerson: 0 },
  { id: "premium", name: "Premium Comfort", desc: "Extra legroom, priority boarding & lounge", pricePerPerson: 290 },
  { id: "business", name: "Business Lie-Flat", desc: "Flat-bed cabin, dining & chauffeur transfer", pricePerPerson: 1150 },
  { id: "scenic", name: "Rail & Ferry Combo", desc: "Low-carbon regional rail + scenic arrival", pricePerPerson: -140 }
];

const MEAL_OPTIONS = [
  { id: "breakfast", name: "Artisan Breakfast", desc: "Daily local morning table", perNightPerPerson: 0 },
  { id: "halfboard", name: "Half-Board Culinary", desc: "Breakfast + 3-course regional dinner", perNightPerPerson: 65 },
  { id: "allinclusive", name: "All-Inclusive Curated", desc: "All dining, wines & minibar", perNightPerPerson: 130 }
];

// Global application state
const state = {
  search: "",
  vibe: "all",
  style: "all",
  tier: "all",
  month: "Flexible",
  duration: 7,
  travelers: 2,
  sort: "recommended",
  compareIds: [],
  highlightedId: null,
  quiz: { pace: "slow", climate: "warm", stay: "boutique" },
  shortlist: loadShortlist(),
  activeConfig: null // Holds current modal selection state
};

// DOM References
const els = {
  dockSearch: document.getElementById("dock-search"),
  dockStyle: document.getElementById("dock-style"),
  dockMonth: document.getElementById("dock-month"),
  dockDuration: document.getElementById("dock-duration"),
  heroTravelersVal: document.getElementById("hero-travelers-value"),
  heroTravelersMinus: document.getElementById("hero-travelers-minus"),
  heroTravelersPlus: document.getElementById("hero-travelers-plus"),
  heroMatchCount: document.getElementById("hero-match-count"),
  quickSelectorForm: document.getElementById("quick-selector-form"),
  vibePills: document.getElementById("vibe-pills"),
  tierToggles: document.getElementById("tier-toggles"),
  sortSelect: document.getElementById("sort-select"),
  resultsCountLabel: document.getElementById("results-count-label"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  grid: document.getElementById("destinations-grid"),
  emptyState: document.getElementById("empty-state"),
  matcherResultBox: document.getElementById("matcher-result-box"),
  compareTray: document.getElementById("compare-tray"),
  compareItemsPreview: document.getElementById("compare-items-preview"),
  compareCountBadge: document.getElementById("compare-count-badge"),
  shortlistCountBadge: document.getElementById("shortlist-count-badge"),
  configModal: document.getElementById("configurator-modal"),
  confirmModal: document.getElementById("confirmation-modal"),
  compareModal: document.getElementById("compare-modal"),
  shortlistDrawer: document.getElementById("shortlist-drawer"),
  toast: document.getElementById("toast-notification")
};

function loadShortlist() {
  try {
    const raw = localStorage.getItem("voya_shortlist_v1");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveShortlistToStorage() {
  try {
    localStorage.setItem("voya_shortlist_v1", JSON.stringify(state.shortlist));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function formatMoney(amount) {
  return "$" + Math.round(amount).toLocaleString("en-US");
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2800);
}

// Estimate card price using global duration + travelers
function estimateTripPrice(dest, duration = state.duration, travelers = state.travelers) {
  const stayCost = dest.baseNightlyPerPerson * duration * travelers;
  const flightCost = dest.baseFlightPerPerson * travelers;
  const total = stayCost + flightCost;
  return {
    total,
    perPerson: Math.round(total / travelers)
  };
}

function getFilteredDestinations() {
  const query = state.search.trim().toLowerCase();

  let list = DESTINATIONS.filter((dest) => {
    if (state.vibe !== "all" && dest.vibe !== state.vibe) return false;
    if (state.style !== "all" && !dest.styles.includes(state.style)) return false;
    if (state.tier !== "all" && dest.tier !== state.tier) return false;
    if (state.month !== "Flexible" && !dest.bestSeasons.includes(state.month)) return false;

    if (query) {
      const haystack = `${dest.name} ${dest.country} ${dest.vibe} ${dest.tagline} ${dest.styles.join(" ")}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => estimateTripPrice(a).perPerson - estimateTripPrice(b).perPerson);
      break;
    case "price-desc":
      list.sort((a, b) => estimateTripPrice(b).perPerson - estimateTripPrice(a).perPerson);
      break;
    case "flight-asc":
      list.sort((a, b) => a.flightHours - b.flightHours);
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

function hasActiveFilters() {
  return (
    state.search.trim() !== "" ||
    state.vibe !== "all" ||
    state.style !== "all" ||
    state.tier !== "all" ||
    state.month !== "Flexible"
  );
}

function resetAllFilters() {
  state.search = "";
  state.vibe = "all";
  state.style = "all";
  state.tier = "all";
  state.month = "Flexible";
  state.highlightedId = null;

  els.dockSearch.value = "";
  els.dockStyle.value = "all";
  els.dockMonth.value = "Flexible";

  document.querySelectorAll("#vibe-pills .filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.vibe === "all");
  });
  document.querySelectorAll("#tier-toggles .tier-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tier === "all");
  });

  renderAll();
}

function renderDestinations() {
  const list = getFilteredDestinations();
  const travelerWord = state.travelers === 1 ? "traveler" : "travelers";

  els.heroMatchCount.textContent = `${list.length} ${list.length === 1 ? "Trip" : "Trips"}`;
  els.resultsCountLabel.textContent = `Showing ${list.length} curated ${list.length === 1 ? "destination" : "destinations"} for ${state.travelers} ${travelerWord} · ${state.duration} nights`;
  els.resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters());

  if (list.length === 0) {
    els.grid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");

  els.grid.innerHTML = list
    .map((dest) => {
      const price = estimateTripPrice(dest);
      const isCompared = state.compareIds.includes(dest.id);
      const isSaved = state.shortlist.some((item) => item.destId === dest.id);
      const highlightClass = state.highlightedId === dest.id ? " is-highlighted" : "";

      return `
        <article class="dest-card${highlightClass}" data-id="${dest.id}">
          <div class="card-media">
            <img src="${dest.image}" alt="${dest.name}, ${dest.country}" loading="lazy" />
            <div class="card-badges">
              <span class="vibe-tag">${dest.vibe}</span>
              <button
                type="button"
                class="card-shortlist-icon ${isSaved ? "saved" : ""}"
                data-action="quick-save"
                data-id="${dest.id}"
                aria-label="${isSaved ? "Saved in shortlist" : "Save to shortlist"}"
                title="${isSaved ? "Saved in shortlist" : "Quick-save trip"}"
              >
                ${isSaved ? "♥" : "♡"}
              </button>
            </div>
            <span class="season-pill">Best: ${dest.seasonLabel}</span>
          </div>

          <div class="card-body">
            <div class="card-title-row">
              <div>
                <h3>${dest.name}</h3>
                <span class="card-country">${dest.country}</span>
              </div>
              <div class="card-rating" title="Traveler rating">
                <span>★</span> ${dest.rating.toFixed(2)}
              </div>
            </div>

            <p class="card-tagline">${dest.tagline}</p>

            <div class="card-specs">
              <span class="spec-chip">✈ ~${dest.flightHours}h flight</span>
              <span class="spec-chip">${dest.climate}</span>
              <span class="spec-chip">${dest.styles[0]}</span>
            </div>

            <div class="card-footer">
              <div class="price-block">
                <small>From / person (${state.duration} nights)</small>
                <strong>${formatMoney(price.perPerson)}</strong>
                <span class="total-sub">${formatMoney(price.total)} total (${state.travelers} ${travelerWord})</span>
              </div>

              <div class="card-actions">
                <button
                  type="button"
                  class="compare-toggle-btn ${isCompared ? "active" : ""}"
                  data-action="toggle-compare"
                  data-id="${dest.id}"
                >
                  ${isCompared ? "✓ Compare" : "+ Compare"}
                </button>
                <button
                  type="button"
                  class="btn btn-primary"
                  data-action="customize"
                  data-id="${dest.id}"
                >
                  Select Options
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Style Matcher Quiz computation
function renderStyleMatcher() {
  const scored = DESTINATIONS.map((dest) => {
    let score = 64;
    if (dest.quizProfile.pace === state.quiz.pace) score += 14;
    if (dest.quizProfile.climate === state.quiz.climate) score += 13;
    if (dest.quizProfile.stay === state.quiz.stay) score += 9;
    return { dest, score: Math.min(score, 99) };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  const price = estimateTripPrice(best.dest);

  els.matcherResultBox.innerHTML = `
    <img src="${best.dest.image}" alt="${best.dest.name}" class="match-preview-img" />
    <div class="match-preview-body">
      <span class="match-score-pill">${best.score}% Profile Match</span>
      <h3>${best.dest.name}, ${best.dest.country}</h3>
      <p>${best.dest.tagline}</p>
      <div class="card-specs">
        <span class="spec-chip">${best.dest.vibe}</span>
        <span class="spec-chip">From ${formatMoney(price.perPerson)} pp</span>
      </div>
      <div class="match-preview-actions">
        <button type="button" class="btn btn-accent" id="matcher-customize-btn" data-id="${best.dest.id}">
          Customize This Match
        </button>
        <button type="button" class="btn btn-primary-outline" id="matcher-highlight-btn" data-id="${best.dest.id}">
          Show in Grid
        </button>
      </div>
    </div>
  `;
}

// Compare Tray & Matrix
function renderCompareTray() {
  els.compareCountBadge.textContent = String(state.compareIds.length);

  if (state.compareIds.length === 0) {
    els.compareTray.classList.add("hidden");
    return;
  }

  els.compareTray.classList.remove("hidden");
  els.compareItemsPreview.innerHTML = state.compareIds
    .map((id) => {
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (!dest) return "";
      return `
        <span class="compare-chip">
          ${dest.name}
          <button type="button" data-remove-compare="${dest.id}" aria-label="Remove ${dest.name}">✕</button>
        </span>
      `;
    })
    .join("");
}

function toggleCompare(destId) {
  const idx = state.compareIds.indexOf(destId);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 3) {
      showToast("You can compare up to 3 destinations at once.");
      return;
    }
    state.compareIds.push(destId);
  }
  renderDestinations();
  renderCompareTray();
}

function openCompareModal() {
  if (state.compareIds.length === 0) {
    showToast("Select at least 1 destination with '+ Compare' first.");
    return;
  }

  const items = state.compareIds.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean);
  const wrap = document.getElementById("compare-table-wrap");

  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Trip Factor</th>
          ${items
            .map(
              (d) => `
            <td>
              <div class="compare-dest-head">
                <img src="${d.image}" alt="${d.name}" />
                <strong>${d.name}</strong>
                <span>${d.country}</span>
              </div>
            </td>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>Landscape Vibe</th>
          ${items.map((d) => `<td>${d.vibe}</td>`).join("")}
        </tr>
        <tr>
          <th>Best Travel Window</th>
          ${items.map((d) => `<td>${d.seasonLabel}</td>`).join("")}
        </tr>
        <tr>
          <th>Flight Duration</th>
          ${items.map((d) => `<td>~${d.flightHours} hours</td>`).join("")}
        </tr>
        <tr>
          <th>Climate</th>
          ${items.map((d) => `<td>${d.climate}</td>`).join("")}
        </tr>
        <tr>
          <th>Stay Options</th>
          ${items.map((d) => `<td>${d.stays.map((s) => s.type).join(", ")}</td>`).join("")}
        </tr>
        <tr>
          <th>Est. Price (${state.duration} nights)</th>
          ${items
            .map((d) => {
              const p = estimateTripPrice(d);
              return `<td><strong>${formatMoney(p.perPerson)}</strong> / person<br><small>${formatMoney(p.total)} total</small></td>`;
            })
            .join("")}
        </tr>
        <tr>
          <th>Action</th>
          ${items
            .map(
              (d) => `
            <td>
              <button type="button" class="btn btn-accent" data-compare-select="${d.id}">
                Customize Options
              </button>
            </td>
          `
            )
            .join("")}
        </tr>
      </tbody>
    </table>
  `;

  els.compareModal.classList.remove("hidden");
}

// Trip Selection Configurator Modal
function openConfigurator(destId, presetConfig = null) {
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return;

  state.activeConfig = presetConfig
    ? { ...presetConfig, addons: [...presetConfig.addons] }
    : {
        destId: dest.id,
        duration: state.duration,
        month: state.month === "Flexible" ? dest.bestSeasons[0] : state.month,
        travelers: state.travelers,
        transportId: "economy",
        stayId: dest.stays[0].id,
        mealId: "breakfast",
        addons: []
      };

  document.getElementById("modal-dest-img").src = dest.image;
  document.getElementById("modal-dest-img").alt = dest.name;
  document.getElementById("modal-dest-vibe").textContent = `${dest.vibe} · ${dest.country}`;
  document.getElementById("modal-dest-title").textContent = dest.name;
  document.getElementById("modal-dest-subtitle").textContent = dest.tagline;

  document.getElementById("cfg-duration").value = String(state.activeConfig.duration);
  document.getElementById("cfg-month").value = state.activeConfig.month;

  // Reset summary tab to Pricing
  switchSummaryTab("pricing");

  renderConfiguratorSections();
  els.configModal.classList.remove("hidden");
}

function calculateConfiguredTotals() {
  const cfg = state.activeConfig;
  const dest = DESTINATIONS.find((d) => d.id === cfg.destId);
  const stay = dest.stays.find((s) => s.id === cfg.stayId) || dest.stays[0];
  const transport = TRANSPORT_OPTIONS.find((t) => t.id === cfg.transportId) || TRANSPORT_OPTIONS[0];
  const meal = MEAL_OPTIONS.find((m) => m.id === cfg.mealId) || MEAL_OPTIONS[0];

  const accommodationCost = (dest.baseNightlyPerPerson + stay.nightlyDelta) * cfg.duration * cfg.travelers;
  const flightCost = (dest.baseFlightPerPerson + transport.pricePerPerson) * cfg.travelers;
  const mealCost = meal.perNightPerPerson * cfg.duration * cfg.travelers;

  let addonsCost = 0;
  const selectedAddonObjs = [];
  cfg.addons.forEach((addonId) => {
    const found = dest.addons.find((a) => a.id === addonId);
    if (found) {
      const cost = found.perPerson ? found.price * cfg.travelers : found.price;
      addonsCost += cost;
      selectedAddonObjs.push({ ...found, computedCost: cost });
    }
  });

  const conciergeFee = 95;
  const total = accommodationCost + flightCost + mealCost + addonsCost + conciergeFee;

  return {
    dest,
    stay,
    transport,
    meal,
    accommodationCost,
    flightCost,
    mealCost,
    addonsCost,
    selectedAddonObjs,
    conciergeFee,
    total,
    perPerson: Math.round(total / cfg.travelers)
  };
}

function renderConfiguratorSections() {
  const cfg = state.activeConfig;
  const calc = calculateConfiguredTotals();
  const { dest } = calc;

  const travelerWord = cfg.travelers === 1 ? "Traveler" : "Travelers";
  document.getElementById("cfg-travelers-display").textContent = `${cfg.travelers} ${travelerWord}`;

  // 2. Transport Class
  document.getElementById("cfg-transport-options").innerHTML = TRANSPORT_OPTIONS.map((opt) => {
    const isSelected = cfg.transportId === opt.id;
    const priceLabel =
      opt.pricePerPerson === 0
        ? "Included"
        : opt.pricePerPerson > 0
          ? `+${formatMoney(opt.pricePerPerson)}/pp`
          : `−${formatMoney(Math.abs(opt.pricePerPerson))}/pp`;

    return `
      <button type="button" class="choice-card ${isSelected ? "selected" : ""}" data-cfg-transport="${opt.id}">
        <div class="choice-top">
          <span>${opt.name}</span>
          <span class="choice-price">${priceLabel}</span>
        </div>
        <span class="choice-desc">${opt.desc}</span>
      </button>
    `;
  }).join("");

  // 3. Stays
  document.getElementById("cfg-stay-options").innerHTML = dest.stays
    .map((stay) => {
      const isSelected = cfg.stayId === stay.id;
      const nightlyPerPerson = dest.baseNightlyPerPerson + stay.nightlyDelta;
      return `
        <button type="button" class="stay-card ${isSelected ? "selected" : ""}" data-cfg-stay="${stay.id}">
          <div class="stay-info">
            <strong>${stay.name}</strong>
            <small>${stay.type} · ${stay.desc}</small>
          </div>
          <div class="stay-rate">
            <strong>${formatMoney(nightlyPerPerson)} / night</strong>
            <span>per person</span>
          </div>
        </button>
      `;
    })
    .join("");

  // 4. Meal Plans
  document.getElementById("cfg-meal-options").innerHTML = MEAL_OPTIONS.map((meal) => {
    const isSelected = cfg.mealId === meal.id;
    const label = meal.perNightPerPerson === 0 ? "Included" : `+${formatMoney(meal.perNightPerPerson)}/nt pp`;
    return `
      <button type="button" class="choice-card ${isSelected ? "selected" : ""}" data-cfg-meal="${meal.id}">
        <div class="choice-top">
          <span>${meal.name}</span>
          <span class="choice-price">${label}</span>
        </div>
        <span class="choice-desc">${meal.desc}</span>
      </button>
    `;
  }).join("");

  // 5. Curated Add-ons
  document.getElementById("cfg-addon-options").innerHTML = dest.addons
    .map((addon) => {
      const isSelected = cfg.addons.includes(addon.id);
      const priceLabel = addon.perPerson ? `+${formatMoney(addon.price)}/pp` : `+${formatMoney(addon.price)} group`;
      return `
        <button type="button" class="addon-card ${isSelected ? "selected" : ""}" data-cfg-addon="${addon.id}">
          <span class="addon-check" aria-hidden="true">${isSelected ? "✓" : ""}</span>
          <div>
            <div class="choice-top">
              <span>${addon.name}</span>
              <span class="choice-price">${priceLabel}</span>
            </div>
            <span class="choice-desc">${addon.desc}</span>
          </div>
        </button>
      `;
    })
    .join("");

  renderConfiguratorSummary(calc);
}

function renderConfiguratorSummary(calc) {
  const cfg = state.activeConfig;
  const { dest, stay, transport, meal } = calc;

  document.getElementById("sum-dest-name").textContent = `${dest.name}, ${dest.country}`;
  document.getElementById("sum-meta-line").textContent = `${cfg.duration} Nights · ${cfg.travelers} ${cfg.travelers === 1 ? "Traveler" : "Travelers"} · ${cfg.month}`;

  const rows = [
    { label: `Stay (${stay.type} × ${cfg.duration} nights)`, val: formatMoney(calc.accommodationCost) },
    { label: `Arrival (${transport.name})`, val: formatMoney(calc.flightCost) },
    { label: `Dining (${meal.name})`, val: calc.mealCost > 0 ? formatMoney(calc.mealCost) : "Included" },
    {
      label: `Experiences (${calc.selectedAddonObjs.length} selected)`,
      val: calc.addonsCost > 0 ? formatMoney(calc.addonsCost) : "$0"
    },
    { label: "24/7 Local Concierge & Planning", val: formatMoney(calc.conciergeFee) }
  ];

  document.getElementById("sum-breakdown").innerHTML = rows
    .map(
      (r) => `
      <div class="price-row">
        <dt>${r.label}</dt>
        <dd>${r.val}</dd>
      </div>
    `
    )
    .join("");

  document.getElementById("sum-total-price").textContent = formatMoney(calc.total);
  document.getElementById("sum-per-person").textContent = `${formatMoney(calc.perPerson)} per person`;

  document.getElementById("sum-perks").innerHTML = `
    <strong>Included in your selection:</strong>
    <span>• Flexible date shift up to 21 days prior</span>
    <span>• Private airport/station meet &amp; greet</span>
    <span>• ${stay.name} priority check-in</span>
  `;

  // Render Sample Itinerary tab
  document.getElementById("itinerary-intro").textContent = `Tailored ${cfg.duration}-night rhythm featuring ${stay.name}${
    calc.selectedAddonObjs.length > 0 ? ` + ${calc.selectedAddonObjs.map((a) => a.name).join(", ")}` : ""
  }.`;

  const itineraryItems = [...dest.itinerary];
  if (calc.selectedAddonObjs.length > 0) {
    itineraryItems.push({
      day: "Custom Experiences",
      title: calc.selectedAddonObjs.map((a) => a.name).join(" & "),
      detail: "Scheduled privately around your preferred pace and weather window."
    });
  }

  document.getElementById("itinerary-timeline").innerHTML = itineraryItems
    .map(
      (item) => `
      <li>
        <strong>${item.day} — ${item.title}</strong>
        <span>${item.detail}</span>
      </li>
    `
    )
    .join("");
}

function switchSummaryTab(tabName) {
  document.querySelectorAll(".summary-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.getElementById("tab-pricing").classList.toggle("active", tabName === "pricing");
  document.getElementById("tab-itinerary").classList.toggle("active", tabName === "itinerary");
}

function saveCurrentConfigToShortlist() {
  if (!state.activeConfig) return;
  const calc = calculateConfiguredTotals();
  const entry = {
    uid: `${state.activeConfig.destId}-${Date.now()}`,
    ...state.activeConfig,
    addons: [...state.activeConfig.addons],
    destName: calc.dest.name,
    country: calc.dest.country,
    image: calc.dest.image,
    stayName: calc.stay.name,
    transportName: calc.transport.name,
    total: calc.total
  };

  // Replace existing entry for same destination if already saved, or prepend
  state.shortlist = [entry, ...state.shortlist.filter((s) => s.destId !== entry.destId)];
  saveShortlistToStorage();
  renderShortlistBadge();
  renderDestinations();
  showToast(`Saved ${calc.dest.name} configuration to shortlist.`);
}

function quickToggleShortlist(destId) {
  const exists = state.shortlist.find((s) => s.destId === destId);
  if (exists) {
    state.shortlist = state.shortlist.filter((s) => s.destId !== destId);
    saveShortlistToStorage();
    renderShortlistBadge();
    renderDestinations();
    showToast("Removed from saved trips.");
    return;
  }

  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return;
  const est = estimateTripPrice(dest);
  state.shortlist.unshift({
    uid: `${dest.id}-${Date.now()}`,
    destId: dest.id,
    duration: state.duration,
    month: state.month === "Flexible" ? dest.bestSeasons[0] : state.month,
    travelers: state.travelers,
    transportId: "economy",
    stayId: dest.stays[0].id,
    mealId: "breakfast",
    addons: [],
    destName: dest.name,
    country: dest.country,
    image: dest.image,
    stayName: dest.stays[0].name,
    transportName: "Economy Saver",
    total: est.total + 95
  });
  saveShortlistToStorage();
  renderShortlistBadge();
  renderDestinations();
  showToast(`Saved ${dest.name} to your shortlist.`);
}

function renderShortlistBadge() {
  els.shortlistCountBadge.textContent = String(state.shortlist.length);
}

function renderShortlistDrawer() {
  const body = document.getElementById("shortlist-body");
  if (state.shortlist.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✦</div>
        <h3>No saved selections yet</h3>
        <p>Tap the heart icon on any destination or save a customized trip to revisit it here.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = state.shortlist
    .map(
      (item) => `
      <article class="saved-trip-card">
        <div class="saved-trip-top">
          <img src="${item.image}" alt="${item.destName}" />
          <div class="saved-trip-meta">
            <strong>${item.destName}, ${item.country}</strong>
            <span>${item.duration} nights · ${item.travelers} travelers · ${item.month}</span>
            <span>${item.stayName} · ${item.transportName}</span>
          </div>
        </div>
        <div class="saved-trip-actions">
          <strong>${formatMoney(item.total)} est.</strong>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-ghost" data-remove-saved="${item.uid}">Remove</button>
            <button type="button" class="btn btn-primary" data-load-saved="${item.uid}">Edit Options</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openConfirmationPass() {
  const calc = calculateConfiguredTotals();
  const cfg = state.activeConfig;
  const ref = "VOYA-" + Math.random().toString(36).substring(2, 7).toUpperCase();

  document.getElementById("confirm-ref-code").textContent = `Reference: ${ref} · Created ${new Date().toLocaleDateString()}`;

  const addonsList =
    calc.selectedAddonObjs.length > 0 ? calc.selectedAddonObjs.map((a) => a.name).join(", ") : "None selected";

  document.getElementById("confirm-body").innerHTML = `
    <div class="confirm-row"><span>Destination</span><strong>${calc.dest.name}, ${calc.dest.country}</strong></div>
    <div class="confirm-row"><span>Schedule</span><strong>${cfg.duration} Nights · ${cfg.month}</strong></div>
    <div class="confirm-row"><span>Party Size</span><strong>${cfg.travelers} ${cfg.travelers === 1 ? "Traveler" : "Travelers"}</strong></div>
    <div class="confirm-row"><span>Arrival &amp; Cabin</span><strong>${calc.transport.name}</strong></div>
    <div class="confirm-row"><span>Selected Stay</span><strong>${calc.stay.name} (${calc.stay.type})</strong></div>
    <div class="confirm-row"><span>Dining Plan</span><strong>${calc.meal.name}</strong></div>
    <div class="confirm-row"><span>Curated Add-Ons</span><strong>${addonsList}</strong></div>
    <div class="confirm-row"><span>Estimated Total</span><strong style="color:var(--teal); font-size:1.1rem;">${formatMoney(calc.total)} (${formatMoney(calc.perPerson)}/pp)</strong></div>
  `;

  els.configModal.classList.add("hidden");
  els.confirmModal.classList.remove("hidden");
  saveCurrentConfigToShortlist();
}

function renderAll() {
  const travelerWord = state.travelers === 1 ? "Adult" : "Adults";
  els.heroTravelersVal.textContent = `${state.travelers} ${travelerWord}`;
  renderDestinations();
  renderStyleMatcher();
  renderCompareTray();
  renderShortlistBadge();
}

// Event Listeners
function bindEvents() {
  // Hero Quick Selector
  els.dockSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDestinations();
  });

  els.dockStyle.addEventListener("change", (e) => {
    state.style = e.target.value;
    renderDestinations();
  });

  els.dockMonth.addEventListener("change", (e) => {
    state.month = e.target.value;
    renderDestinations();
  });

  els.dockDuration.addEventListener("change", (e) => {
    state.duration = Number(e.target.value);
    renderAll();
  });

  els.heroTravelersMinus.addEventListener("click", () => {
    if (state.travelers > 1) {
      state.travelers -= 1;
      renderAll();
    }
  });

  els.heroTravelersPlus.addEventListener("click", () => {
    if (state.travelers < 10) {
      state.travelers += 1;
      renderAll();
    }
  });

  els.quickSelectorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
  });

  // Vibe Pills
  els.vibePills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    state.vibe = btn.dataset.vibe;
    els.vibePills.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderDestinations();
  });

  // Budget Tier Toggles
  els.tierToggles.addEventListener("click", (e) => {
    const btn = e.target.closest(".tier-btn");
    if (!btn) return;
    state.tier = btn.dataset.tier;
    els.tierToggles.querySelectorAll(".tier-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderDestinations();
  });

  // Sort
  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderDestinations();
  });

  // Resets
  els.resetFiltersBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  // Destination Grid Actions
  els.grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "customize") openConfigurator(id);
    if (action === "toggle-compare") toggleCompare(id);
    if (action === "quick-save") quickToggleShortlist(id);
  });

  // Style Matcher Quiz
  document.querySelectorAll(".quiz-options").forEach((group) => {
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".quiz-chip");
      if (!chip) return;
      const quizKey = group.dataset.quiz;
      state.quiz[quizKey] = chip.dataset.val;
      group.querySelectorAll(".quiz-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderStyleMatcher();
    });
  });

  els.matcherResultBox.addEventListener("click", (e) => {
    const customBtn = e.target.closest("#matcher-customize-btn");
    if (customBtn) {
      openConfigurator(customBtn.dataset.id);
      return;
    }
    const highlightBtn = e.target.closest("#matcher-highlight-btn");
    if (highlightBtn) {
      resetAllFilters();
      state.highlightedId = highlightBtn.dataset.id;
      renderDestinations();
      const card = els.grid.querySelector(`[data-id="${highlightBtn.dataset.id}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // Compare Tray & Header
  els.compareItemsPreview.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-compare]");
    if (btn) toggleCompare(btn.dataset.removeCompare);
  });

  document.getElementById("clear-compare-btn").addEventListener("click", () => {
    state.compareIds = [];
    renderDestinations();
    renderCompareTray();
  });

  document.getElementById("open-compare-modal-btn").addEventListener("click", openCompareModal);
  document.getElementById("open-compare-header").addEventListener("click", openCompareModal);

  document.getElementById("compare-table-wrap").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-compare-select]");
    if (!btn) return;
    els.compareModal.classList.add("hidden");
    openConfigurator(btn.dataset.compareSelect);
  });

  // Configurator Controls
  document.getElementById("close-configurator-btn").addEventListener("click", () => {
    els.configModal.classList.add("hidden");
  });

  document.getElementById("cfg-duration").addEventListener("change", (e) => {
    if (!state.activeConfig) return;
    state.activeConfig.duration = Number(e.target.value);
    renderConfiguratorSections();
  });

  document.getElementById("cfg-month").addEventListener("change", (e) => {
    if (!state.activeConfig) return;
    state.activeConfig.month = e.target.value;
    renderConfiguratorSections();
  });

  document.getElementById("cfg-travelers-minus").addEventListener("click", () => {
    if (state.activeConfig && state.activeConfig.travelers > 1) {
      state.activeConfig.travelers -= 1;
      renderConfiguratorSections();
    }
  });

  document.getElementById("cfg-travelers-plus").addEventListener("click", () => {
    if (state.activeConfig && state.activeConfig.travelers < 10) {
      state.activeConfig.travelers += 1;
      renderConfiguratorSections();
    }
  });

  els.configModal.addEventListener("click", (e) => {
    if (e.target === els.configModal) {
      els.configModal.classList.add("hidden");
      return;
    }

    const transportBtn = e.target.closest("[data-cfg-transport]");
    if (transportBtn && state.activeConfig) {
      state.activeConfig.transportId = transportBtn.dataset.cfgTransport;
      renderConfiguratorSections();
      return;
    }

    const stayBtn = e.target.closest("[data-cfg-stay]");
    if (stayBtn && state.activeConfig) {
      state.activeConfig.stayId = stayBtn.dataset.cfgStay;
      renderConfiguratorSections();
      return;
    }

    const mealBtn = e.target.closest("[data-cfg-meal]");
    if (mealBtn && state.activeConfig) {
      state.activeConfig.mealId = mealBtn.dataset.cfgMeal;
      renderConfiguratorSections();
      return;
    }

    const addonBtn = e.target.closest("[data-cfg-addon]");
    if (addonBtn && state.activeConfig) {
      const id = addonBtn.dataset.cfgAddon;
      const idx = state.activeConfig.addons.indexOf(id);
      if (idx >= 0) state.activeConfig.addons.splice(idx, 1);
      else state.activeConfig.addons.push(id);
      renderConfiguratorSections();
      return;
    }

    const tabBtn = e.target.closest(".summary-tab");
    if (tabBtn) {
      switchSummaryTab(tabBtn.dataset.tab);
    }
  });

  document.getElementById("save-shortlist-modal-btn").addEventListener("click", saveCurrentConfigToShortlist);
  document.getElementById("confirm-selection-btn").addEventListener("click", openConfirmationPass);

  // Confirmation Modal
  document.getElementById("close-confirmation-btn").addEventListener("click", () => {
    els.confirmModal.classList.add("hidden");
  });
  document.getElementById("confirm-done-btn").addEventListener("click", () => {
    els.confirmModal.classList.add("hidden");
  });
  document.getElementById("confirm-print-btn").addEventListener("click", () => {
    window.print();
  });

  // Compare Modal Close
  document.getElementById("close-compare-btn").addEventListener("click", () => {
    els.compareModal.classList.add("hidden");
  });
  els.compareModal.addEventListener("click", (e) => {
    if (e.target === els.compareModal) els.compareModal.classList.add("hidden");
  });

  // Shortlist Drawer
  const openDrawer = () => {
    renderShortlistDrawer();
    els.shortlistDrawer.classList.remove("hidden");
  };

  document.getElementById("open-shortlist-btn").addEventListener("click", openDrawer);
  document.getElementById("footer-shortlist-link").addEventListener("click", openDrawer);
  document.getElementById("close-shortlist-btn").addEventListener("click", () => {
    els.shortlistDrawer.classList.add("hidden");
  });
  els.shortlistDrawer.addEventListener("click", (e) => {
    if (e.target === els.shortlistDrawer) els.shortlistDrawer.classList.add("hidden");
  });

  document.getElementById("shortlist-body").addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-saved]");
    if (removeBtn) {
      state.shortlist = state.shortlist.filter((s) => s.uid !== removeBtn.dataset.removeSaved);
      saveShortlistToStorage();
      renderShortlistDrawer();
      renderShortlistBadge();
      renderDestinations();
      return;
    }

    const loadBtn = e.target.closest("[data-load-saved]");
    if (loadBtn) {
      const found = state.shortlist.find((s) => s.uid === loadBtn.dataset.loadSaved);
      if (!found) return;
      els.shortlistDrawer.classList.add("hidden");
      openConfigurator(found.destId, found);
    }
  });

  // Escape key closes open modals/drawers
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    els.configModal.classList.add("hidden");
    els.confirmModal.classList.add("hidden");
    els.compareModal.classList.add("hidden");
    els.shortlistDrawer.classList.add("hidden");
  });
}

// Boot
bindEvents();
renderAll();
