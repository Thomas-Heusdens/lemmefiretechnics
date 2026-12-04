import { useState, useEffect, useMemo } from 'react';
import { Play, X } from 'lucide-react';
import { getGalleryRows } from '../lib/content';
import type { Lang } from '../lib/locale';
import { useTranslation } from 'react-i18next';
import SEO from './SEO';
import { responsiveImage } from '../lib/images';
import { videoInfo } from '../lib/videos';

type GalleryImage = {
  id: string;
  url: string;
  title: string;
  description?: string;
  category: string;
  /** Set for a video: `url` is then its still frame. */
  video?: string;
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

  const getContent = (obj: any, field: string) => {
    if (!obj) return '';
    return obj[`${field}_${currentLang}`] || obj[`${field}_fr`];
  };

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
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
      (f.videos ?? []).forEach((v: any) => {
        const info = videoInfo(v.url);
        if (info) {
          dynamicImages.push({ id: `video-${v.url}`, url: info.poster, video: v.url, title: getContent(v, 'title'), category: f.id });
        }
      });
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
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20">
      <SEO 
        title={t('seo.gallery.title')} 
        description={t('seo.gallery.description')} 
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4">
            <span className="text-white">{t('gallery.title_start', 'Galerie')} </span>
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              {t('gallery.title_end', 'Photos')}
            </span>
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            {t('gallery.subtitle', 'Découvrez nos sessions de formation pratique et nos équipements.')}
          </p>
        </div>

        {/* DYNAMIC FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 text-sm md:text-base ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-900/50'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700 hover:text-white border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square border border-white/10 shadow-md shadow-black/50"
            >
              <img
                {...responsiveImage(image.url, GRID_SIZES)}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
              {image.video && (
                <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="flex items-center justify-center w-16 h-16 rounded-full bg-red-600/90 shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-7 h-7 text-white translate-x-0.5" fill="currentColor" aria-label={t('videos.play')} />
                  </span>
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-white font-semibold text-lg mb-1 truncate">{image.title}</h3>
                <span className="inline-block px-2 py-1 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-xs font-medium uppercase truncate max-w-full">
                  {getCategoryLabel(image.category)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div 
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative w-auto h-auto max-w-6xl max-h-[90vh] rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col md:flex-row bg-gray-900 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Container */}
            <div className="flex-1 relative flex items-center justify-center bg-black">
                {selectedImage.video ? (
                  <video
                    key={selectedImage.video}
                    src={selectedImage.video}
                    poster={selectedImage.url}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[60vh] md:max-h-[90vh] w-full object-contain"
                  />
                ) : (
                  <img
                    {...responsiveImage(selectedImage.url, '100vw')}
                    alt={selectedImage.title}
                    className="max-h-[60vh] md:max-h-[90vh] w-full object-contain"
                    loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                )}
            </div>

            {/* Info Sidebar */}
            <div className="w-full md:w-80 bg-gray-900 p-6 md:p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/10">
                <h3 className="text-white font-bold text-xl md:text-2xl mb-4 leading-tight">
                    {selectedImage.title}
                </h3>
                
                <div className="mb-6">
                    <span className="inline-block px-3 py-1 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-xs font-bold uppercase tracking-wider">
                        {getCategoryLabel(selectedImage.category)}
                    </span>
                </div>

                {selectedImage.description && (
                    <p className="text-gray-400 text-sm leading-relaxed">
                        {selectedImage.description}
                    </p>
                )}
            </div>

            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-600 backdrop-blur-md text-white rounded-full transition-all duration-300 z-20"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}