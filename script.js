/**
 * Jazz Coffee – Digital Menu Experience
 * ════════════════════════════════════════════════════════════
 *
 * QUICK SETUP:
 *  1. Set WHATSAPP_NUMBER to the restaurant's number (digits only)
 *  2. Edit menuItems array — name, description, price, category,
 *     image URL, emoji fallback, featured flag
 *  3. Mark up to 6 items with  featured: true  for Chef's Picks
 *
 * CATEGORIES: "coffee" | "food" | "drinks" | "desserts"
 * ════════════════════════════════════════════════════════════
 */

/* ── CONFIG ──────────────────────────────────────── */
const WHATSAPP_NUMBER = "251982206247";   // ← replace with real number
const CURRENCY        = "ETB";
const RESTAURANT_NAME = "Jazz Coffee";


/* ── RESTAURANT LOCATION ────────────────────────── */
const RESTAURANT_LOCATION = {
    address: "Kebele 17, Mekelle, Tigray, Ethiopia",
    latitude: 13.48743,
    longitude: 39.47186,
    mapUrl: "https://www.google.com/maps?q=13.48743,39.47186"
};


/* ── MENU DATA ───────────────────────────────────── */
const menuItems = [

  // ── COFFEE ────────────────────────────────────────────────────────────
  {
    id: 1,
    name: "Ethiopian Bunna",
    description: "Traditional ceremony coffee roasted tableside, brewed in a clay jebena pot. Rich & ceremonial.",
    price: 65,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=72",
    emoji: "☕",
    featured: true
  },
  {
    id: 2,
    name: "Jazz Signature Latte",
    description: "Our house espresso blend with velvety steamed milk and a roasted hazelnut swirl.",
    price: 90,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=72",
    emoji: "☕",
    featured: true
  },
  {
    id: 3,
    name: "Cold Brew Pour",
    description: "16-hour cold-steeped Ethiopian Yirgacheffe. Smooth, low-acid, served over clear ice.",
    price: 95,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=72",
    emoji: "🧊",
    featured: false
  },
  {
    id: 4,
    name: "Macchiato",
    description: "A bold double shot of espresso with a touch of perfectly foamed whole milk.",
    price: 55,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&q=72",
    emoji: "☕",
    featured: false
  },
  {
    id: 5,
    name: "Spiced Cardamom Coffee",
    description: "Single-origin espresso infused with green cardamom pods and a hint of cinnamon.",
    price: 80,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=72",
    emoji: "☕",
    featured: false
  },

  // ── FOOD ──────────────────────────────────────────────────────────────
  {
    id: 6,
    name: "Garden Avocado Toast",
    description: "Thick sourdough, smashed avocado, poached egg, micro herbs from our rooftop garden.",
    price: 185,
    category: "food",
    image: "https://images.unsplash.com/photo-1603046891744-1f7ac1779e4a?w=500&q=72",
    emoji: "🥑",
    featured: true
  },
  {
    id: 7,
    name: "Tibs Platter",
    description: "Sautéed tenderloin with rosemary, jalapeño & caramelised onions. Served with injera.",
    price: 310,
    category: "food",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=72",
    emoji: "🍽",
    featured: true
  },
  {
    id: 8,
    name: "Rooftop Breakfast Board",
    description: "Scrambled eggs, cheese, fresh tomatoes, olives, honey, and house-baked bread.",
    price: 240,
    category: "food",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=500&q=72",
    emoji: "🍳",
    featured: false
  },
  {
    id: 9,
    name: "Garden Salad Bowl",
    description: "Seasonal rooftop greens, cherry tomatoes, cucumber, red onion & balsamic vinaigrette.",
    price: 155,
    category: "food",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=72",
    emoji: "🥗",
    featured: false
  },
  {
    id: 10,
    name: "Grilled Chicken Wrap",
    description: "Herb-marinated chicken, crisp lettuce, sun-dried tomato, and garlic aioli in a warm wrap.",
    price: 220,
    category: "food",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500&q=72",
    emoji: "🌯",
    featured: false
  },

  // ── DRINKS ────────────────────────────────────────────────────────────
  {
    id: 11,
    name: "Fresh Avocado Juice",
    description: "Thick blended avocado with a hint of cane sugar and a squeeze of lemon.",
    price: 95,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1638176066959-e3b4e5a41a7c?w=500&q=72",
    emoji: "🥤",
    featured: true
  },
  {
    id: 12,
    name: "Rooftop Sunset Mocktail",
    description: "Passionfruit, mango, hibiscus, fresh ginger & soda. Our signature non-alcoholic blend.",
    price: 120,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&q=72",
    emoji: "🍹",
    featured: true
  },
  {
    id: 13,
    name: "Fresh-Squeezed OJ",
    description: "Pure Valencia oranges, squeezed to order. No sugar, no water. Just sunshine.",
    price: 75,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=72",
    emoji: "🍊",
    featured: false
  },
  {
    id: 14,
    name: "Tej – Honey Wine",
    description: "Ethiopian heritage honey mead, lightly sparkling. Served in a traditional berele glass.",
    price: 130,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=72",
    emoji: "🍯",
    featured: false
  },
  {
    id: 15,
    name: "Hibiscus Iced Tea",
    description: "Dried hibiscus petals steeped with ginger and mint. Refreshing and naturally vibrant red.",
    price: 70,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=500&q=72",
    emoji: "🌺",
    featured: false
  },

  // ── DESSERTS ──────────────────────────────────────────────────────────
  {
    id: 16,
    name: "Coffee Tiramisu",
    description: "Mascarpone cream soaked in house espresso, dusted with Ethiopian cacao powder.",
    price: 135,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=72",
    emoji: "🍮",
    featured: true
  },
  {
    id: 17,
    name: "Honey & Walnut Baklava",
    description: "Crisp filo layers with crushed walnuts and local Ethiopian forest honey syrup.",
    price: 110,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&q=72",
    emoji: "🍯",
    featured: false
  },
  {
    id: 18,
    name: "Garden Fruit Plate",
    description: "Seasonal papaya, mango, banana & watermelon with a lime-mint drizzle.",
    price: 95,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500&q=72",
    emoji: "🍓",
    featured: false
  },
  {
    id: 19,
    name: "Dark Chocolate Fondant",
    description: "Warm lava cake with a molten 70% cocoa center. Paired with house vanilla cream.",
    price: 155,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=72",
    emoji: "🍫",
    featured: false
  }
];

/* ════════════════════════════════════════════════════════════
   CART STATE
════════════════════════════════════════════════════════════ */
const cart = new Map(); // Map<itemId, quantity>

const cartCount = () => {
  let n = 0;
  cart.forEach(q => n += q);
  return n;
};

const cartTotal = () => {
  let t = 0;
  cart.forEach((qty, id) => {
    const item = getItem(id);
    if (item) t += item.price * qty;
  });
  return t;
};

const getItem = id => menuItems.find(i => i.id === id);

/* ════════════════════════════════════════════════════════════
   DOM REFS
════════════════════════════════════════════════════════════ */
const menuGrid      = document.getElementById("menuGrid");
const featuredScroll= document.getElementById("featuredScroll");
const catBtns       = document.querySelectorAll(".cat-btn");
const fab           = document.getElementById("fab");
const fabBadge      = document.getElementById("fabBadge");
const cartDrawer    = document.getElementById("cartDrawer");
const cartBackdrop  = document.getElementById("cartBackdrop");
const cartClose     = document.getElementById("cartClose");
const cartItemsEl   = document.getElementById("cartItems");
const cartTotalEl   = document.getElementById("cartTotal");
const btnWhatsapp   = document.getElementById("btnWhatsapp");

/* ════════════════════════════════════════════════════════════
   XSS GUARD
════════════════════════════════════════════════════════════ */


/* ── GOOGLE MAPS LOCATION ───────────────────────── */
const locationMapLink = document.getElementById("locationMapLink");

if (locationMapLink) {
    locationMapLink.href = RESTAURANT_LOCATION.mapUrl;
    locationMapLink.target = "_blank";
    locationMapLink.rel = "noopener noreferrer";
}

const esc = str =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/* ════════════════════════════════════════════════════════════
   FEATURED STRIP
════════════════════════════════════════════════════════════ */
function renderFeatured() {
  const items = menuItems.filter(i => i.featured);
  featuredScroll.innerHTML = "";

  items.forEach(item => {
    const chip = document.createElement("div");
    chip.className = "feat-chip";
    chip.setAttribute("role", "button");
    chip.setAttribute("tabindex", "0");
    chip.setAttribute("aria-label", `${esc(item.name)} – ${CURRENCY} ${item.price}`);

    chip.innerHTML = `
      <span class="feat-chip-tag">Chef's Pick</span>
      <img class="feat-chip-img"
           src="${esc(item.image)}"
           alt="${esc(item.name)}"
           loading="lazy"
           decoding="async" />
      <div class="feat-chip-body">
        <div class="feat-chip-name">${esc(item.name)}</div>
        <div class="feat-chip-price">${CURRENCY} ${item.price}</div>
      </div>
    `;

    chip.addEventListener("click",   () => addToCart(item.id));
    chip.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); addToCart(item.id); }
    });

    featuredScroll.appendChild(chip);
  });
}

/* ════════════════════════════════════════════════════════════
   MENU CARDS
════════════════════════════════════════════════════════════ */
function createCard(item) {
  const qty = cart.get(item.id) || 0;

  const tagLabels = {
    coffee: "Coffee",
    food: "Food",
    drinks: "Drink",
    desserts: "Dessert"
  };

  const card = document.createElement("article");
  card.className = `menu-card${qty > 0 ? " selected" : ""}`;
  card.setAttribute("role", "listitem");
  card.dataset.id = item.id;

  card.innerHTML = `
    <div class="card-img-wrap">
      <div class="card-img-fallback" aria-hidden="true">${esc(item.emoji)}</div>
      <img
        class="card-img"
        src="${esc(item.image)}"
        alt="${esc(item.name)}"
        loading="lazy"
        decoding="async"
      />
      ${item.featured ? `<span class="card-ribbon">⭐ Chef's Pick</span>` : ""}
      <button
        class="card-add-btn${qty > 0 ? " in-cart" : ""}"
        data-id="${item.id}"
        aria-label="${qty > 0 ? "Added" : "Add"} ${esc(item.name)}"
      >${qty > 0 ? "✓" : "+"}</button>
    </div>
    <div class="card-body">
      <span class="card-tag ${esc(item.category)}">${tagLabels[item.category] || esc(item.category)}</span>
      <div class="card-name">${esc(item.name)}</div>
      <div class="card-desc">${esc(item.description)}</div>
      <div class="card-price-row">
        <div class="card-price">${CURRENCY} ${item.price}</div>
        ${qty > 0 ? `
          <div class="card-qty">
            <button class="card-qty-btn" data-action="dec" data-id="${item.id}" aria-label="Remove one">−</button>
            <span class="card-qty-num">${qty}</span>
            <button class="card-qty-btn" data-action="inc" data-id="${item.id}" aria-label="Add one">+</button>
          </div>
        ` : ""}
      </div>
    </div>
  `;

  // Image fade-in — handle both cached and fresh loads
  const img = card.querySelector(".card-img");
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add("loaded");
  } else {
    img.addEventListener("load",  () => img.classList.add("loaded"), { once: true });
    img.addEventListener("error", () => {
      // Hide broken image, show fallback emoji clearly
      img.style.display = "none";
      const fallback = card.querySelector(".card-img-fallback");
      if (fallback) fallback.style.fontSize = "3rem";
    }, { once: true });
  }

  // Add button
  card.querySelector(".card-add-btn").addEventListener("click", e => {
    e.stopPropagation();
    addToCart(item.id);
  });

  // Qty buttons
  card.querySelectorAll(".card-qty-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      btn.dataset.action === "inc" ? addToCart(item.id) : removeFromCart(item.id);
    });
  });

  return card;
}

/* ════════════════════════════════════════════════════════════
   RENDER MENU WITH ANIMATION
════════════════════════════════════════════════════════════ */
let currentCategory = "all";

function renderMenu(category) {
  currentCategory = category;

  const items = category === "all"
    ? menuItems
    : menuItems.filter(i => i.category === category);

  // Fade out
  menuGrid.classList.add("out");

  setTimeout(() => {
    menuGrid.innerHTML = "";
    menuGrid.classList.remove("out");

    if (!items.length) {
      menuGrid.innerHTML = `
        <div class="empty-state">
          <span>🌿</span>
          Nothing here yet — check back soon!
        </div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    items.forEach((item, idx) => {
      const card = createCard(item);
      card.style.animationDelay = `${idx * 0.045}s`;
      frag.appendChild(card);
    });
    menuGrid.appendChild(frag);
  }, 130);
}

/* ════════════════════════════════════════════════════════════
   CART LOGIC
════════════════════════════════════════════════════════════ */
function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCartUI();
  refreshCard(id);
}

function removeFromCart(id) {
  const qty = (cart.get(id) || 0) - 1;
  qty <= 0 ? cart.delete(id) : cart.set(id, qty);
  updateCartUI();
  refreshCard(id);
}

/** Replace a single card in the grid without re-rendering everything */
function refreshCard(id) {
  const existing = menuGrid.querySelector(`.menu-card[data-id="${id}"]`);
  if (!existing) return;
  const item = getItem(id);
  if (!item) return;
  const fresh = createCard(item);
  fresh.style.animationDelay = "0s";
  menuGrid.replaceChild(fresh, existing);
}

function updateCartUI() {
  const count = cartCount();
  const total = cartTotal();

  // FAB
  fabBadge.textContent = count;
  fab.classList.toggle("visible", count > 0);
  fab.setAttribute("aria-hidden", count === 0 ? "true" : "false");

  // Cart total
  cartTotalEl.textContent = `${CURRENCY} ${total.toLocaleString()}`;

  // Render drawer items
  renderCartDrawer();
}

function renderCartDrawer() {
  cartItemsEl.innerHTML = "";

  if (cart.size === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span>☕</span>
        Your order is empty.<br>Tap <strong>+</strong> on any item to add it.
      </div>`;
    return;
  }

  cart.forEach((qty, id) => {
    const item = getItem(id);
    if (!item) return;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img
        class="cart-item-img"
        src="${esc(item.image)}"
        alt="${esc(item.name)}"
        loading="lazy"
      />
      <div class="cart-item-info">
        <div class="cart-item-name">${esc(item.name)}</div>
        <div class="cart-item-price">${CURRENCY} ${(item.price * qty).toLocaleString()}</div>
      </div>
      <div class="cart-item-qty">
        <button class="ci-btn" data-ci-action="dec" data-ci-id="${id}" aria-label="Remove one">−</button>
        <span class="ci-num">${qty}</span>
        <button class="ci-btn" data-ci-action="inc" data-ci-id="${id}" aria-label="Add one">+</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  cartItemsEl.querySelectorAll(".ci-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id  = Number(btn.dataset.ciId);
      btn.dataset.ciAction === "inc" ? addToCart(id) : removeFromCart(id);
    });
  });
}

/* ════════════════════════════════════════════════════════════
   DRAWER OPEN / CLOSE
════════════════════════════════════════════════════════════ */
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.removeAttribute("aria-hidden");
  cartBackdrop.classList.add("open");
  cartBackdrop.removeAttribute("aria-hidden");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.classList.remove("open");
  cartBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

fab.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

/* ════════════════════════════════════════════════════════════
   WHATSAPP ORDER
════════════════════════════════════════════════════════════ */
btnWhatsapp.addEventListener("click", () => {
  if (cart.size === 0) {
    alert("Please add items to your order first.");
    return;
  }

  const lines = [
    `☕ *Order from ${RESTAURANT_NAME}*\n`,
    "━━━━━━━━━━━━━━━━━━━━━"
  ];

  let total = 0;
  cart.forEach((qty, id) => {
    const item = getItem(id);
    if (!item) return;
    const sub = item.price * qty;
    total += sub;
    lines.push(`• ${item.name}  ×${qty}  —  ${CURRENCY} ${sub.toLocaleString()}`);
  });

  lines.push("━━━━━━━━━━━━━━━━━━━━━");
  lines.push(`💰 *Total: ${CURRENCY} ${total.toLocaleString()}*`);
  lines.push("\nPlease confirm my order. Thank you! 🙏🌿");

  const msg = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
});

/* ════════════════════════════════════════════════════════════
   CATEGORY FILTER
════════════════════════════════════════════════════════════ */
catBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    catBtns.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    renderMenu(btn.dataset.category);

    // On mobile, scroll menu into view after tab switch
    setTimeout(() => {
      document.getElementById("menu")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    }, 160);
  });
});

/* ════════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════════ */
renderFeatured();
renderMenu("all");
updateCartUI();

/* ════════════════════════════════════════════════════════════
   HERO SLIDESHOW
   Cycles through the 3 real Jazz Coffee photos every 5 seconds
════════════════════════════════════════════════════════════ */
(function initSlideshow() {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;

  let current = 0;

  function nextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }

  // Start cycling after 5s, then every 5s
  setInterval(nextSlide, 5000);
})();

/* ════════════════════════════════════════════════════════════
   CARD IMAGE PARALLAX
   As the user scrolls, each card's photo moves at 30% of the
   scroll speed — creating a "looking through a window" effect.
════════════════════════════════════════════════════════════ */
(function initParallax() {

  const STRENGTH = 0.22;
  let ticking = false;

  function updateParallax() {
    document.querySelectorAll(".card-img-wrap").forEach(wrap => {
      const img = wrap.querySelector(".card-img");
      if (!img || !img.classList.contains("loaded")) return;

      const rect       = wrap.getBoundingClientRect();
      const wrapCenter = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      const offset     = (wrapCenter - viewCenter) / window.innerHeight;

      // Base offset keeps image centred in the oversized (130%) frame
      // then adds the parallax shift on top
      const baseOffset = -(img.offsetHeight - wrap.offsetHeight) / 2;
      const shift      = baseOffset + offset * rect.height * STRENGTH;

      img.style.transform = `translateY(${shift}px)`;
    });
    ticking = false;
  }

  function onScroll() {
    if (!ticking) { requestAnimationFrame(updateParallax); ticking = true; }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  setTimeout(updateParallax, 300);

  const grid = document.getElementById("menuGrid");
  if (grid) {
    new MutationObserver(() => setTimeout(updateParallax, 80))
      .observe(grid, { childList: true });
  }
})();
