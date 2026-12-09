/* =========================================================
   Boutique Élégance – Script principal
   Catalogue · filtres et tri · fiche produit · panier · commande WhatsApp
   Fichier unique, chargé sur toutes les pages (attribut defer).
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. Configuration ---------- */
  const CONFIG = {
    storeName: 'Boutique Élégance',
    whatsapp: '2290142085510',          // numéro de la boutique, format international sans le +
    cartKey: 'elegance-panier',         // clé du localStorage
    maxQty: 10
  };

  const CATEGORIES = {
    vetements:   { label: 'Vêtements',   page: 'vetements.html',   prefix: 'vetements' },
    bijoux:      { label: 'Bijoux',      page: 'bijoux.html',      prefix: 'bijoux' },
    cosmetiques: { label: 'Cosmétiques', page: 'cosmetiques.html', prefix: 'cosmetiques' },
    chaussures:  { label: 'Chaussures',  page: 'chaussures.html',  prefix: 'chaussures' },
    sacs:        { label: 'Sacs',        page: 'sacs.html',        prefix: 'sacs' }
  };

  // Options proposées par catégorie (à adapter si les articles diffèrent)
  const COLORS = [
    { name: 'Ivoire', hex: '#F8F1ED' },
    { name: 'Nude', hex: '#E8CFC8' },
    { name: 'Vieux rose', hex: '#B98283' }
  ];
  const SIZES_VETEMENTS = ['S', 'M', 'L', 'XL'];
  const SIZES_CHAUSSURES = ['36', '37', '38', '39', '40', '41'];

  // Valeurs par défaut de la fiche « Caractéristiques » : à remplacer par les vraies informations
  const DEFAULT_SPECS = {
    vetements:   { material: 'Polyester fluide', care: "Lavage à la main, à l'envers" },
    bijoux:      { material: 'Métal doré ou argenté', care: "Éviter l'eau et les parfums" },
    cosmetiques: { material: 'Formule cosmétique', care: 'Conserver à l\'abri de la chaleur' },
    chaussures:  { material: 'Cuir synthétique', care: 'Nettoyer avec un chiffon sec' },
    sacs:        { material: 'Cuir synthétique', care: 'Essuyer avec un chiffon doux' }
  };

  /* ---------- 2. Produits (données) ----------
     Catalogue : [id, nom, catégorie, prix en F CFA, nouveauté]
     L'image est déduite de l'id (ex. vet-003 → vetements-03.jpg).
     Pour ajouter un article, ajoute une ligne ici. */
  const RAW_CATALOG = [
    // Vêtements
    ['vet-001', 'Robe élégante ivoire', 'vetements', 8000, true],
    ['vet-002', 'Ensemble pantalon et chemisier', 'vetements', 12000, true],
    ['vet-003', 'Jupe midi plissée', 'vetements', 6500, false],
    ['vet-004', 'Chemisier en satin', 'vetements', 5000, false],
    ['vet-005', 'Pantalon fluide taille haute', 'vetements', 7500, true],
    ['vet-006', 'Haut col bénitier', 'vetements', 4000, false],
    ['vet-007', 'Robe portefeuille', 'vetements', 9500, true],
    ['vet-008', 'Jupe crayon', 'vetements', 5500, false],
    ['vet-009', 'Top en dentelle', 'vetements', 6000, true],
    ['vet-010', 'Combinaison longue', 'vetements', 10500, false],
    // Bijoux
    ['bij-001', 'Collier fin doré', 'bijoux', 1500, true],
    ['bij-002', 'Bracelet jonc argenté', 'bijoux', 2000, false],
    ['bij-003', 'Créoles dorées', 'bijoux', 1200, true],
    ['bij-004', 'Montre bracelet métal', 'bijoux', 3500, false],
    ['bij-005', 'Bague pierre rose', 'bijoux', 2500, true],
    ['bij-006', 'Bracelet perles nacrées', 'bijoux', 1800, false],
    ['bij-007', 'Collier pendentif cœur', 'bijoux', 4500, true],
    ['bij-008', 'Puces perlées', 'bijoux', 900, false],
    ['bij-009', 'Bague ciselée', 'bijoux', 3000, false],
    ['bij-010', 'Montre dorée cadran blanc', 'bijoux', 6000, true],
    // Cosmétiques
    ['cos-001', 'Sérum éclat visage', 'cosmetiques', 4500, true],
    ['cos-002', 'Crème hydratante visage', 'cosmetiques', 3000, false],
    ['cos-003', 'Rouge à lèvres mat', 'cosmetiques', 5500, true],
    ['cos-004', 'Palette de fards nude', 'cosmetiques', 2500, false],
    ['cos-005', 'Eau de parfum floral', 'cosmetiques', 6500, true],
    ['cos-006', 'Gommage corps au sucre', 'cosmetiques', 2000, false],
    ['cos-007', 'Huile sèche corps', 'cosmetiques', 3500, true],
    ['cos-008', 'Mascara volume', 'cosmetiques', 1800, false],
    ['cos-009', 'Fond de teint fluide', 'cosmetiques', 4000, false],
    ['cos-010', 'Coffret soin du visage', 'cosmetiques', 7000, true],
    // Chaussures
    ['cha-001', 'Sandales à talons', 'chaussures', 9000, true],
    ['cha-002', 'Escarpins talon fin', 'chaussures', 11000, false],
    ['cha-003', 'Baskets blanches en cuir', 'chaussures', 7500, true],
    ['cha-004', 'Ballerines plates', 'chaussures', 6000, false],
    ['cha-005', 'Sandales plates tressées', 'chaussures', 8500, true],
    ['cha-006', 'Bottines talon bloc', 'chaussures', 12500, false],
    ['cha-007', 'Mules rose poudré', 'chaussures', 5500, false],
    ['cha-008', 'Baskets sport gris perle', 'chaussures', 6500, true],
    ['cha-009', 'Sandales compensées dorées', 'chaussures', 10000, false],
    ['cha-010', 'Tongs élégantes', 'chaussures', 4500, false],
    // Sacs
    ['sac-001', 'Sac à main en cuir', 'sacs', 6000, true],
    ['sac-002', 'Sac cabas beige', 'sacs', 7500, false],
    ['sac-003', 'Sac à bandoulière noir', 'sacs', 5000, true],
    ['sac-004', 'Pochette de soirée dorée', 'sacs', 4500, false],
    ['sac-005', 'Sac à dos en cuir', 'sacs', 8500, true],
    ['sac-006', 'Sac seau nude', 'sacs', 6500, false],
    ['sac-007', 'Pochette en cuir', 'sacs', 3500, true],
    ['sac-008', 'Sac matelassé épaule', 'sacs', 9000, false],
    ['sac-009', 'Petit sac en raphia', 'sacs', 5500, false],
    ['sac-010', 'Grand sac cabas', 'sacs', 10500, true]
  ];

  // Sélection de la page d'accueil : images propres, hors catalogue
  const RAW_HOME = [
    ['nv-001', 'Robe élégante', 'vetements', 8000, true, 'vetement-01.jpg'],
    ['nv-002', 'Sac à main', 'sacs', 6000, true, 'sacs-01.jpg'],
    ['nv-003', 'Collier fin', 'bijoux', 1500, true, 'bijoux-01.jpg'],
    ['cc-001', 'Sérum éclat visage', 'cosmetiques', 4500, false, 'cosmetiques-01.jpg'],
    ['cc-002', 'Sandales à talons', 'chaussures', 9000, false, 'chaussures-01.jpg'],
    ['cc-003', 'Ensemble pantalon et chemisier', 'vetements', 12000, false, 'vetements-02.jpg']
  ];

  const toProduct = ([id, name, cat, price, isNew, img]) => ({
    id,
    name,
    cat,
    price,
    isNew,
    promo: null,          // prix promotionnel : nombre, ou null
    desc: null,           // description : texte, ou null (placeholder affiché)
    img: img || `${CATEGORIES[cat].prefix}-${id.split('-')[1].slice(-2)}.jpg`,
    gallery: null         // plusieurs photos : tableau de chemins, ou null
  });

  const CATALOG = RAW_CATALOG.map(toProduct);
  const HOME_ONLY = RAW_HOME.map(toProduct);
  const BY_ID = Object.fromEntries([...CATALOG, ...HOME_ONLY].map(p => [p.id, p]));

  // Galerie de la robe : trois photos (à fournir dans images/produits/)
  if (BY_ID['vet-001']) {
    BY_ID['vet-001'].gallery = [
      'vetements-01.jpg',
      'vetements-01.jpg',
      'vetements-01.jpg'
    ];
  }

  /* ---------- 3. Outils ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  // 8000 → « 8 000 F »
  const formatPrice = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' F';

  // Pluriel simple : plural(1, 'article', 'articles') → « 1 article »
  const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

  // Recherche insensible aux accents et à la casse
  const normalize = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  const getParam = (name) => new URLSearchParams(window.location.search).get(name);

  const toNumber = (v) => (v === '' || v === null || isNaN(Number(v))) ? null : Number(v);

  // Texte des options, pour l'affichage : « Couleur : Ivoire · Taille : M »
  const optionsLabel = ({ color, size }) => [
    color ? `Couleur : ${color}` : '',
    size ? `Taille : ${size}` : ''
  ].filter(Boolean).join(' · ');

  // Texte court, entre parenthèses : « (Ivoire, M) »
  const optionsSuffix = ({ color, size }) => {
    const parts = [color, size].filter(Boolean);
    return parts.length ? ` (${parts.join(', ')})` : '';
  };

  /* ---------- 4. Panier (localStorage) ---------- */
  const Cart = {
    read() {
      try {
        const data = JSON.parse(localStorage.getItem(CONFIG.cartKey) || '[]');
        return Array.isArray(data) ? data.filter(i => BY_ID[i.id]) : [];
      } catch (e) {
        return [];
      }
    },

    write(items) {
      try {
        localStorage.setItem(CONFIG.cartKey, JSON.stringify(items));
      } catch (e) {
        // Stockage indisponible (navigation privée, par exemple) : le panier reste en mémoire pour la page
      }
    },

    makeKey(id, color = '', size = '') {
      return [id, color, size].join('|');
    },

    add(id, qty = 1, color = '', size = '') {
      const items = this.read();
      const key = this.makeKey(id, color, size);
      const found = items.find(i => i.key === key);
      if (found) {
        found.qty = Math.min(CONFIG.maxQty, found.qty + qty);
      } else {
        items.push({ key, id, qty: Math.min(CONFIG.maxQty, qty), color, size });
      }
      this.write(items);
    },

    setQty(key, qty) {
      const items = this.read();
      const item = items.find(i => i.key === key);
      if (item) item.qty = Math.min(CONFIG.maxQty, Math.max(1, qty));
      this.write(items);
    },

    remove(key) {
      this.write(this.read().filter(i => i.key !== key));
    },

    clear() {
      this.write([]);
    },

    // Lignes enrichies des données produit
    lines() {
      return this.read().map(i => {
        const product = BY_ID[i.id];
        return { ...i, product, total: product.price * i.qty };
      });
    },

    count() {
      return this.read().reduce((sum, i) => sum + i.qty, 0);
    },

    subtotal() {
      return this.lines().reduce((sum, l) => sum + l.total, 0);
    }
  };

  function updateCartBadges() {
    const n = Cart.count();
    const badge = $('#cart-count');
    if (badge) badge.textContent = n;
    const summaryCount = $('#cart-summary-count');
    if (summaryCount) summaryCount.textContent = plural(n, 'article', 'articles');
  }

  /* ---------- 5. Affichage des cartes produits ---------- */
  function cardHTML(p) {
    const promo = p.promo
      ? `<span class="price-promo">${formatPrice(p.promo)}</span>`
      : '<span class="price-promo" hidden></span>';

    return `
      <article class="product-card" data-id="${p.id}" data-category="${p.cat}" data-price="${p.price}" data-new="${p.isNew}">
        <a href="produit.html?id=${p.id}" class="product-image-link">
          <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
        </a>
        <div class="product-info">
          <h2 class="product-name">${esc(p.name)}</h2>
          <p class="product-price">
            <span class="price">${formatPrice(p.price)}</span>${promo}
          </p>
          <div class="product-actions">
            <a href="produit.html?id=${p.id}" class="btn btn-outline">Voir le produit</a>
            <button type="button" class="btn btn-primary add-to-cart" data-id="${p.id}">Ajouter au panier</button>
          </div>
        </div>
      </article>`;
  }

  function renderCards(container, list) {
    container.innerHTML = list.map(cardHTML).join('');
  }

  /* ---------- 6. Ajout au panier depuis les cartes ---------- */
  function initAddButtons() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-to-cart');
      // Le bouton de la fiche produit a son propre traitement (couleur et taille)
      if (!btn || btn.id === 'add-to-cart-detail') return;

      const id = btn.dataset.id;
      if (!BY_ID[id]) return;

      Cart.add(id, 1);
      updateCartBadges();

      const label = btn.textContent;
      btn.textContent = 'Ajouté ✓';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = label;
        btn.disabled = false;
      }, 1500);
    });
  }

  /* ---------- 7. Recherche de l'en-tête ---------- */
  function initHeaderSearch() {
    const form = $('.site-header .search-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input[name="q"]').value.trim();
      if (!q) return;

      // Sur une page catalogue : on filtre directement la liste
      const catInput = $('#category-search-input');
      if (catInput) {
        catInput.value = q;
        catInput.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }

      // Ailleurs : page de résultats (recherche.html, à créer)
      window.location.href = `recherche.html?q=${encodeURIComponent(q)}`;
    });
  }

  /* ---------- 8. Accueil ---------- */
  function initHome() {
    const newEl = $('#new-products');
    const favEl = $('#favorite-products');
    if (newEl) renderCards(newEl, ['nv-001', 'nv-002', 'nv-003'].map(id => BY_ID[id]).filter(Boolean));
    if (favEl) renderCards(favEl, ['cc-001', 'cc-002', 'cc-003'].map(id => BY_ID[id]).filter(Boolean));
  }

  /* ---------- 9. Pages catégories : recherche, filtres, tri ---------- */
  function initCategory(grid) {
    const cat = grid.dataset.category;
    const items = CATALOG.filter(p => p.cat === cat);

    const form = $('#filter-form');
    const searchInput = $('#category-search-input');
    const searchForm = $('.category-search');
    const minEl = $('#price-min');
    const maxEl = $('#price-max');
    const sortEl = $('#sort-select');
    const resetBtn = $('#reset-filters');
    const countEl = $('#results-count');
    const emptyEl = $('#empty-state');

    function apply() {
      const q = normalize(searchInput ? searchInput.value : '');
      const min = toNumber(minEl ? minEl.value : '');
      const max = toNumber(maxEl ? maxEl.value : '');
      const sort = sortEl ? sortEl.value : 'new';

      let list = items.filter(p => {
        if (q && !normalize(`${p.name} ${p.desc || ''}`).includes(q)) return false;
        if (min !== null && p.price < min) return false;
        if (max !== null && p.price > max) return false;
        return true;
      });

      if (sort === 'price-asc') {
        list = [...list].sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        list = [...list].sort((a, b) => b.price - a.price);
      } else {
        // Nouveautés d'abord ; l'ordre d'origine est conservé à l'intérieur de chaque groupe
        list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
      }

      renderCards(grid, list);
      if (countEl) countEl.textContent = plural(list.length, 'article', 'articles');
      if (emptyEl) emptyEl.hidden = list.length > 0;
    }

    // Recherche d'origine : ?q=… (venant de la recherche de l'en-tête)
    if (searchInput && getParam('q')) searchInput.value = getParam('q');

    if (searchInput) searchInput.addEventListener('input', apply);
    if (searchForm) searchForm.addEventListener('submit', (e) => e.preventDefault());

    if (form) {
      form.addEventListener('input', apply);
      form.addEventListener('change', apply);
    }

    // Le bouton « Réinitialiser » vide les champs après l'événement : on relance le filtrage ensuite
    if (resetBtn && form) form.addEventListener('reset', () => setTimeout(apply, 0));

    apply();
  }

  /* ---------- 10. Fiche produit ---------- */
  function initProduct() {
    const p = BY_ID[getParam('id')];
    const detail = $('#product-detail');

    if (!p || p.cat === undefined) {
      detail.innerHTML = `
        <div class="product-summary">
          <h1 class="product-title">Produit introuvable</h1>
          <p>Cet article n'existe pas ou n'est plus disponible.</p>
          <p><a href="index.html" class="btn btn-primary">Retour à l'accueil</a></p>
        </div>`;
      const similar = $('#similar-products');
      if (similar) similar.closest('section').hidden = true;
      document.title = `Produit introuvable – ${CONFIG.storeName}`;
      return;
    }

    const category = CATEGORIES[p.cat];
    const specs = DEFAULT_SPECS[p.cat];

    document.title = `${p.name} – ${CONFIG.storeName}`;
    detail.dataset.id = p.id;

    // Fil d'Ariane
    const crumbCat = $('#breadcrumb-category');
    crumbCat.textContent = category.label;
    crumbCat.href = category.page;
    $('#breadcrumb-product').textContent = p.name;

    // Titre, prix, description
    $('#product-name').textContent = p.name;
    $('#product-price').textContent = formatPrice(p.price);
    const promo = $('#product-price-promo');
    promo.textContent = p.promo ? formatPrice(p.promo) : '';
    promo.hidden = !p.promo;
    $('#product-description').textContent = p.desc || 'Description à compléter par la boutique.';

    // Caractéristiques
    $('#spec-material').textContent = specs.material;
    $('#spec-care').textContent = specs.care;
    $('#spec-origin').textContent = 'À compléter';
    $('#spec-ref').textContent = p.id;

    renderGallery(p);
    renderOptions(p);
    initQuantity();
    initAddToCartDetail(p);
    renderSimilar(p);
  }

  function renderGallery(p) {
    const photos = p.gallery || [p.img];
    const main = $('#gallery-main-image');
    const thumbs = $('.gallery-thumbs');

    main.src = photos[0];
    main.alt = p.name;

    thumbs.innerHTML = photos.map((src, i) => `
      <li>
        <button type="button" class="thumb${i === 0 ? ' is-active' : ''}" data-src="${src}" aria-label="Voir la photo ${i + 1}">
          <img src="${src}" alt="">
        </button>
      </li>`).join('');
    thumbs.hidden = photos.length < 2;

    thumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('.thumb');
      if (!btn) return;
      main.src = btn.dataset.src;
      $$('.thumb', thumbs).forEach(t => t.classList.toggle('is-active', t === btn));
    });
  }

  // Couleurs et tailles : affichées seulement si la catégorie en a
  function renderOptions(p) {
    const colorFs = $('#color-options');
    const sizeFs = $('#size-options');

    const colors = p.cat === 'vetements' ? COLORS : null;
    const sizes = p.cat === 'vetements' ? SIZES_VETEMENTS
      : p.cat === 'chaussures' ? SIZES_CHAUSSURES
      : null;

    fillOptionGroup(colorFs, colors && colors.map((c, i) => `
      <label class="color-swatch">
        <input type="radio" name="color" value="${esc(c.name)}"${i === 0 ? ' checked' : ''}>
        <span class="swatch" style="background:${c.hex}" aria-hidden="true"></span>
        <span class="visually-hidden">${esc(c.name)}</span>
      </label>`));

    const defaultSize = sizes ? Math.max(0, sizes.indexOf('M')) : 0;
    fillOptionGroup(sizeFs, sizes && sizes.map((s, i) => `
      <label class="size-option">
        <input type="radio" name="size" value="${s}"${i === defaultSize ? ' checked' : ''}>
        <span>${s}</span>
      </label>`));
  }

  function fillOptionGroup(fieldset, htmlParts) {
    if (!htmlParts) {
      fieldset.hidden = true;
      return;
    }
    fieldset.hidden = false;
    $('.option-list', fieldset).innerHTML = htmlParts.join('');
  }

  function checkedValue(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : '';
  }

  function initQuantity() {
    const input = $('#quantity');
    const set = (v) => { input.value = Math.min(CONFIG.maxQty, Math.max(1, v)); };
    $('#qty-minus').addEventListener('click', () => set(Number(input.value) - 1));
    $('#qty-plus').addEventListener('click', () => set(Number(input.value) + 1));
  }

  function initAddToCartDetail(p) {
    const btn = $('#add-to-cart-detail');
    const feedback = $('#cart-feedback');

    btn.addEventListener('click', () => {
      const qty = Number($('#quantity').value) || 1;
      const color = checkedValue('color');
      const size = checkedValue('size');

      Cart.add(p.id, qty, color, size);
      updateCartBadges();

      feedback.hidden = false;
      feedback.textContent = `Ajouté au panier : ${qty} × ${p.name}${optionsSuffix({ color, size })}`;
    });
  }

  // Trois autres articles de la même catégorie
  function renderSimilar(p) {
    const el = $('#similar-products');
    if (!el) return;
    const list = CATALOG.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3);
    renderCards(el, list);
  }

  /* ---------- 11. Page panier ---------- */
  function initCartPage() {
    const list = $('#cart-items');
    const empty = $('#cart-empty');
    const summary = $('#cart-summary');

    function lineHTML(l, i) {
      const p = l.product;
      const opts = optionsLabel(l);
      return `
        <li class="cart-item" data-key="${esc(l.key)}">
          <a href="produit.html?id=${p.id}" class="cart-item-image">
            <img src="${p.img}" alt="${esc(p.name)}">
          </a>
          <div class="cart-item-info">
            <h2 class="cart-item-name"><a href="produit.html?id=${p.id}">${esc(p.name)}</a></h2>
            ${opts ? `<p class="cart-item-options">${esc(opts)}</p>` : ''}
            <p class="cart-item-unit-price"><span class="price">${formatPrice(p.price)}</span></p>
          </div>
          <div class="cart-item-quantity">
            <div class="quantity-control">
              <button type="button" class="qty-btn" data-action="decrease" aria-label="Diminuer la quantité">−</button>
              <input type="number" class="qty-input" id="qty-line-${i}" value="${l.qty}" min="1" max="${CONFIG.maxQty}" aria-label="Quantité de ${esc(p.name)}">
              <button type="button" class="qty-btn" data-action="increase" aria-label="Augmenter la quantité">+</button>
            </div>
          </div>
          <div class="cart-item-total"><span class="price line-total">${formatPrice(l.total)}</span></div>
          <button type="button" class="cart-item-remove">Supprimer</button>
        </li>`;
    }

    function render() {
      const lines = Cart.lines();
      if (lines.length === 0) {
        list.hidden = true;
        list.innerHTML = '';
        empty.hidden = false;
        summary.hidden = true;
      } else {
        const subtotal = Cart.subtotal();
        list.innerHTML = lines.map(lineHTML).join('');
        list.hidden = false;
        empty.hidden = true;
        summary.hidden = false;
        $('#cart-subtotal').textContent = formatPrice(subtotal);
        $('#cart-total').textContent = formatPrice(subtotal);
      }
      updateCartBadges();
    }

    // Gestion des clics et des quantités par délégation (les lignes sont recréées)
    list.addEventListener('click', (e) => {
      const li = e.target.closest('.cart-item');
      if (!li) return;
      const key = li.dataset.key;
      const current = Cart.read().find(i => i.key === key);
      if (!current) return;

      if (e.target.closest('.cart-item-remove')) {
        Cart.remove(key);
      } else if (e.target.dataset.action === 'decrease') {
        Cart.setQty(key, current.qty - 1);
      } else if (e.target.dataset.action === 'increase') {
        Cart.setQty(key, current.qty + 1);
      } else {
        return;
      }
      render();
    });

    list.addEventListener('change', (e) => {
      if (!e.target.classList.contains('qty-input')) return;
      const li = e.target.closest('.cart-item');
      const value = toNumber(e.target.value);
      Cart.setQty(li.dataset.key, value === null ? 1 : Math.round(value));
      render();
    });

    const clearBtn = $('#clear-cart');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (window.confirm('Vider le panier ?')) {
          Cart.clear();
          render();
        }
      });
    }

    render();
  }

  /* ---------- 12. Page commande ---------- */
  function initCheckout(form) {
    const submitBtn = $('#submit-order');
    const errorSummary = $('#form-error-summary');
    const addressField = $('#address-field');
    const deliveryRadios = $$('input[name="delivery"]', form);
    let submitted = false;

    // Récapitulatif
    function renderSummary() {
      const lines = Cart.lines();
      const box = $('#order-items');

      if (lines.length === 0) {
        box.innerHTML = '<li class="order-item"><span class="order-item-name">Votre panier est vide.</span></li>';
        submitBtn.disabled = true;
      } else {
        box.innerHTML = lines.map(l => `
          <li class="order-item">
            <span class="order-item-name">${esc(l.product.name)}${esc(optionsSuffix(l))}</span>
            <span class="order-item-qty">× ${l.qty}</span>
            <span class="order-item-unit price">${formatPrice(l.product.price)}</span>
          </li>`).join('');
        submitBtn.disabled = false;
      }

      const subtotal = Cart.subtotal();
      $('#order-subtotal').textContent = formatPrice(subtotal);
      $('#order-total').textContent = formatPrice(subtotal);
    }

    function currentDelivery() {
      const checked = deliveryRadios.find(r => r.checked);
      return checked ? checked.value : 'livraison';
    }

    function syncDelivery() {
      addressField.hidden = currentDelivery() !== 'livraison';
    }

    function getData() {
      return {
        name: $('#customer-name').value.trim(),
        phone: $('#customer-whatsapp').value.trim(),
        city: $('#customer-city').value.trim(),
        delivery: currentDelivery(),
        address: $('#customer-address').value.trim(),
        comment: $('#customer-comment').value.trim()
      };
    }

    const isPhone = (v) => {
      const digits = v.replace(/\D/g, '');
      return digits.length >= 8 && digits.length <= 15;
    };

    // Règles de validation : chaque champ a son message d'erreur
    const rules = [
      { input: 'customer-name', error: 'name-error', ok: d => d.name.length >= 2 },
      { input: 'customer-whatsapp', error: 'whatsapp-error', ok: d => isPhone(d.phone) },
      { input: 'customer-city', error: 'city-error', ok: d => d.city.length >= 2 },
      {
        input: 'customer-address', error: 'address-error',
        active: d => d.delivery === 'livraison',
        ok: d => d.address.length >= 5
      }
    ];

    function validate(showErrors) {
      const d = getData();
      let valid = true;

      rules.forEach(rule => {
        const input = document.getElementById(rule.input);
        const wrap = input.closest('.form-field');
        const error = document.getElementById(rule.error);
        const active = rule.active ? rule.active(d) : true;
        const ok = !active || rule.ok(d);

        if (!ok) valid = false;

        if (showErrors) {
          const show = active && !ok;
          error.hidden = !show;
          wrap.classList.toggle('is-invalid', show);
          input.setAttribute('aria-invalid', show ? 'true' : 'false');
        }
      });

      return valid;
    }

    function buildMessage(d) {
      const articles = Cart.lines().map(l =>
        `- ${l.product.name}${optionsSuffix(l)} × ${l.qty} : ${formatPrice(l.total)}`
      );
      const isDelivery = d.delivery === 'livraison';

      return [
        `Nouvelle commande – ${CONFIG.storeName}`,
        '',
        'Bonjour, je souhaite passer une commande.',
        '',
        'Informations client',
        `Nom : ${d.name}`,
        `Téléphone : ${d.phone}`,
        `Ville ou quartier : ${d.city}`,
        '',
        'Articles commandés',
        ...articles,
        '',
        `Total estimé : ${formatPrice(Cart.subtotal())} CFA`,
        `Mode de réception : ${isDelivery ? 'Livraison' : 'Retrait en boutique'}`,
        ...(isDelivery ? [`Adresse de livraison : ${d.address}`] : []),
        ...(d.comment ? [`Commentaire : ${d.comment}`] : []),
        '',
        'Merci de confirmer la disponibilité des articles et les modalités de livraison.'
      ].join('\n');
    }

    deliveryRadios.forEach(r => r.addEventListener('change', () => {
      syncDelivery();
      if (submitted) validate(true);
    }));

    // Après un premier essai, les erreurs se mettent à jour en direct
    form.addEventListener('input', () => {
      if (submitted) validate(true);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitted = true;

      const valid = validate(true);
      errorSummary.hidden = valid;

      if (!valid) {
        const first = form.querySelector('.form-field.is-invalid input, .form-field.is-invalid textarea');
        if (first) first.focus();
        return;
      }

      if (Cart.count() === 0) return;

      const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(buildMessage(getData()))}`;
      window.open(url, '_blank', 'noopener');
    });

    syncDelivery();
    renderSummary();
  }

  /* ---------- 13. Démarrage ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    updateCartBadges();
    initAddButtons();
    initHeaderSearch();

    if ($('#new-products') || $('#favorite-products')) initHome();

    const grid = $('#category-products');
    if (grid && grid.dataset.category) initCategory(grid);

    if ($('#product-detail')) initProduct();
    if ($('#cart-items')) initCartPage();
    if ($('#checkout-form')) initCheckout($('#checkout-form'));
  });
})();
/* =========================================================
   Boutique Élégance – Page de recherche (recherche.html)
   Ce fichier ne contient que la logique de recherche.
   Il est indépendant de js/main.js : les données sont copiées ici.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. Données ----------
     Une ligne par article : [id, nom, catégorie, prix en F CFA, nouveauté]
     L'image est déduite de l'id : vet-003 → vetements-03.jpg
     À garder synchronisé avec le catalogue des pages catégories. */
  const PRODUITS = [
    ['vet-001', 'Robe élégante ivoire', 'vetements', 8000, true],
    ['vet-002', 'Ensemble pantalon et chemisier', 'vetements', 12000, true],
    ['vet-003', 'Jupe midi plissée', 'vetements', 6500, false],
    ['vet-004', 'Chemisier en satin', 'vetements', 5000, false],
    ['vet-005', 'Pantalon fluide taille haute', 'vetements', 7500, true],
    ['vet-006', 'Haut col bénitier', 'vetements', 4000, false],
    ['vet-007', 'Robe portefeuille', 'vetements', 9500, true],
    ['vet-008', 'Jupe crayon', 'vetements', 5500, false],
    ['vet-009', 'Top en dentelle', 'vetements', 6000, true],
    ['vet-010', 'Combinaison longue', 'vetements', 10500, false],

    ['bij-001', 'Collier fin doré', 'bijoux', 1500, true],
    ['bij-002', 'Bracelet jonc argenté', 'bijoux', 2000, false],
    ['bij-003', 'Créoles dorées', 'bijoux', 1200, true],
    ['bij-004', 'Montre bracelet métal', 'bijoux', 3500, false],
    ['bij-005', 'Bague pierre rose', 'bijoux', 2500, true],
    ['bij-006', 'Bracelet perles nacrées', 'bijoux', 1800, false],
    ['bij-007', 'Collier pendentif cœur', 'bijoux', 4500, true],
    ['bij-008', 'Puces perlées', 'bijoux', 900, false],
    ['bij-009', 'Bague ciselée', 'bijoux', 3000, false],
    ['bij-010', 'Montre dorée cadran blanc', 'bijoux', 6000, true],

    ['cos-001', 'Sérum éclat visage', 'cosmetiques', 4500, true],
    ['cos-002', 'Crème hydratante visage', 'cosmetiques', 3000, false],
    ['cos-003', 'Rouge à lèvres mat', 'cosmetiques', 5500, true],
    ['cos-004', 'Palette de fards nude', 'cosmetiques', 2500, false],
    ['cos-005', 'Eau de parfum floral', 'cosmetiques', 6500, true],
    ['cos-006', 'Gommage corps au sucre', 'cosmetiques', 2000, false],
    ['cos-007', 'Huile sèche corps', 'cosmetiques', 3500, true],
    ['cos-008', 'Mascara volume', 'cosmetiques', 1800, false],
    ['cos-009', 'Fond de teint fluide', 'cosmetiques', 4000, false],
    ['cos-010', 'Coffret soin du visage', 'cosmetiques', 7000, true],

    ['cha-001', 'Sandales à talons', 'chaussures', 9000, true],
    ['cha-002', 'Escarpins talon fin', 'chaussures', 11000, false],
    ['cha-003', 'Baskets blanches en cuir', 'chaussures', 7500, true],
    ['cha-004', 'Ballerines plates', 'chaussures', 6000, false],
    ['cha-005', 'Sandales plates tressées', 'chaussures', 8500, true],
    ['cha-006', 'Bottines talon bloc', 'chaussures', 12500, false],
    ['cha-007', 'Mules rose poudré', 'chaussures', 5500, false],
    ['cha-008', 'Baskets sport gris perle', 'chaussures', 6500, true],
    ['cha-009', 'Sandales compensées dorées', 'chaussures', 10000, false],
    ['cha-010', 'Tongs élégantes', 'chaussures', 4500, false],

    ['sac-001', 'Sac à main en cuir', 'sacs', 6000, true],
    ['sac-002', 'Sac cabas beige', 'sacs', 7500, false],
    ['sac-003', 'Sac à bandoulière noir', 'sacs', 5000, true],
    ['sac-004', 'Pochette de soirée dorée', 'sacs', 4500, false],
    ['sac-005', 'Sac à dos en cuir', 'sacs', 8500, true],
    ['sac-006', 'Sac seau nude', 'sacs', 6500, false],
    ['sac-007', 'Pochette en cuir', 'sacs', 3500, true],
    ['sac-008', 'Sac matelassé épaule', 'sacs', 9000, false],
    ['sac-009', 'Petit sac en raphia', 'sacs', 5500, false],
    ['sac-010', 'Grand sac cabas', 'sacs', 10500, true]
  ];

  // Préfixe des fichiers image, par préfixe d'identifiant
  const DOSSIER_IMAGE = {
    vet: 'vetements',
    bij: 'bijoux',
    cos: 'cosmetiques',
    cha: 'chaussures',
    sac: 'sacs'
  };

  const CATALOGUE = PRODUITS.map(([id, nom, cat, prix, nouveau]) => ({
    id,
    nom,
    cat,
    prix,
    nouveau,
    image: `${DOSSIER_IMAGE[id.slice(0, 3)]}-${id.slice(-2)}.jpg`
  }));

  /* ---------- 2. Outils ---------- */
  const $ = (sel) => document.querySelector(sel);

  const echapper = (s) => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  // 8000 → « 8 000 F »
  const formatPrix = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' F';

  // « 1 article » / « 3 articles »
  const pluriel = (n, singulier, pluriel) => `${n} ${n > 1 ? pluriel : singulier}`;

  // Insensible aux accents et à la casse : « Crème » correspond à « creme »
  const normaliser = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* ---------- 3. Carte produit (même présentation que le reste du site) ---------- */
  function carte(p) {
    return `
      <article class="product-card" data-id="${p.id}" data-category="${p.cat}" data-price="${p.prix}" data-new="${p.nouveau}">
        <a href="produit.html?id=${p.id}" class="product-image-link">
          <img src="${p.image}" alt="${echapper(p.nom)}" loading="lazy">
        </a>
        <div class="product-info">
          <h2 class="product-name">${echapper(p.nom)}</h2>
          <p class="product-price">
            <span class="price">${formatPrix(p.prix)}</span>
          </p>
          <div class="product-actions">
            <a href="produit.html?id=${p.id}" class="btn btn-outline">Voir le produit</a>
            <button type="button" class="btn btn-primary add-to-cart" data-id="${p.id}">Ajouter au panier</button>
          </div>
        </div>
      </article>`;
  }

  /* ---------- 4. Recherche ---------- */
  function rechercher(requete, tri) {
    const q = normaliser(requete);

    // Filtre : le mot apparaît dans le nom de l'article
    let liste = CATALOGUE.filter(p => !q || normaliser(p.nom).includes(q));

    if (tri === 'prix-croissant') {
      liste = [...liste].sort((a, b) => a.prix - b.prix);
    } else if (tri === 'prix-decroissant') {
      liste = [...liste].sort((a, b) => b.prix - a.prix);
    } else if (tri === 'nouveautes') {
      liste = [...liste].sort((a, b) => Number(b.nouveau) - Number(a.nouveau));
    } else if (q) {
      // Pertinence : les noms qui commencent par le mot passent en premier
      liste = [...liste].sort((a, b) =>
        Number(normaliser(b.nom).startsWith(q)) - Number(normaliser(a.nom).startsWith(q)));
    }

    return liste;
  }

  /* ---------- 5. Affichage ---------- */
  function afficher(requete, tri) {
    const liste = rechercher(requete, tri);
    const texte = requete.trim();

    $('#search-results').innerHTML = liste.map(carte).join('');

    $('#results-count').textContent = texte
      ? `${pluriel(liste.length, 'résultat', 'résultats')} pour « ${texte} »`
      : `${pluriel(CATALOGUE.length, 'article', 'articles')} dans la boutique`;

    $('#empty-state').hidden = liste.length > 0;

    $('#search-subtitle').textContent = texte
      ? 'Résultats de votre recherche dans toutes les catégories.'
      : 'Tapez le nom d’un article ou un mot-clé.';

    // Garde l'adresse à jour, pour partager la recherche ou la rouvrir
    const url = texte ? `recherche.html?q=${encodeURIComponent(texte)}` : 'recherche.html';
    history.replaceState(null, '', url);
  }

  /* ---------- 6. Démarrage ---------- */
  function demarrer() {
    const champ = $('#page-search-input');
    const formulaire = $('#page-search-form');
    const tri = $('#search-sort');
    if (!champ || !formulaire || !tri || !$('#search-results')) return;

    const depart = new URLSearchParams(window.location.search).get('q') || '';
    champ.value = depart;

    champ.addEventListener('input', () => afficher(champ.value, tri.value));
    formulaire.addEventListener('submit', (e) => {
      e.preventDefault();
      afficher(champ.value, tri.value);
    });
    tri.addEventListener('change', () => afficher(champ.value, tri.value));

    afficher(depart, tri.value);
  }

  document.addEventListener('DOMContentLoaded', demarrer);
})();
