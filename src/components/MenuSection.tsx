import React, { useEffect, useState } from 'react';
import { MENU, SAUCES } from '../data';
import { trackEvent } from '../config/analytics';

import {
  Coffee,
  Utensils,
  Search,
  X,
  Phone,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  Copy,
  Check,
  UtensilsCrossed,
  ChevronDown
} from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - CARTE INTERACTIVE
// ==========================================

type OrderMode = 'sur-place' | 'emporter';

type CartItem = {
  key: string;
  name: string;
  price: number;
  quantity: number;
  note: string;
};

const STORAGE_KEY = 'devran-kebab-cart';
const MODE_KEY = 'devran-kebab-order-mode';
const NOTE_KEY = 'devran-kebab-order-note';

const allProducts = MENU.flatMap(group => group.items);

// ==========================================
// FORMATAGE DES PRIX
// ==========================================

const formatPrice = (price: number) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(price / 100);

const parsePrice = (price: string): number | null => {

  if (price.trim().toUpperCase() === 'OFFERT') {
    return 0;
  }

  const match = price.trim().match(
    /^(\d+)(?:[,.](\d{1,2}))?\s*€$/
  );

  if (!match) return null;

  return Number(match[1]) * 100 +
    Number((match[2] || '').padEnd(2, '0'));

};

// ==========================================
// TARIFS SELON LE MODE DE CONSOMMATION
// ==========================================

const getProductPrice = (
  rawPrice: string,
  mode: OrderMode
): number | null => {

  const prices = rawPrice.split('/').map(parsePrice);

  if (prices.length === 2) {
    return mode === 'sur-place'
      ? prices[0]
      : prices[1];
  }

  return prices.length === 1 ? prices[0] : null;

};

// ==========================================
// RECHERCHE SANS ACCENTS
// ==========================================

const normalizeText = (text: string) =>
  text.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

// ==========================================
// RÉCUPÉRATION DU MODE SAUVEGARDÉ
// ==========================================

const getSavedMode = (): OrderMode => {

  try {

    return localStorage.getItem(MODE_KEY) === 'sur-place'
      ? 'sur-place'
      : 'emporter';

  } catch {

    return 'emporter';

  }

};

// ==========================================
// ACTUALISATION DES TARIFS DU PANIER
// ==========================================

const refreshCart = (
  cart: CartItem[],
  mode: OrderMode
): CartItem[] => {

  return cart.flatMap(item => {

    const productId = item.key.replace(
      /-(sur-place|place|emporter)$/,
      ''
    );

    const product = allProducts.find(
      product => product.id === productId
    );

    if (!product || !product.price) {
      return [];
    }

    const currentPrice = getProductPrice(
      product.price,
      mode
    );

    if (currentPrice === null) {
      return [];
    }

    return [{
      ...item,
      key: product.id,
      name: product.name,
      price: currentPrice
    }];

  });

};

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

const MenuSection: React.FC = () => {

  const [search, setSearch] = useState('');

  const [category, setCategory] = useState<string>(
    MENU[0]?.title || 'all'
  );

  const [expandedCategory, setExpandedCategory] =
    useState<string | null>(null);

  const [saucesOpen, setSaucesOpen] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);

  const [copied, setCopied] = useState(false);

  const isSearching = search.trim().length > 0;

  const [orderMode, setOrderMode] =
    useState<OrderMode>(getSavedMode);

  const [generalNote, setGeneralNote] =
    useState(() => {

      try {

        return localStorage.getItem(NOTE_KEY) || '';

      } catch {

        return '';

      }

    });

  // ==========================================
  // RÉCUPÉRATION DU PANIER
  // ==========================================

  const [cart, setCart] = useState<CartItem[]>(() => {

    try {

      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(parsed)) return [];

      const validItems = parsed.filter(item =>
        item &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99 &&
        typeof item.note === 'string'
      );

      return refreshCart(validItems, getSavedMode());

    } catch {

      return [];

    }

  });

  // ==========================================
  // SAUVEGARDE AUTOMATIQUE
  // ==========================================

  useEffect(() => {

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
      );

      localStorage.setItem(MODE_KEY, orderMode);
      localStorage.setItem(NOTE_KEY, generalNote);

    } catch {

      // Le panier reste utilisable sans sauvegarde.

    }

    setCopied(false);

  }, [cart, orderMode, generalNote]);

  // ==========================================
  // CHANGEMENT DU MODE DE CONSOMMATION
  // ==========================================

  const changeOrderMode = (mode: OrderMode) => {

    if (mode === orderMode) return;

    trackEvent('order_mode_selected', {
      order_mode: mode
    });

    setOrderMode(mode);

    setCart(previous =>
      refreshCart(previous, mode)
    );

  };

  // ==========================================
  // GESTION DE L'OUVERTURE DU PANIER
  // ==========================================

  useEffect(() => {

    if (!cartOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {

      document.getElementById('close-cart-button')
        ?.focus({ preventScroll: true });

    });

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {

        event.preventDefault();
        setCartOpen(false);
        return;

      }

      if (event.key !== 'Tab') return;

      const dialog =
        document.getElementById('cart-dialog');

      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(element =>
        element.getClientRects().length > 0
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (!dialog.contains(document.activeElement)) {

        event.preventDefault();
        first.focus();

      } else if (
        event.shiftKey &&
        document.activeElement === first
      ) {

        event.preventDefault();
        last.focus();

      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {

        event.preventDefault();
        first.focus();

      }

    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {

      window.cancelAnimationFrame(frame);

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        'keydown',
        handleKeyDown
      );

      if (previousFocus?.isConnected) {

        previousFocus.focus({
          preventScroll: true
        });

      }

    };

  }, [cartOpen]);

  // ==========================================
  // AJOUTER UN PRODUIT
  // ==========================================

  const addToCart = (
    key: string,
    name: string,
    price: number
  ) => {

    const existing = cart.find(
      item =>
        item.key === key &&
        item.price === price &&
        !item.note
    );

    if (existing && existing.quantity >= 99) return;

    trackEvent('cart_add_product', {
      product_id: key,
      product_name: name,
      product_price: price / 100,
      quantity: 1,
      order_mode: orderMode,
      currency: 'EUR'
    });

    setCart(previous => {

      const existing = previous.find(
        item =>
          item.key === key &&
          item.price === price &&
          !item.note
      );

      if (existing) {

        return previous.map(item =>
          item === existing
            ? {
                ...item,
                quantity: Math.min(
                  99,
                  item.quantity + 1
                )
              }
            : item
        );

      }

      return [
        ...previous,
        {
          key,
          name,
          price,
          quantity: 1,
          note: ''
        }
      ];

    });

  };

  // ==========================================
  // MODIFIER UNE QUANTITÉ
  // ==========================================

  const updateQuantity = (
    index: number,
    change: number
  ) => {

    const item = cart[index];

    if (!item) return;

    if (change > 0 && item.quantity >= 99) return;

    trackEvent(
      change > 0
        ? 'cart_add_product'
        : 'cart_remove_product',
      {
        product_id: item.key,
        product_name: item.name,
        product_price: item.price / 100,
        quantity: Math.abs(change),
        order_mode: orderMode,
        currency: 'EUR'
      }
    );

    setCart(previous =>
      previous.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity: Math.min(
                99,
                item.quantity + change
              )
            }
          : item
      ).filter(item => item.quantity > 0)
    );

  };

  // ==========================================
  // SUPPRIMER UN PRODUIT
  // ==========================================

  const removeItem = (index: number) => {

    const item = cart[index];

    if (!item) return;

    trackEvent('cart_remove_product', {
      product_id: item.key,
      product_name: item.name,
      product_price: item.price / 100,
      quantity: item.quantity,
      order_mode: orderMode,
      currency: 'EUR'
    });

    setCart(previous =>
      previous.filter((_, i) => i !== index)
    );

  };

  // ==========================================
  // AJOUTER DES PRÉCISIONS
  // ==========================================

  const updateNote = (
    index: number,
    note: string
  ) => {

    setCart(previous =>
      previous.map((item, i) =>
        i === index
          ? { ...item, note }
          : item
      )
    );

  };

  // ==========================================
  // PERSONNALISER UNE UNITÉ SÉPARÉMENT
  // ==========================================

  const separateItem = (index: number) => {

    setCart(previous => {

      const item = previous[index];

      if (!item || item.quantity < 2) {
        return previous;
      }

      return previous.flatMap((line, i) =>
        i === index
          ? [
              {
                ...line,
                quantity: line.quantity - 1
              },
              {
                ...line,
                quantity: 1
              }
            ]
          : [line]
      );

    });

  };

  // ==========================================
  // CALCUL DU TOTAL
  // ==========================================

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // ==========================================
  // OUVERTURE DU PANIER ET STATISTIQUES
  // ==========================================

  const openCart = () => {

    trackEvent('view_cart', {
      cart_quantity: totalItems,
      cart_value: total / 100,
      order_mode: orderMode,
      currency: 'EUR'
    });

    setCartOpen(true);

  };

  // ==========================================
  // VIDER LE PANIER
  // ==========================================

  const clearCart = () => {

    if (!window.confirm('Vider votre panier ?')) {
      return;
    }

    trackEvent('clear_cart', {
      cart_quantity: totalItems,
      cart_value: total / 100,
      order_mode: orderMode,
      currency: 'EUR'
    });

    cart.forEach(item => {

      trackEvent('cart_remove_product', {
        product_id: item.key,
        product_name: item.name,
        product_price: item.price / 100,
        quantity: item.quantity,
        order_mode: orderMode,
        currency: 'EUR'
      });

    });

    setCart([]);
    setGeneralNote('');

  };

  // ==========================================
  // RECHERCHE GLOBALE
  // ==========================================

  const filteredMenu = MENU
    .map(group => ({

      ...group,

      items: group.items.filter(item => {

        const description =
          'description' in item
            ? item.description || ''
            : '';

        return normalizeText(
          `${group.title} ${item.name} ${description}`
        ).includes(normalizeText(search));

      })

    }))
    .filter(group => group.items.length > 0);

  const totalProducts = filteredMenu.reduce(
    (sum, group) =>
      sum + group.items.length,
    0
  );

  const resetFilters = () => {

    setSearch('');
    setCategory(MENU[0]?.title || 'all');
    setExpandedCategory(null);

  };

  const toggleCategory = (title: string) => {

    setExpandedCategory(previous =>
      previous === title ? null : title
    );

    setCategory(title);

  };

  // ==========================================
  // COPIER LE RÉCAPITULATIF
  // ==========================================

  const copyOrder = async () => {

    const text = [

      'MA COMMANDE - DEVRAN KEBAB',

      '',

      orderMode === 'sur-place'
        ? 'Commande sur place'
        : 'Commande à emporter',

      '',

      ...cart.map(item =>
        `${item.quantity} x ${item.name} - ${
          formatPrice(item.quantity * item.price)
        }${item.note ? `\nPrécisions : ${item.note}` : ''}`
      ),

      '',

      generalNote
        ? `Informations complémentaires : ${generalNote}`
        : '',

      `Total estimé : ${formatPrice(total)}`,

      '',

      'Simulation uniquement. Commande à confirmer par téléphone.'

    ].join('\n');

    try {

      await navigator.clipboard.writeText(text);

      trackEvent('copy_order', {
        cart_quantity: totalItems,
        cart_value: total / 100,
        order_mode: orderMode,
        currency: 'EUR'
      });

      setCopied(true);

    } catch {

      window.prompt(
        'Copiez votre récapitulatif :',
        text
      );

    }

  };

  // ==========================================
  // SUIVI DES INTENTIONS DE COMMANDE
  // ==========================================

  const trackOrderPhone = () => {

    trackEvent('click_order_phone', {
      cart_quantity: totalItems,
      cart_value: total / 100,
      order_mode: orderMode,
      currency: 'EUR'
    });

  };

  // ==========================================
  // AFFICHAGE DE LA CARTE
  // ==========================================

  return (

    <section
      id="menu"
      className="relative bg-brand-gray py-8 md:py-12 font-sans scroll-mt-36"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* TITRE DE LA CARTE */}

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

          <div>

            <span className="mb-2 inline-block rounded-full bg-red-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand-red">

              Fait Maison · 100 % Veau

            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl">

              Notre <span className="text-brand-red">Carte</span>

            </h2>

            <p className="mt-2 text-sm text-gray-600">

              Composez votre commande avant de nous appeler.

            </p>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-brand-black">

            <Coffee
              size={17}
              className="text-brand-red"
              aria-hidden="true"
            />

            Thé turc offert

          </div>

        </div>

        {/* SIMULATEUR COMPACT */}

        <div className="mb-4 rounded-2xl bg-brand-black p-4 text-white md:p-5">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>

              <h3 className="text-sm font-bold md:text-lg">

                Préparez votre commande

              </h3>

              <p
                className="mt-1 text-xs text-gray-300"
                aria-live="polite"
              >

                Total estimé : {formatPrice(total)}

              </p>

            </div>

            <button
              type="button"
              onClick={openCart}
              aria-haspopup="dialog"
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-brand-red px-3 py-3 text-sm font-bold text-white transition-transform active:scale-95"
            >

              <ShoppingBag size={19} />

              Panier ({totalItems})

            </button>

          </div>

          {/* MODE DE CONSOMMATION */}

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">

            <button
              type="button"
              onClick={() => changeOrderMode('sur-place')}
              aria-pressed={orderMode === 'sur-place'}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition-colors ${
                orderMode === 'sur-place'
                  ? 'bg-brand-red text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >

              <UtensilsCrossed size={17} />

              Sur place

            </button>

            <button
              type="button"
              onClick={() => changeOrderMode('emporter')}
              aria-pressed={orderMode === 'emporter'}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition-colors ${
                orderMode === 'emporter'
                  ? 'bg-brand-red text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >

              <ShoppingBag size={17} />

              À emporter

            </button>

          </div>

          <p className="mt-2 text-[11px] text-gray-300">

            Les tarifs des assiettes concernées s'adaptent
            à votre mode de consommation.

          </p>

        </div>

        {/* RECHERCHE ET FILTRES */}

        <div className="mb-5 rounded-2xl bg-white p-3 shadow-sm md:p-4">

          <div className="relative">

            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-red"
              aria-hidden="true"
            />

            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Rechercher un produit..."
              aria-label="Rechercher un produit"
              className="w-full rounded-xl border border-gray-200 bg-brand-gray py-3 pl-10 pr-12 text-base outline-none focus:border-brand-red"
            />

            {search && (

              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Effacer la recherche"
                className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-brand-gray rounded-r-xl text-gray-500"
              >

                <X size={17} />

              </button>

            )}

          </div>

          {/* ONGLETS ORDINATEUR */}

          {!isSearching && (

            <div
              className="mt-3 hidden flex-wrap gap-2 md:flex"
              aria-label="Catégories de produits"
            >

              {MENU.map(group => (

                <button
                  key={group.title}
                  type="button"
                  onClick={() => {

                    setCategory(group.title);
                    setExpandedCategory(group.title);

                  }}
                  aria-pressed={category === group.title}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    category === group.title
                      ? 'bg-brand-red text-white'
                      : 'bg-brand-gray text-gray-600 hover:text-brand-red'
                  }`}
                >

                  {group.title.replace(/^Nos\s+/i, '')}

                </button>

              ))}

            </div>

          )}

          {/* RÉSULTATS DE RECHERCHE */}

          {isSearching && (

            <div
              aria-live="polite"
              className="mt-3 flex items-center justify-between gap-3 text-xs text-gray-600"
            >

              <span>

                {totalProducts} résultat{totalProducts !== 1 ? 's' : ''}

              </span>

              <button
                type="button"
                onClick={resetFilters}
                className="font-bold text-brand-red"
              >

                Réinitialiser

              </button>

            </div>

          )}

        </div>

        {/* CATÉGORIES INTERACTIVES */}

        <div className="mb-5 space-y-3">

          {filteredMenu.map((group, index) => {

            const mobileExpanded =
              isSearching ||
              expandedCategory === group.title;

            const desktopVisible =
              isSearching ||
              category === 'all' ||
              category === group.title;

            const panelId = `menu-category-${index}`;

            return (

              <div
                key={group.title}
                className={`overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${
                  desktopVisible ? '' : 'md:hidden'
                }`}
              >

                {/* EN-TÊTE MOBILE */}

                {isSearching ? (

                  <div className="border-b border-gray-100 px-4 py-4 md:hidden">

                    <h3 className="font-display text-xl uppercase text-brand-black">

                      {group.title}

                    </h3>

                    <p className="text-xs text-gray-500">

                      {group.items.length} résultat{group.items.length !== 1 ? 's' : ''}

                    </p>

                  </div>

                ) : (

                  <h3 className="md:hidden">

                    <button
                      type="button"
                      onClick={() => toggleCategory(group.title)}
                      aria-expanded={mobileExpanded}
                      aria-controls={panelId}
                      className="flex min-h-[72px] w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-gray-50"
                    >

                      <span>

                        <span className="block font-display text-xl uppercase text-brand-black">

                          {group.title}

                        </span>

                        <span className="text-xs font-normal text-gray-500">

                          {group.items.length} produit{group.items.length !== 1 ? 's' : ''}

                        </span>

                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-brand-red">

                        <ChevronDown
                          size={20}
                          aria-hidden="true"
                          className={`transition-transform ${
                            mobileExpanded ? 'rotate-180' : ''
                          }`}
                        />

                      </span>

                    </button>

                  </h3>

                )}

                {/* TITRE ORDINATEUR */}

                <div className="hidden border-b border-gray-100 px-6 py-5 md:block">

                  <div className="flex items-center justify-between gap-3">

                    <h3 className="font-display text-3xl uppercase">

                      {group.title}

                    </h3>

                    <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-brand-red">

                      {group.items.length} produit{group.items.length !== 1 ? 's' : ''}

                    </span>

                  </div>

                </div>

                {/* LISTE DES PRODUITS */}

                <div
                  id={panelId}
                  className={`${
                    mobileExpanded ? 'block' : 'hidden'
                  } md:block`}
                >

                  <div className="grid grid-cols-1 gap-4 border-t border-gray-100 p-4 md:grid-cols-2 md:gap-x-10 md:border-t-0 md:p-6">

                    {group.items.map(item => {

                      const rawPrice = item.price || '';

                      const currentPrice = getProductPrice(
                        rawPrice,
                        orderMode
                      );

                      const hasOptions =
                        rawPrice.includes('/');

                      const placePrice = getProductPrice(
                        rawPrice,
                        'sur-place'
                      );

                      const takeawayPrice = getProductPrice(
                        rawPrice,
                        'emporter'
                      );

                      const description =
                        'description' in item
                          ? item.description
                          : undefined;

                      const productQuantity = cart
                        .filter(line => line.key === item.id)
                        .reduce(
                          (sum, line) => sum + line.quantity,
                          0
                        );

                      return (

                        <div
                          key={item.id}
                          className="border-b border-gray-100 pb-4"
                        >

                          <div className="grid grid-cols-[minmax(0,1fr)_65px_44px] items-center gap-2 sm:gap-3">

                            <h4 className="min-w-0 break-words font-display text-lg leading-tight md:text-xl">

                              {item.name}

                            </h4>

                            <span className="whitespace-nowrap text-right font-display text-lg font-bold tabular-nums text-brand-red">

                              {currentPrice === 0
                                ? 'OFFERT'
                                : currentPrice !== null
                                  ? formatPrice(currentPrice)
                                  : rawPrice
                              }

                            </span>

                            {currentPrice !== null ? (

                              <button
                                type="button"
                                onClick={() =>
                                  addToCart(
                                    item.id,
                                    item.name,
                                    currentPrice
                                  )
                                }
                                aria-label={`Ajouter ${item.name} au panier`}
                                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white transition-transform hover:opacity-90 active:scale-90"
                              >

                                <Plus size={21} />

                                {productQuantity > 0 && (

                                  <span
                                    aria-hidden="true"
                                    className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-brand-black px-1 text-[10px] font-bold text-white"
                                  >

                                    {productQuantity}

                                  </span>

                                )}

                              </button>

                            ) : (

                              <span aria-hidden="true" />

                            )}

                          </div>

                          {description && (

                            <p className="mt-2 text-xs leading-relaxed text-gray-600">

                              {description.replace(
                                /\s*\(Sur place \/ Emporter\)/gi,
                                ''
                              )}

                            </p>

                          )}

                          {hasOptions &&
                            placePrice !== null &&
                            takeawayPrice !== null && (

                              <p className="mt-1 text-[11px] text-gray-600">

                                {formatPrice(placePrice)} sur place
                                {' · '}
                                {formatPrice(takeawayPrice)} à emporter

                              </p>

                          )}

                          {item.name.toUpperCase().trim() ===
                            'ASSIETTE PATRON' && (

                              <p className="mt-1 text-xs text-gray-600">

                                Viande de kebab, 2 steaks avec
                                fromage et 1 merguez.

                              </p>

                          )}

                        </div>

                      );

                    })}

                  </div>

                </div>

              </div>

            );

          })}

        </div>

        {/* AUCUN RÉSULTAT */}

        {filteredMenu.length === 0 && (

          <div className="mb-5 rounded-2xl bg-white p-8 text-center">

            <Search
              size={32}
              className="mx-auto mb-4 text-brand-red"
              aria-hidden="true"
            />

            <h3 className="font-display text-2xl">

              Aucun produit trouvé

            </h3>

            <p className="mt-3 text-sm text-gray-600">

              Essayez un autre mot-clé.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 font-bold text-brand-red"
            >

              Afficher toute la carte

            </button>

          </div>

        )}

        {/* NOS SAUCES */}

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          <h3>

            <button
              type="button"
              onClick={() => setSaucesOpen(previous => !previous)}
              aria-expanded={saucesOpen}
              aria-controls="menu-sauces"
              className="flex min-h-[72px] w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-gray-50"
            >

              <span className="flex items-center gap-3">

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-brand-red">

                  <Utensils
                    size={21}
                    aria-hidden="true"
                  />

                </span>

                <span>

                  <span className="block font-display text-xl">

                    Nos sauces

                  </span>

                  <span className="text-xs font-normal text-gray-500">

                    Découvrez nos {SAUCES.length} sauces

                  </span>

                </span>

              </span>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-brand-red">

                <ChevronDown
                  size={20}
                  className={`transition-transform ${
                    saucesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />

              </span>

            </button>

          </h3>

          <div
            id="menu-sauces"
            hidden={!saucesOpen}
          >

            <div className="grid grid-cols-2 gap-2 border-t border-gray-100 p-4 sm:grid-cols-3 lg:grid-cols-4">

              {SAUCES.map(sauce => (

                <span
                  key={sauce}
                  className={`rounded-xl px-3 py-3 text-center text-sm font-bold ${
                    sauce.toLowerCase().includes('maison')
                      ? 'bg-brand-red text-white'
                      : 'bg-brand-gray text-gray-600'
                  }`}
                >

                  {sauce}

                </span>

              ))}

            </div>

          </div>

        </div>

        {/* COMMANDE PAR TÉLÉPHONE */}

        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl bg-brand-black p-5 text-center text-white md:flex-row md:p-6 md:text-left">

          <div>

            <h3 className="font-display text-2xl md:text-3xl">

              UNE ENVIE ?

              <span className="text-brand-red">

                {' '}UNE ADRESSE.

              </span>

            </h3>

            <p className="mt-2 text-xs text-gray-300 sm:text-sm">

              Commandez directement auprès de notre équipe.

            </p>

          </div>

          <a
            href="tel:0384860875"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-red px-5 py-3.5 font-bold text-white transition-transform active:scale-95"
          >

            <Phone size={19} />

            03 84 86 08 75

          </a>

        </div>

      </div>

      {/* PANIER FLOTTANT */}

      {totalItems > 0 && !cartOpen && (

        <button
          type="button"
          onClick={openCart}
          aria-haspopup="dialog"
          aria-label={`Ouvrir mon panier, ${totalItems} produits, total ${formatPrice(total)}`}
          className="fixed bottom-[calc(100px+env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-3 rounded-2xl bg-brand-red px-4 py-3 text-white shadow-2xl transition-transform active:scale-95 md:bottom-8 md:right-8"
        >

          <ShoppingBag size={23} />

          <span className="text-left">

            <span className="block text-xs font-bold">

              {totalItems} produit{totalItems > 1 ? 's' : ''}

            </span>

            <span className="block text-lg font-black tabular-nums">

              {formatPrice(total)}

            </span>

          </span>

        </button>

      )}

      {/* PANIER ADAPTATIF */}

      {cartOpen && (

        <div className="fixed inset-0 z-[100]">

          {/* ARRIÈRE-PLAN */}

          <div
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* FENÊTRE DU PANIER */}

          <aside
            id="cart-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute bottom-0 right-0 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:top-0 md:h-full md:max-w-md md:rounded-none"
          >

            {/* EN-TÊTE */}

            <div className="shrink-0 bg-brand-black p-5 text-white md:p-6">

              <div
                className="mb-3 flex justify-center md:hidden"
                aria-hidden="true"
              >

                <div className="h-1 w-10 rounded-full bg-white/30" />

              </div>

              <div className="flex items-center justify-between gap-4">

                <div>

                  <span className="text-xs font-black tracking-widest text-red-400">

                    DEVRAN KEBAB

                  </span>

                  <h2
                    id="cart-title"
                    className="mt-1 font-display text-3xl"
                  >

                    Votre panier

                  </h2>

                  <p className="mt-1 text-xs text-gray-300">

                    {totalItems} produit{totalItems !== 1 ? 's' : ''}

                  </p>

                </div>

                <button
                  id="close-cart-button"
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Fermer le panier"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >

                  <X size={25} />

                </button>

              </div>

              {/* MODE DE CONSOMMATION */}

              <div className="mt-4 grid grid-cols-2 gap-2">

                <button
                  type="button"
                  onClick={() => changeOrderMode('sur-place')}
                  aria-pressed={orderMode === 'sur-place'}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 py-3 text-xs font-bold ${
                    orderMode === 'sur-place'
                      ? 'bg-brand-red text-white'
                      : 'bg-white/10 text-white'
                  }`}
                >

                  <UtensilsCrossed size={17} />

                  Sur place

                </button>

                <button
                  type="button"
                  onClick={() => changeOrderMode('emporter')}
                  aria-pressed={orderMode === 'emporter'}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 py-3 text-xs font-bold ${
                    orderMode === 'emporter'
                      ? 'bg-brand-red text-white'
                      : 'bg-white/10 text-white'
                  }`}
                >

                  <ShoppingBag size={17} />

                  À emporter

                </button>

              </div>

            </div>

            {/* LISTE DES PRODUITS */}

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 md:p-5">

              {cart.length === 0 && (

                <div className="py-12 text-center">

                  <ShoppingBag
                    size={48}
                    className="mx-auto mb-4 text-gray-300"
                  />

                  <h3 className="font-display text-2xl">

                    Votre panier est vide

                  </h3>

                  <p className="mt-3 text-sm text-gray-500">

                    Ajoutez vos produits préférés.

                  </p>

                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 rounded-xl bg-brand-red px-6 py-3 font-bold text-white"
                  >

                    Découvrir la carte

                  </button>

                </div>

              )}

              {cart.map((item, index) => (

                <div
                  key={`${item.key}-${index}`}
                  className="rounded-2xl border border-gray-200 p-4"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="min-w-0">

                      <h3 className="break-words font-display text-lg">

                        {item.name}

                      </h3>

                      <span className="text-xs text-gray-500">

                        {formatPrice(item.price)} / unité

                      </span>

                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      aria-label={`Supprimer ${item.name}`}
                      className="shrink-0 p-3 text-gray-500 hover:text-brand-red"
                    >

                      <Trash2 size={18} />

                    </button>

                  </div>

                  {/* QUANTITÉS */}

                  <div className="mt-4 flex items-center justify-between gap-3">

                    <div className="flex items-center gap-3">

                      <button
                        type="button"
                        onClick={() => updateQuantity(index, -1)}
                        aria-label={`Diminuer la quantité de ${item.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100"
                      >

                        <Minus size={18} />

                      </button>

                      <span className="font-black tabular-nums">

                        {item.quantity}

                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(index, 1)}
                        disabled={item.quantity >= 99}
                        aria-label={`Augmenter la quantité de ${item.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red text-white disabled:opacity-50"
                      >

                        <Plus size={18} />

                      </button>

                    </div>

                    <span className="whitespace-nowrap text-xl font-black tabular-nums text-brand-red">

                      {formatPrice(item.price * item.quantity)}

                    </span>

                  </div>

                  {/* PRÉCISIONS FACULTATIVES */}

                  <label className="mt-4 block text-xs font-bold text-gray-600">

                    Précisions facultatives

                    <textarea
                      value={item.note}
                      onChange={event =>
                        updateNote(index, event.target.value)
                      }
                      maxLength={300}
                      placeholder="Ex. : sauce blanche, sans oignons..."
                      className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-base font-normal"
                      rows={2}
                    />

                  </label>

                  {item.quantity > 1 && (

                    <button
                      type="button"
                      onClick={() => separateItem(index)}
                      className="mt-3 text-xs font-bold text-brand-red"
                    >

                      Personnaliser une unité séparément

                    </button>

                  )}

                </div>

              ))}

              {cart.length > 0 && (

                <>

                  <label className="block text-sm font-bold">

                    Informations complémentaires

                    <textarea
                      value={generalNote}
                      onChange={event =>
                        setGeneralNote(event.target.value)
                      }
                      maxLength={500}
                      placeholder="Une précision pour votre commande..."
                      className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-base font-normal"
                      rows={3}
                    />

                  </label>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="flex items-center gap-2 py-2 text-sm font-bold text-gray-600 hover:text-brand-red"
                  >

                    <Trash2 size={16} />

                    Vider mon panier

                  </button>

                </>

              )}

            </div>

            {/* TOTAL ET APPEL */}

            <div
              className="shrink-0 border-t border-gray-200 bg-white p-4 md:p-5"
              style={{
                paddingBottom:
                  'calc(16px + env(safe-area-inset-bottom))'
              }}
            >

              <p className="mb-2 text-xs font-bold text-gray-500">

                {orderMode === 'sur-place'
                  ? 'Commande sur place'
                  : 'Commande à emporter'
                }

              </p>

              <div className="mb-4 flex items-center justify-between gap-3">

                <span className="text-lg font-black">

                  Total estimé

                </span>

                <span
                  className="whitespace-nowrap font-display text-3xl tabular-nums text-brand-red sm:text-4xl"
                  aria-live="polite"
                >

                  {formatPrice(total)}

                </span>

              </div>

              {cart.length > 0 && (

                <>

                  <button
                    type="button"
                    onClick={copyOrder}
                    className="mb-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 p-3 font-bold transition-colors hover:bg-gray-50"
                  >

                    {copied
                      ? <Check size={18} />
                      : <Copy size={18} />
                    }

                    {copied
                      ? 'Commande copiée !'
                      : 'Copier ma commande'
                    }

                  </button>

                  <a
                    href="tel:0384860875"
                    onClick={trackOrderPhone}
                    className="flex min-h-11 w-full items-center justify-center gap-3 rounded-xl bg-brand-red py-4 font-black text-white"
                  >

                    <Phone size={20} />

                    Appeler pour commander

                  </a>

                </>

              )}

              <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-500">

                Ceci est une simulation. Aucun paiement
                ni aucune commande ne sont transmis.
                Le prix final est confirmé par notre équipe.

              </p>

            </div>

          </aside>

        </div>

      )}

    </section>

  );

};

export default MenuSection;
