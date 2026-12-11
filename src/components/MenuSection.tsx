import React, { useEffect, useState } from 'react';
import { MENU, SAUCES } from '../data';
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
  Check
} from 'lucide-react';

type CartItem = {
  key: string;
  name: string;
  price: number;
  quantity: number;
  note: string;
};

const STORAGE_KEY = 'devran-kebab-cart';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(price / 100);

const parsePrice = (price: string): number | null => {

  if (price.trim().toUpperCase() === 'OFFERT') return 0;

  const match = price.trim().match(
    /^(\d+)(?:[,.](\d{1,2}))?\s*€$/
  );

  if (!match) return null;

  return Number(match[1]) * 100 +
    Number((match[2] || '').padEnd(2, '0'));

};

const normalizeText = (text: string) =>
  text.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const MenuSection: React.FC = () => {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generalNote, setGeneralNote] = useState('');

  // RÉCUPÉRATION DU PANIER

  const [cart, setCart] = useState<CartItem[]>(() => {

    try {

      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(parsed)) return [];

      return parsed.filter(item =>
        item &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        Number.isInteger(item.price) &&
        item.price >= 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99 &&
        typeof item.note === 'string'
      );

    } catch {

      return [];

    }

  });

  // SAUVEGARDE AUTOMATIQUE DU PANIER

  useEffect(() => {

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
      );

    } catch {
      // Le panier reste utilisable sans sauvegarde.
    }

    setCopied(false);

  }, [cart]);

  useEffect(() => {
    setCopied(false);
  }, [generalNote]);

  // FERMETURE DU PANIER

  useEffect(() => {

    if (!cartOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {
        setCartOpen(false);
      }

    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {

      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        'keydown',
        closeOnEscape
      );

    };

  }, [cartOpen]);

  // AJOUTER UN PRODUIT

  const addToCart = (
    key: string,
    name: string,
    price: number
  ) => {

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
                quantity: Math.min(99, item.quantity + 1)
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

  // MODIFIER LA QUANTITÉ

  const updateQuantity = (
    index: number,
    change: number
  ) => {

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

  // SUPPRIMER UN PRODUIT

  const removeItem = (index: number) => {

    setCart(previous =>
      previous.filter((_, i) => i !== index)
    );

  };

  // PERSONNALISER UN PRODUIT

  const updateNote = (
    index: number,
    note: string
  ) => {

    setCart(previous =>
      previous.map((item, i) =>
        i === index ? { ...item, note } : item
      )
    );

  };

  // SÉPARER UN PRODUIT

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
                quantity: 1,
                note: ''
              }
            ]
          : [line]
      );

    });

  };

  // CALCUL DU TOTAL

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) =>
      sum + item.quantity,
    0
  );

  // RECHERCHE ET FILTRES

  const filteredMenu = MENU
    .filter(group =>
      category === 'all' ||
      group.title === category
    )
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

  // RÉINITIALISER LES FILTRES

  const resetFilters = () => {

    setSearch('');
    setCategory('all');

  };

  // COPIER LA COMMANDE

  const copyOrder = async () => {

    const text = [

      'MA COMMANDE - DEVRAN KEBAB',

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

      'Simulation uniquement - commande à confirmer par téléphone.'

    ].join('\n');

    try {

      await navigator.clipboard.writeText(text);

      setCopied(true);

    } catch {

      window.prompt(
        'Copiez votre récapitulatif :',
        text
      );

    }

  };

  return (

    <section
      id="menu"
      className="relative py-16 md:py-24 bg-brand-gray font-sans scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        {/* TITRE DE LA CARTE */}

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">

          <div>

            <div className="inline-block px-3 py-1 bg-red-100 text-brand-red rounded-full text-[10px] font-black uppercase mb-4 tracking-widest">

              Fait Maison • 100% Veau

            </div>

            <h2 className="text-6xl md:text-8xl font-display leading-[0.85]">

              Notre <span className="text-brand-red">Carte</span>

            </h2>

            <p className="text-gray-500 text-sm md:text-base font-medium mt-5 max-w-lg leading-relaxed">

              Découvrez nos spécialités et préparez
              votre commande avant de nous appeler.

            </p>

          </div>

          {/* THÉ TURC OFFERT */}

          <div className="self-start bg-brand-black text-white px-6 py-5 rounded-[2rem] font-display text-xl flex items-center gap-3 rotate-2">

            <Coffee
              size={28}
              className="text-brand-red shrink-0"
            />

            THÉ TURC OFFERT

          </div>

        </div>

        {/* PRÉSENTATION DU SIMULATEUR */}

        <div className="bg-brand-black text-white rounded-[2rem] p-6 md:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">

          <div>

            <span className="text-xs font-black uppercase tracking-widest text-red-400">

              Préparez votre commande

            </span>

            <h3 className="font-display text-3xl md:text-4xl mt-2">

              COMPOSEZ. CALCULEZ. APPELEZ.

            </h3>

            <p className="text-gray-300 text-sm mt-3 max-w-lg leading-relaxed">

              Ajoutez vos produits préférés à votre panier
              pour connaître le montant estimé de votre
              commande avant de nous appeler.

            </p>

          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="w-full md:w-auto shrink-0 bg-brand-red text-white rounded-2xl px-6 py-4 font-black flex items-center justify-center gap-3 active:scale-95 transition-transform"
          >

            <ShoppingBag size={22} />

            Mon panier ({totalItems})

          </button>

        </div>

        {/* RECHERCHE ET CATÉGORIES */}

        <div className="bg-white rounded-[2rem] p-5 md:p-7 shadow-sm mb-12">

          <div className="relative">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-red"
            />

            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Rechercher un produit..."
              aria-label="Rechercher un produit"
              className="w-full bg-brand-gray rounded-xl pl-12 pr-5 py-4 text-base border border-gray-100 focus:border-brand-red outline-none"
            />

          </div>

          <div className="flex flex-wrap gap-2 mt-5">

            {[
              {
                title: 'all',
                label: 'Toute la carte'
              },
              ...MENU.map(group => ({
                title: group.title,
                label: group.title.replace(/^Nos\s+/i, '')
              }))
            ].map(group => (

              <button
                key={group.title}
                type="button"
                onClick={() => setCategory(group.title)}
                aria-pressed={category === group.title}
                className={`px-4 py-3 rounded-full text-xs md:text-sm font-black transition-colors ${
                  category === group.title
                    ? 'bg-brand-red text-white shadow-sm'
                    : 'bg-brand-gray text-gray-600 hover:text-brand-red'
                }`}
              >

                {group.label}

              </button>

            ))}

          </div>

          <div className="flex justify-between items-center mt-5">

            <span
              className="text-xs text-gray-500"
              aria-live="polite"
            >

              {totalProducts} produit{totalProducts !== 1 ? 's' : ''}

            </span>

            {(search || category !== 'all') && (

              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-brand-red font-bold"
              >

                Réinitialiser

              </button>

            )}

          </div>

        </div>

        {/* AFFICHAGE DES PRODUITS */}

        <div className={`grid grid-cols-1 gap-x-12 gap-y-12 mb-16 ${
          filteredMenu.length === 1
            ? 'max-w-2xl mx-auto'
            : 'md:grid-cols-2 lg:grid-cols-3'
        }`}>

          {filteredMenu.map(group => (

            <div
              key={group.title}
              className="min-w-0"
            >

              {/* TITRE DE LA CATÉGORIE */}

              <div className="border-b-[6px] border-brand-red pb-3 mb-6">

                <h3 className="font-display text-3xl uppercase">

                  {group.title}

                </h3>

              </div>

              <div className="space-y-5">

                {group.items.map(item => {

                  const rawPrice = item.price || '';

                  const description =
                    'description' in item
                      ? item.description
                      : undefined;

                  const prices = rawPrice
                    .split('/')
                    .map(parsePrice);

                  const hasOptions =
                    prices.length === 2 &&
                    prices.every(price => price !== null);

                  const canAdd =
                    !hasOptions &&
                    prices.length === 1 &&
                    prices[0] !== null;

                  return (

                    <div
                      key={item.id}
                      className="pb-4 border-b border-gray-200"
                    >

                      {/* NOM + PRIX ALIGNÉS + BOUTON */}

                      <div className={`grid items-center gap-3 ${
                        hasOptions
                          ? 'grid-cols-[minmax(0,1fr)_auto]'
                          : 'grid-cols-[minmax(0,1fr)_65px_44px]'
                      }`}>

                        {/* NOM DU PRODUIT */}

                        <h4 className="font-display text-lg md:text-xl min-w-0 leading-tight break-words">

                          {item.name}

                        </h4>

                        {/* PRIX ALIGNÉ À DROITE */}

                        <span className="text-brand-red font-display font-bold text-lg whitespace-nowrap text-right tabular-nums">

                          {rawPrice}

                        </span>

                        {/* BOUTON D'AJOUT */}

                        {canAdd && (

                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                item.id,
                                item.name,
                                prices[0] as number
                              )
                            }
                            aria-label={`Ajouter ${item.name}`}
                            className="w-11 h-11 shrink-0 rounded-xl bg-brand-red text-white flex items-center justify-center hover:opacity-90 active:scale-90 transition-all"
                          >

                            <Plus size={21} />

                          </button>

                        )}

                      </div>

                      {/* DESCRIPTION DU PRODUIT */}

                      {description && (

                        <p className="text-xs text-gray-500 leading-relaxed mt-2">

                          {description}

                        </p>

                      )}

                      {/* ASSIETTE PATRON */}

                      {item.name.toUpperCase().trim() === 'ASSIETTE PATRON' && (

                        <p className="text-xs text-gray-500 mt-1">

                          Viande de kebab, 2 steaks avec
                          fromage et 1 merguez.

                        </p>

                      )}

                      {/* SUR PLACE / À EMPORTER */}

                      {hasOptions && (

                        <div className="grid grid-cols-2 gap-2 mt-3">

                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                `${item.id}-place`,
                                `${item.name} (Sur place)`,
                                prices[0] as number
                              )
                            }
                            className="bg-white border border-gray-200 rounded-xl py-3 px-2 text-xs font-bold hover:border-brand-red active:scale-95 transition-all"
                          >

                            Sur place

                            <span className="block text-brand-red mt-1">

                              + {formatPrice(prices[0] as number)}

                            </span>

                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                `${item.id}-emporter`,
                                `${item.name} (À emporter)`,
                                prices[1] as number
                              )
                            }
                            className="bg-white border border-gray-200 rounded-xl py-3 px-2 text-xs font-bold hover:border-brand-red active:scale-95 transition-all"
                          >

                            À emporter

                            <span className="block text-brand-red mt-1">

                              + {formatPrice(prices[1] as number)}

                            </span>

                          </button>

                        </div>

                      )}

                    </div>

                  );

                })}

              </div>

            </div>

          ))}

        </div>

        {/* AUCUN RÉSULTAT */}

        {filteredMenu.length === 0 && (

          <div className="bg-white rounded-2xl p-10 text-center mb-12">

            <Search
              size={36}
              className="mx-auto text-brand-red mb-4"
            />

            <h3 className="font-display text-2xl">

              Aucun produit trouvé

            </h3>

            <p className="text-gray-500 text-sm mt-3">

              Essayez un autre mot-clé ou une autre catégorie.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="text-brand-red font-bold mt-4"
            >

              Afficher toute la carte

            </button>

          </div>

        )}

        {/* NOS SAUCES */}

        <div className="bg-white p-6 md:p-10 rounded-[2rem] shadow-sm max-w-2xl mx-auto">

          <div className="flex items-center gap-4 mb-6">

            <Utensils
              size={28}
              className="text-brand-red"
            />

            <div>

              <h3 className="font-display text-2xl">

                Nos sauces

              </h3>

              <p className="text-xs text-gray-500 mt-1">

                À chacun sa sauce préférée.

              </p>

            </div>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

            {SAUCES.map(sauce => (

              <span
                key={sauce}
                className={`rounded-xl px-3 py-4 text-center text-sm font-bold ${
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

        {/* COMMANDE PAR TÉLÉPHONE */}

        <div className="mt-14 bg-brand-black text-white rounded-[2rem] p-7 md:p-10 text-center">

          <h3 className="font-display text-3xl md:text-4xl">

            UNE ENVIE ?

            <span className="text-brand-red"> UNE ADRESSE.</span>

          </h3>

          <p className="text-gray-400 text-sm mt-3">

            Commandez directement auprès de notre équipe.

          </p>

          <a
            href="tel:0384860875"
            className="inline-flex items-center gap-3 bg-brand-red text-white px-7 py-4 rounded-xl font-black mt-5 active:scale-95 transition-transform"
          >

            <Phone size={20} />

            03 84 86 08 75

          </a>

        </div>

      </div>

      {/* BOUTON PANIER FLOTTANT */}

      {totalItems > 0 && !cartOpen && (

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Ouvrir mon panier, ${totalItems} produits, total ${formatPrice(total)}`}
          className="fixed bottom-[calc(100px+env(safe-area-inset-bottom))] md:bottom-8 right-4 md:right-8 z-40 bg-brand-red text-white shadow-2xl rounded-2xl px-5 py-4 flex items-center gap-4 active:scale-95 transition-transform"
        >

          <ShoppingBag size={25} />

          <div className="text-left">

            <div className="text-xs font-bold">

              {totalItems} produit{totalItems > 1 ? 's' : ''}

            </div>

            <div className="font-black text-lg tabular-nums">

              {formatPrice(total)}

            </div>

          </div>

        </button>

      )}

      {/* PANIER LATÉRAL */}

      {cartOpen && (

        <div className="fixed inset-0 z-[100]">

          {/* ARRIÈRE-PLAN */}

          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Fermer le panier"
            className="absolute inset-0 bg-black/60"
          />

          {/* CONTENU DU PANIER */}

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Votre panier"
            className="absolute top-0 right-0 bottom-0 w-full sm:max-w-md bg-white shadow-2xl flex flex-col"
          >

            {/* EN-TÊTE */}

            <div className="bg-brand-black text-white p-5 md:p-6 flex items-center justify-between gap-4 shrink-0">

              <div>

                <span className="text-red-400 text-xs font-black tracking-widest">

                  DEVRAN KEBAB

                </span>

                <h3 className="font-display text-3xl mt-1">

                  Votre panier

                </h3>

                <p className="text-xs text-gray-300 mt-1">

                  {totalItems} produit{totalItems !== 1 ? 's' : ''}

                </p>

              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Fermer"
                className="w-11 h-11 shrink-0 rounded-full bg-white/10 flex items-center justify-center"
              >

                <X size={25} />

              </button>

            </div>

            {/* LISTE DES PRODUITS */}

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 space-y-4">

              {/* PANIER VIDE */}

              {cart.length === 0 && (

                <div className="text-center py-16">

                  <ShoppingBag
                    size={48}
                    className="mx-auto text-gray-300 mb-4"
                  />

                  <h4 className="font-display text-2xl">

                    Votre panier est vide

                  </h4>

                  <p className="text-sm text-gray-500 mt-3">

                    Ajoutez vos produits préférés.

                  </p>

                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="bg-brand-red text-white rounded-xl px-6 py-3 font-bold mt-5"
                  >

                    Découvrir la carte

                  </button>

                </div>

              )}

              {/* PRODUITS SÉLECTIONNÉS */}

              {cart.map((item, index) => (

                <div
                  key={`${item.key}-${index}`}
                  className="border border-gray-200 rounded-2xl p-4"
                >

                  <div className="flex justify-between items-start gap-3">

                    <div className="min-w-0">

                      <h4 className="font-display text-lg break-words">

                        {item.name}

                      </h4>

                      <span className="text-xs text-gray-500">

                        {formatPrice(item.price)} / unité

                      </span>

                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      aria-label={`Supprimer ${item.name}`}
                      className="p-3 text-gray-400 hover:text-brand-red shrink-0"
                    >

                      <Trash2 size={18} />

                    </button>

                  </div>

                  {/* QUANTITÉS */}

                  <div className="flex items-center justify-between gap-3 mt-4">

                    <div className="flex items-center gap-3">

                      <button
                        type="button"
                        onClick={() => updateQuantity(index, -1)}
                        aria-label={`Diminuer la quantité de ${item.name}`}
                        className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center"
                      >

                        <Minus size={18} />

                      </button>

                      <span className="font-black tabular-nums">

                        {item.quantity}

                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(index, 1)}
                        aria-label={`Augmenter la quantité de ${item.name}`}
                        className="w-11 h-11 rounded-xl bg-brand-red text-white flex items-center justify-center"
                      >

                        <Plus size={18} />

                      </button>

                    </div>

                    <span className="text-brand-red font-black text-xl whitespace-nowrap tabular-nums">

                      {formatPrice(item.price * item.quantity)}

                    </span>

                  </div>

                  {/* PERSONNALISATION */}

                  <label className="block text-xs font-bold text-gray-500 mt-4">

                    Précisions pour ce produit

                    <textarea
                      value={item.note}
                      onChange={event =>
                        updateNote(index, event.target.value)
                      }
                      maxLength={300}
                      placeholder="Ex. : sauce blanche, sans oignons..."
                      className="block w-full bg-gray-50 rounded-xl p-3 mt-2 text-base font-normal border border-gray-100"
                      rows={2}
                    />

                  </label>

                  {item.quantity > 1 && (

                    <button
                      type="button"
                      onClick={() => separateItem(index)}
                      className="text-xs text-brand-red font-bold mt-3"
                    >

                      Personnaliser une unité séparément

                    </button>

                  )}

                </div>

              ))}

              {cart.length > 0 && (

                <>

                  {/* INFORMATIONS COMPLÉMENTAIRES */}

                  <label className="block text-sm font-bold">

                    Informations complémentaires

                    <textarea
                      value={generalNote}
                      onChange={event =>
                        setGeneralNote(event.target.value)
                      }
                      maxLength={500}
                      placeholder="Ex. : commande à emporter..."
                      className="block w-full bg-gray-50 border border-gray-200 rounded-xl p-3 mt-2 text-base font-normal"
                      rows={3}
                    />

                  </label>

                  {/* VIDER LE PANIER */}

                  <button
                    type="button"
                    onClick={() => {

                      if (window.confirm('Vider votre panier ?')) {

                        setCart([]);
                        setGeneralNote('');

                      }

                    }}
                    className="flex items-center gap-2 text-sm text-gray-500 font-bold"
                  >

                    <Trash2 size={16} />

                    Vider mon panier

                  </button>

                </>

              )}

            </div>

            {/* TOTAL ET VALIDATION */}

            <div
              className="border-t border-gray-200 p-5 bg-white shrink-0"
              style={{
                paddingBottom: 'calc(20px + env(safe-area-inset-bottom))'
              }}
            >

              <div className="flex justify-between items-center gap-3 mb-4">

                <span className="font-black text-lg">

                  Total estimé

                </span>

                <span
                  className="font-display text-brand-red text-3xl sm:text-4xl whitespace-nowrap tabular-nums"
                  aria-live="polite"
                >

                  {formatPrice(total)}

                </span>

              </div>

              {cart.length > 0 && (

                <>

                  {/* COPIER LA COMMANDE */}

                  <button
                    type="button"
                    onClick={copyOrder}
                    className="w-full border border-gray-200 rounded-xl p-3 font-bold flex justify-center items-center gap-2 mb-3"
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

                  {/* APPELER LE RESTAURANT */}

                  <a
                    href="tel:0384860875"
                    className="w-full bg-brand-red text-white rounded-xl py-4 font-black flex items-center justify-center gap-3"
                  >

                    <Phone size={20} />

                    Appeler pour commander

                  </a>

                </>

              )}

              <p className="text-[11px] text-gray-500 text-center leading-relaxed mt-3">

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
