import { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { getGalleryRows } from '../lib/content';
import type { Lang } from '../lib/locale';
import { useTranslation } from 'react-i18next';
import SEO from './SEO';
import { responsiveImage } from '../lib/images';
import { Page, WRAP, Underlined } from './board/board';

type GalleryImage = {
  id: string;
  url: string;
  title: string;
  description?: string;
  category: string;
};

type Category = {
  id: string;
  label: string;
};

// Standard Fisher-Yates shuffle algorithm for truly random mixing
// Seeded (mulberry32) so the prerendered page and the hydrated page shuffle identically.
// Change the seed for a different (but stable) mixed order of the photos.
const GALLERY_SEED = 20261204;
const shuffleArray = <T,>(array: T[], seed: number): T[] => {
  let a = seed >>> 0;
  const random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Thumbnail grid: 3 / 2 / 1 columns. On phones the slot is declared at 2/3 of the screen,
// so 3x screens get ~2x density: no visible difference on a thumbnail, half the bytes
// (the gallery is the heaviest page). The full photo opens on tap.
const GRID_SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 67vw';

// Equipment photos that aren't attached to a formation in src/data.
const STATIC_IMAGES: (Omit<GalleryImage, 'title'> & { titles: Record<Lang, string> })[] = [
  {
    id: 'static-1',
    url: '/materiel/burned_helmet.webp',
    titles: { fr: 'Casque Brûlé', nl: 'Verbrande Helm', en: 'Burnt Helmet' },
    category: 'equipment',
  },
  {
    id: 'static-2',
    url: '/materiel/camion.jpeg',
    titles: { fr: 'Camion de Pompiers', nl: 'Brandweerwagen', en: 'Fire Engine' },
    category: 'equipment',
  },
  {
    id: 'static-3',
    url: '/materiel/helmet.jpg',
    titles: { fr: 'Casque de Pompier', nl: 'Brandweerhelm', en: 'Firefighter Helmet' },
    category: 'equipment',
  },
  {
    id: 'static-4',
    url: '/materiel/materiel_1.jpeg',
    titles: { fr: 'Préparation des Bouteilles d\'Air', nl: 'Voorbereiding van de Ademluchtflessen', en: 'Preparing the Breathing Air Cylinders' },
    category: 'equipment',
  },
  {
    id: 'static-5',
    url: '/materiel/materiel_2.webp',
    titles: { fr: 'Tronçonneuse', nl: 'Kettingzaag', en: 'Chainsaw' },
    category: 'equipment',
  },
  {
    id: 'static-6',
    url: '/materiel/materiel_3.jpeg',
    titles: { fr: 'Pompe pour Voiture', nl: 'Pomp voor Voertuig', en: 'Vehicle Pump' },
    category: 'equipment',
  },
  {
    id: 'static-7',
    url: '/groupe/talk_1.webp',
    titles: { fr: 'Coupe Bois', nl: 'Houtzagen', en: 'Wood Cutting' },
    category: 'equipment',
  },
  {
    id: 'static-8',
    url: '/materiel/materiel_5.jpeg',
    titles: { fr: 'Coupe Voiture', nl: 'Voertuig Openknippen', en: 'Vehicle Cutting' },
    category: 'equipment',
  },
  {
    id: 'static-9',
    url: '/materiel/materiel_6.jpeg',
    titles: { fr: 'Casque & Veste de Pompier', nl: 'Brandweerhelm & Jas', en: 'Firefighter Helmet & Jacket' },
    category: 'equipment',
  },
  {
    id: 'static-10',
    url: '/materiel/materiel_7.jpeg',
    titles: { fr: 'Cône', nl: 'Pylon', en: 'Traffic Cone' },
    category: 'equipment',
  },
  {
    id: 'static-11',
    url: '/materiel/materiel_8.jpeg',
    titles: { fr: 'Sac de Pompier', nl: 'Brandweertas', en: 'Firefighter Bag' },
    category: 'equipment',
  },
];

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];

  const rows = getGalleryRows();
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filter, setFilter] = useState<string>('all');
  // The grid fades when the visitor changes the filter, not on page load.
  const [filterChanged, setFilterChanged] = useState(false);

  const getContent = (obj: any, field: string) => {
    if (!obj) return '';
    return obj[`${field}_${currentLang}`] || obj[`${field}_fr`];
  };

  useEffect(() => {
    if (!selectedImage) {
      document.body.style.overflow = 'unset';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedImage(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedImage]);

  // Built from the raw rows at render time, so switching language needs no refetch.
  const { images, categories } = useMemo(() => {
    const formations: any[] = rows?.formations ?? [];
    const levels: any[] = rows?.levels ?? [];
    const extras: any[] = rows?.extras ?? [];
    const dynamicImages: GalleryImage[] = [];

    // Build dynamic categories from formations
    const dynamicCategories: Category[] = [
      { id: 'all', label: t('gallery.cat_all', 'Tout') },
      { id: 'equipment', label: t('gallery.cat_equipment', 'Équipement') },
    ];
    // ONLY add formation to our filters, skip adding its image to prevent duplicates
    formations.forEach((f) => {
      dynamicCategories.push({ id: f.id, label: getContent(f, 'name') });
    });

    // Map levels to their parent formations for fast lookup
    const levelToFormation: Record<string, string> = {};
    levels.forEach((l) => {
      if (l.formation_id) levelToFormation[l.id] = l.formation_id;
      if (l.image_url) {
        dynamicImages.push({
          id: `level-${l.id}`,
          url: l.image_url,
          title: getContent(l, 'name'),
          description: getContent(l, 'image_desc'),
          category: l.formation_id,
        });
      }
    });

    extras.forEach((e) => {
      const parentFormationId = levelToFormation[e.level_id];
      if (e.image_url && parentFormationId) {
        dynamicImages.push({
          id: `extra-${e.id}`,
          url: e.image_url,
          title: t('gallery.extra_image_title', 'Galerie'),
          description: getContent(e, 'description'),
          category: parentFormationId,
        });
      }
    });

    // Bulletproof Deduplication: Ensure no two images have the exact same URL
    const staticImages = STATIC_IMAGES.map(({ titles, ...img }) => ({ ...img, title: titles[currentLang as Lang] ?? titles.fr }));
    const allImages = [...staticImages, ...dynamicImages];
    const uniqueImages = Array.from(new Map(allImages.map((img) => [img.url, img])).values());

    return { images: shuffleArray(uniqueImages, GALLERY_SEED), categories: dynamicCategories };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang, t]);

  const filteredImages = filter === 'all'
    ? images
    : images.filter(img => img.category === filter);

  // Helper to get the translated name for the image badge
  const getCategoryLabel = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.label : categoryId;
  };


  return (
    <Page>
      <SEO title={t('seo.gallery.title')} description={t('seo.gallery.description')} />
      <div className={WRAP}>
        <h1 className="font-display text-ink text-[clamp(2.75rem,7vw,5.25rem)]">
          {t('gallery.title_start')}{' '}
          <Underlined text={t('gallery.title_end')} width={5} />
        </h1>
        <p className="mt-7 text-lg md:text-xl leading-relaxed text-ink-2 max-w-[56ch]">{t('gallery.subtitle')}</p>

        {/* FILTERS: tags on the board, the selected one in red */}
        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label={t('nav.gallery')}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => {
                setFilter(cat.id);
                setFilterChanged(true);
              }}
              className={`tag font-display text-[1.0625rem] px-3.5 py-2 ${
                filter === cat.id ? 'bg-fire text-white' : 'tag-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* GRID: prints with their caption */}
        <ul key={filter} data-reveal-stagger className={`${filterChanged ? 'enter-fade ' : ''}mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8`}>
          {filteredImages.map((image) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => setSelectedImage(image)}
                className="print group block w-full text-left transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <img
                  {...responsiveImage(image.url, GRID_SIZES)}
                  alt={image.title}
                  className="block w-full aspect-[4/3] object-cover"
                  loading="lazy"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
                <span className="flex items-baseline justify-between gap-3 pt-2.5 pb-1 px-0.5">
                  <span className="font-display text-[1.0625rem] text-ink truncate">{image.title}</span>
                  <span className="shrink-0 text-[0.8125rem] text-ink-3 truncate max-w-[50%]">{getCategoryLabel(image.category)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="enter-backdrop fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-ink/90"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="enter-dialog relative w-full max-w-6xl max-h-[92vh] flex flex-col md:flex-row bg-board rounded-[1.5rem] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 min-h-0 flex items-center justify-center bg-ink">
              <img
                {...responsiveImage(selectedImage.url, '100vw')}
                alt={selectedImage.title}
                className="max-h-[60vh] md:max-h-[88vh] w-full object-contain"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>
            <div className="w-full md:w-80 p-6 md:p-8 overflow-y-auto">
              <h2 className="font-display text-ink text-[2rem] pr-10">{selectedImage.title}</h2>
              <p className="mt-3 label text-ink-2">{getCategoryLabel(selectedImage.category)}</p>
              {selectedImage.description && <p className="mt-4 text-ink-2 leading-relaxed">{selectedImage.description}</p>}
            </div>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label={t('common.close')}
              autoFocus
              className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center bg-ink text-white rounded-full hover:bg-fire transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </Page>
  );
}
