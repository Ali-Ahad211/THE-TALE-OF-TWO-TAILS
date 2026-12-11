import React, { useState } from 'react';
import { Maximize2, X, Compass, Sun, Mountain, Trees, MapPin } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  region: string;
  mileMarker: string;
  description: string;
  mood: string;
  image: string;
  colorPalette: string[];
  icon: typeof Sun;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'desert',
    title: 'THE ENDLESS DUST HIGHWAY',
    region: 'Sunstone Desert Basin',
    mileMarker: 'Mile 0 — Mile 35',
    description:
      'Where the journey awakened. Endless ribbon of asphalt stretching beneath swirling warm orange sunset clouds and towering saguaro sentinels.',
    mood: 'Expansive, anticipatory, golden warmth.',
    image: '/src/assets/images/gallery_golden_desert_1796987176293.jpg',
    colorPalette: ['#075B50', '#F58B24', '#FFC75A', '#D94337'],
    icon: Sun,
  },
  {
    id: 'split',
    title: 'THE TWIN WORLDS DIVIDE',
    region: 'Verdant Ridge & Amber Plains',
    mileMarker: 'Mile 36 — Mile 75',
    description:
      'A breathtaking geographical miracle where golden autumn harvests on the west meet deep teal whispering pine peaks on the east in harmonious coexistence.',
    mood: 'Contrasting, enchanting, contemplative duality.',
    image: '/src/assets/images/gallery_split_worlds_1796987177517.jpg',
    colorPalette: ['#FFC75A', '#104F46', '#398B78', '#FFF2D8'],
    icon: Trees,
  },
  {
    id: 'rocky',
    title: 'THE RUGGED CRAGS PASS',
    region: 'Crimson Canyon Switchbacks',
    mileMarker: 'Mile 76 — Mile 120',
    description:
      'Towering red sandstone cliffs framing a misty mountain gorge. Winding gravel roads tested the green pickup truck’s suspension and the companions’ resolve.',
    mood: 'Daring, raw, steadfast determination.',
    image: '/src/assets/images/gallery_rocky_mountains_1796987178846.jpg',
    colorPalette: ['#D94337', '#547C85', '#075B50', '#F58B24'],
    icon: Mountain,
  },
  {
    id: 'sunrise',
    title: 'THE PLATEAU OF UNDERSTANDING',
    region: 'Summit of the Shared Sky',
    mileMarker: 'Mile 121 — Mile 160',
    description:
      'Where diverging paths reunite under an incandescent sunrise. Wildflowers carpet the meadows as the light illuminates the truth: all paths share the same earth.',
    mood: 'Transcendent, peaceful, renewed communion.',
    image: '/src/assets/images/gallery_peaceful_sunrise_1796987179798.jpg',
    colorPalette: ['#FFE89E', '#FFC75A', '#398B78', '#075B50'],
    icon: Compass,
  },
];

export const WorldGallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="w-full py-24 md:py-32 bg-[#104F46] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/30 text-[#FFC75A] text-xs font-bold uppercase tracking-widest mb-3">
              <Compass className="w-4 h-4" />
              <span>Illustrated Landscapes</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FFF2D8] tracking-tight">
              THE WORLD WE TRAVERSED
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#FFF2D8]/80 leading-relaxed font-medium">
            Explore the hand-painted environments traversed by the vintage truck. Each realm
            reflects a distinct chapter in the journey toward mutual understanding.
          </p>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {galleryItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative rounded-3xl overflow-hidden bg-[#075B50] border border-[#398B78]/40 shadow-xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-[#FFC75A]/60 flex flex-col"
              >
                {/* Image Container with Zoom effect */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#075B50]">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#075B50] via-transparent to-transparent opacity-80" />

                  {/* Corner Badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#192321]/70 backdrop-blur-md text-[#FFC75A] text-xs font-mono font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#F58B24]" />
                    <span>{item.mileMarker}</span>
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#192321]/70 backdrop-blur-md flex items-center justify-center text-[#FFF2D8] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Information */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#FFC75A] uppercase tracking-wider mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.region}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl text-[#FFF2D8] group-hover:text-[#FFC75A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#FFF2D8]/85 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Palette Swatches */}
                  <div className="pt-4 border-t border-[#398B78]/30 flex items-center justify-between">
                    <span className="text-xs text-[#FFF2D8]/60 font-medium italic">
                      {item.mood}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.colorPalette.map((col, i) => (
                        <div
                          key={i}
                          className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                          style={{ backgroundColor: col }}
                          title={col}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#192321]/90 backdrop-blur-lg p-4 md:p-10"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#075B50] border border-[#398B78]/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#192321]/80 text-[#FFF2D8] hover:text-[#FFC75A] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close landscape preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* High-res Image */}
            <div className="w-full aspect-[16/9] max-h-[60vh] bg-black overflow-hidden relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Detail Body */}
            <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FFC75A] uppercase tracking-wider mb-1">
                  <span>{selectedItem.region}</span>
                  <span>·</span>
                  <span>{selectedItem.mileMarker}</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-[#FFF2D8]">
                  {selectedItem.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-[#FFF2D8]/90 leading-relaxed font-medium">
                  {selectedItem.description}
                </p>
              </div>

              {/* Palette & Mood */}
              <div className="flex flex-col justify-between md:items-end gap-3 shrink-0">
                <div className="flex flex-col md:items-end">
                  <span className="text-xs uppercase font-mono text-[#FFC75A] tracking-wider mb-2">
                    Atmospheric Swatches
                  </span>
                  <div className="flex items-center gap-2">
                    {selectedItem.colorPalette.map((col, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-lg border border-white/20 shadow-md flex items-center justify-center text-[9px] font-mono text-white/80"
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-xs text-[#FFF2D8]/70 italic">
                  Atmospheric tone: {selectedItem.mood}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
