import React, { useState } from 'react';
import { MENU, SAUCES } from '../data';
import {
  Coffee,
  Utensils,
  Search,
  X,
  Phone
} from 'lucide-react';

const MenuSection: React.FC = () => {

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Recherche insensible aux accents et aux majuscules

  const normalizeText = (text: string) => {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  };

  const query = normalizeText(search);

  // Filtrage automatique des produits

  const filteredMenu = MENU
    .filter(category =>
      selectedCategory === 'all' ||
      category.title === selectedCategory
    )
    .map(category => ({
      ...category,

      items: category.items.filter(item => {

        const description =
          'description' in item ? item.description || '' : '';

        return normalizeText(
          `${category.title} ${item.name} ${description}`
        ).includes(query);

      })

    }))
    .filter(category => category.items.length > 0);

  const totalProducts = filteredMenu.reduce(
    (total, category) => total + category.items.length,
    0
  );

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
  };

  return (

    <section
      id="menu"
      className="relative py-16 md:py-24 bg-brand-gray font-sans scroll-mt-36"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-4">

        {/* EN-TÊTE DE LA CARTE */}

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6">

          <div>

            <div className="inline-block px-3 py-1 bg-red-100 text-brand-red rounded-full text-[10px] font-black uppercase mb-4 tracking-widest">
              Fait Maison • 100% Veau
            </div>

            <h2 className="text-6xl md:text-8xl font-display leading-[0.85]">

              Notre <span className="text-brand-red">Carte</span>

            </h2>

            <p className="text-gray-500 text-sm md:text-base font-medium mt-5 max-w-lg leading-relaxed">

              Découvrez toutes nos spécialités et choisissez
              ce qui vous fait envie.

            </p>

          </div>


          {/* THÉ TURC OFFERT */}

          <div className="self-start md:self-auto bg-brand-black text-white px-5 md:px-8 py-4 md:py-6 rounded-[1.5rem] md:rounded-[2rem] font-display text-xl md:text-2xl flex items-center gap-3 rotate-2 hover:rotate-0 transition-transform">

            <Coffee
              size={28}
              className="text-brand-red shrink-0"
            />

            <span>THÉ TURC OFFERT</span>

          </div>

        </div>


        {/* BARRE DE RECHERCHE ET FILTRES */}

        <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-7 shadow-sm border border-gray-100 mb-12 md:mb-16">

          {/* RECHERCHE */}

          <div className="relative">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-red"
            />

            <input

              type="search"

              value={search}

              onChange={(event) => setSearch(event.target.value)}

              placeholder="Rechercher un produit..."

              aria-label="Rechercher un produit dans la carte"

              className="w-full bg-brand-gray rounded-xl pl-12 pr-12 py-4 text-sm md:text-base font-medium border border-gray-100 outline-none focus:border-brand-red focus:ring-2 focus:ring-red-100 transition-all"

            />

            {search && (

              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Effacer la recherche"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-red"
              >

                <X size={20} />

              </button>

            )}

          </div>


          {/* FILTRES PAR CATÉGORIE */}

          <div className="flex flex-wrap gap-2 md:gap-3 mt-5">

            <button

              type="button"

              onClick={() => setSelectedCategory('all')}

              aria-pressed={selectedCategory === 'all'}

              className={`px-4 md:px-6 py-3 rounded-full text-xs md:text-sm font-black transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-red text-white shadow-md'
                  : 'bg-brand-gray text-gray-600 hover:bg-red-50 hover:text-brand-red'
              }`}

            >

              Toute la carte

            </button>


            {MENU.map(category => (

              <button

                key={category.title}

                type="button"

                onClick={() => setSelectedCategory(category.title)}

                aria-pressed={selectedCategory === category.title}

                className={`px-4 md:px-6 py-3 rounded-full text-xs md:text-sm font-black transition-all ${
                  selectedCategory === category.title
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-brand-gray text-gray-600 hover:bg-red-50 hover:text-brand-red'
                }`}

              >

                {category.title.replace(/^Nos\s+/i, '')}

              </button>

            ))}

          </div>


          {/* NOMBRE DE RÉSULTATS */}

          <div className="flex justify-between items-center gap-3 mt-5">

            <p
              className="text-xs text-gray-500 font-medium"
              aria-live="polite"
            >

              {totalProducts} produit{totalProducts !== 1 ? 's' : ''}
              {' '}disponible{totalProducts !== 1 ? 's' : ''} dans cette sélection

            </p>


            {(search || selectedCategory !== 'all') && (

              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-brand-red font-bold hover:underline"
              >

                Réinitialiser

              </button>

            )}

          </div>

        </div>


        {/* AFFICHAGE DES CATÉGORIES */}

        {filteredMenu.length > 0 ? (

          <div className={`grid grid-cols-1 gap-x-12 gap-y-12 mb-16 md:mb-24 ${
            filteredMenu.length === 1
              ? 'max-w-2xl mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}>

            {filteredMenu.map(category => (

              <div
                key={category.title}
                className="flex flex-col min-w-0"
              >

                {/* TITRE DE CATÉGORIE */}

                <div className="mb-6 md:mb-8 border-b-[6px] md:border-b-8 border-brand-red pb-3 min-h-[50px] flex items-end">

                  <h3 className="text-2xl md:text-3xl font-display leading-none text-brand-black uppercase">

                    {category.title}

                  </h3>

                </div>


                {/* PRODUITS */}

                <div className="space-y-5 md:space-y-6">

                  {category.items.map(item => {

                    const description =
                      'description' in item
                        ? item.description
                        : undefined;

                    return (

                      <div
                        key={item.id}
                        className="flex flex-col pb-4 border-b border-gray-200/70 group"
                      >

                        <div className="flex justify-between items-end gap-2 w-full">

                          <h4 className="text-lg md:text-xl font-display text-brand-black group-hover:text-brand-red transition-colors leading-tight min-w-0">

                            {item.name}

                          </h4>


                          {/* SÉPARATEUR */}

                          <div
                            className="flex-1 border-b border-dashed border-gray-300 mb-1 min-w-[6px]"
                            aria-hidden="true"
                          />


                          {/* PRIX */}

                          {item.price && (

                            <span className="font-display text-lg md:text-xl text-brand-red font-bold whitespace-nowrap shrink-0">

                              {item.price}

                            </span>

                          )}

                        </div>


                        {/* DESCRIPTION */}

                        {description && (

                          <p className="text-xs text-gray-500 font-medium leading-relaxed mt-2">

                            {description}

                          </p>

                        )}


                        {/* COMPOSITION ASSIETTE PATRON */}

                        {item.name.toUpperCase().trim() === 'ASSIETTE PATRON' && (

                          <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">

                            Composé de viande de kebab, 2 steaks
                            avec fromage et 1 merguez.

                          </p>

                        )}

                      </div>

                    );

                  })}

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* AUCUN RÉSULTAT */

          <div className="bg-white rounded-[2rem] py-14 px-6 text-center mb-16 border border-gray-100">

            <Search
              size={40}
              className="text-brand-red mx-auto mb-4"
            />

            <h3 className="font-display text-3xl mb-3">

              Aucun produit trouvé

            </h3>

            <p className="text-gray-500 text-sm mb-6">

              Essayez un autre mot-clé ou sélectionnez
              une autre catégorie.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary px-6 py-3"
            >

              Voir toute la carte

            </button>

          </div>

        )}


        {/* NOS SAUCES */}

        <div className="bg-white p-5 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm border border-gray-100 max-w-2xl mx-auto">

          <div className="flex items-center gap-4 mb-6">

            <div className="w-12 h-12 bg-red-50 flex items-center justify-center rounded-xl text-brand-red">

              <Utensils size={26} />

            </div>

            <div>

              <h3 className="text-2xl font-display font-black">

                Nos Sauces

              </h3>

              <p className="text-xs text-gray-500 mt-1">

                À chacun sa sauce préférée.

              </p>

            </div>

          </div>


          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">

            {SAUCES.map(sauce => (

              <span

                key={sauce}

                className={`px-3 py-4 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center ${
                  sauce.toLowerCase().includes('maison')
                    ? 'bg-brand-red text-white shadow-sm'
                    : 'bg-brand-gray text-gray-600'
                }`}

              >

                {sauce}

              </span>

            ))}

          </div>

        </div>


        {/* COMMANDE PAR TÉLÉPHONE */}

        <div className="mt-14 md:mt-20 bg-brand-black text-white rounded-[2rem] p-7 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="text-center md:text-left">

            <h3 className="font-display text-3xl md:text-4xl mb-2">

              UNE ENVIE ?

              <span className="text-brand-red"> UNE ADRESSE.</span>

            </h3>

            <p className="text-gray-400 text-sm font-medium">

              Commandez directement auprès de notre équipe.

            </p>

          </div>


          <a

            href="tel:0384860875"

            className="btn-primary w-full md:w-auto px-7 py-5 flex items-center justify-center gap-3 whitespace-nowrap active:scale-95 transition-transform"

          >

            <Phone size={21} />

            03 84 86 08 75

          </a>

        </div>

      </div>

    </section>

  );

};

export default MenuSection;
