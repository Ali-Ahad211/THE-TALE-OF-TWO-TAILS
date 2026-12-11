import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

interface MapMarker {
  id: string;
  name: string;
  mile: string;
  terrain: string;
  xPercent: number; // SVG %
  yPercent: number;
  highlight: string;
  dialogue: string;
  sceneRef: string;
}

const mapMarkers: MapMarker[] = [
  {
    id: 'start',
    name: 'Dustbowl Junction',
    mile: 'Mile 0.0',
    terrain: 'Arid Sandstone Flatlands',
    xPercent: 12,
    yPercent: 78,
    highlight: 'The engine rumbles to life. Barnaby leaps into the wooden truck bed with pure joy.',
    dialogue: '“The road doesn’t have walls. Let’s see where it wanders!” — Barnaby',
    sceneRef: 'Scene 01: The Journey Begins',
  },
  {
    id: 'valley',
    name: 'Sunstone Valley',
    mile: 'Mile 42.5',
    terrain: 'Golden Grasslands & Rolling Dunes',
    xPercent: 32,
    yPercent: 62,
    highlight: 'Warm amber winds sweep through the fields as the terrain splits between sunlit wheat and shadow.',
    dialogue: '“Notice how the grasses bow to the wind without breaking.” — Milo',
    sceneRef: 'Scene 02: Two Different Worlds',
  },
  {
    id: 'crags',
    name: 'Whispering Crags Pass',
    mile: 'Mile 78.0',
    terrain: 'Rugged Canyon Switchbacks',
    xPercent: 54,
    yPercent: 44,
    highlight: 'Sharp rocks and deep ruts challenge the truck. Milo grips the rail; Barnaby offers an encouraging nudge.',
    dialogue: '“Hold tight, fox-friend! Old Green has never failed a climb yet!” — Barnaby',
    sceneRef: 'Scene 04: The Road Gets Rough',
  },
  {
    id: 'fork',
    name: 'The Divided Fork',
    mile: 'Mile 115.0',
    terrain: 'Twin Mountain Junction',
    xPercent: 74,
    yPercent: 50,
    highlight: 'The highway splits in two distinct directions. An emotional crossroads where hearts must choose.',
    dialogue: '“If our paws walk different stones, does our friendship still stand?” — Milo',
    sceneRef: 'Scene 05: Two Separate Paths',
  },
  {
    id: 'summit',
    name: 'Summit of the Shared Sky',
    mile: 'Mile 160.0',
    terrain: 'Alpine Plateau Panorama',
    xPercent: 88,
    yPercent: 22,
    highlight: 'The roads rejoin under the blazing dawn. Barnaby and Milo watch the world wake together.',
    dialogue: '“We took different roads, but the same sun warms us both.” — Barnaby & Milo',
    sceneRef: 'Scene 07: The Final Destination',
  },
];

export const StoryMap: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker>(mapMarkers[0]);

  return (
    <section id="map" className="w-full py-24 md:py-32 bg-[#075B50] relative overflow-hidden">
      {/* Top Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFC75A]/20 border border-[#FFC75A]/30 text-[#FFC75A] text-xs font-bold uppercase tracking-widest mb-4">
            <Navigation className="w-4 h-4" />
            <span>Interactive Expedition Route</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FFF2D8] tracking-tight leading-tight">
            THE JOURNEY’S EXPEDITION MAP
          </h2>

          <p className="mt-4 text-base md:text-lg text-[#FFF2D8]/80 leading-relaxed font-medium">
            Chart the 160-mile route traveled by the vintage pickup truck across deserts,
            dividing valleys, and towering alpine ridges. Click any waypoint to explore the milestone.
          </p>
        </div>

        {/* Map Layout: Illustrated SVG Canvas + Info Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main SVG Illustrated Map Container (8 cols) */}
          <div className="lg:col-span-8 bg-[#104F46] border border-[#398B78]/40 rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden">
            {/* Compass Rose Accent */}
            <div className="absolute top-6 right-6 opacity-30 pointer-events-none">
              <Compass className="w-20 h-20 text-[#FFC75A]" />
            </div>

            {/* Map Legend */}
            <div className="flex items-center gap-4 text-xs font-mono text-[#FFF2D8]/70 mb-4 px-2">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-[#F58B24] rounded-full inline-block" />
                Truck Route
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#FFC75A] rounded-full inline-block" />
                Story Waypoint
              </span>
            </div>

            {/* SVG Terrain & Highway Route */}
            <div className="relative w-full aspect-[16/10] bg-[#0A3D35] rounded-2xl overflow-hidden border border-[#398B78]/30">
              <svg
                viewBox="0 0 1000 625"
                className="w-full h-full select-none"
                style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}
              >
                {/* Background Contours & Topography */}
                <path
                  d="M0,450 Q200,420 400,460 T800,440 L1000,470 L1000,625 L0,625 Z"
                  fill="#0E483E"
                  opacity="0.6"
                />
                <path
                  d="M0,520 Q250,500 500,530 T1000,510 L1000,625 L0,625 Z"
                  fill="#14564A"
                  opacity="0.8"
                />

                {/* Illustrated Mountain Peaks */}
                {/* Mountain Ridge 1 */}
                <polygon points="480,260 540,160 600,260" fill="#09362F" />
                <polygon points="540,160 570,210 540,260" fill="#0F4F45" />
                {/* Mountain Ridge 2 */}
                <polygon points="560,240 620,130 680,240" fill="#09362F" />
                <polygon points="620,130 650,185 620,240" fill="#0F4F45" />
                {/* Mountain Ridge 3 */}
                <polygon points="760,200 840,90 920,200" fill="#09362F" />
                <polygon points="840,90 880,145 840,200" fill="#0F4F45" />

                {/* Golden Desert Dunes on Left */}
                <path
                  d="M50,560 Q150,500 250,560"
                  stroke="#DE8E35"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.4"
                />
                <path
                  d="M120,490 Q220,430 320,490"
                  stroke="#DE8E35"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.3"
                />

                {/* Saguaro Cacti Symbols */}
                <text x="80" y="520" fontSize="22" fill="#256B55">🌵</text>
                <text x="180" y="580" fontSize="24" fill="#256B55">🌵</text>
                <text x="240" y="470" fontSize="20" fill="#256B55">🌵</text>

                {/* Pine Trees Symbols */}
                <text x="580" y="320" fontSize="20" fill="#3AA084">🌲</text>
                <text x="640" y="280" fontSize="22" fill="#3AA084">🌲</text>
                <text x="700" y="330" fontSize="24" fill="#3AA084">🌲</text>
                <text x="820" y="240" fontSize="22" fill="#3AA084">🌲</text>

                {/* River Flow */}
                <path
                  d="M500,625 C520,500 480,400 520,320 S560,180 580,0"
                  stroke="#398B78"
                  strokeWidth="8"
                  fill="none"
                  opacity="0.5"
                  strokeLinecap="round"
                />

                {/* The Primary Vintage Truck Route (Glow & Dash) */}
                {/* Glow underlay */}
                <path
                  d="M120,488 C220,440 280,390 320,388 S460,320 540,275 C620,230 680,310 740,312 C800,314 840,160 880,138"
                  stroke="#F58B24"
                  strokeWidth="8"
                  fill="none"
                  opacity="0.3"
                />

                {/* Main Highway Path */}
                <path
                  d="M120,488 C220,440 280,390 320,388 S460,320 540,275 C620,230 680,310 740,312 C800,314 840,160 880,138"
                  stroke="#FFC75A"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="8 6"
                />

                {/* Diverging Fork Branch in Scene 05 */}
                <path
                  d="M740,312 C780,380 840,410 920,430"
                  stroke="#547C85"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="6 4"
                  opacity="0.8"
                />
                <text x="930" y="435" fill="#547C85" fontSize="12" fontFamily="monospace">
                  Solitary Mountain Ridge Trail
                </text>

                {/* Reunion Route back to Summit */}
                <path
                  d="M920,430 C950,340 930,220 880,138"
                  stroke="#FFC75A"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />
              </svg>

              {/* Interactive Clickable Waypoint Buttons overlaid precisely */}
              {mapMarkers.map((marker) => {
                const isSelected = selectedMarker.id === marker.id;
                return (
                  <button
                    key={marker.id}
                    onClick={() => setSelectedMarker(marker)}
                    style={{
                      left: `${marker.xPercent}%`,
                      top: `${marker.yPercent}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute z-20 group focus:outline-none transition-all cursor-pointer`}
                    aria-label={`Inspect ${marker.name}`}
                  >
                    {/* Pulsing ring on selected */}
                    <div
                      className={`relative rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'w-10 h-10 bg-[#FFC75A] text-[#192321] ring-4 ring-[#FFC75A]/40 shadow-xl scale-110'
                          : 'w-7 h-7 bg-[#F58B24] text-white hover:bg-[#FFC75A] hover:text-[#192321] shadow-md'
                      }`}
                    >
                      <MapPin className={`${isSelected ? 'w-5 h-5' : 'w-4 h-4'}`} />
                    </div>

                    {/* Tooltip Label */}
                    <span
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap tracking-wider shadow-lg transition-all ${
                        isSelected
                          ? 'bg-[#FFC75A] text-[#192321] opacity-100 scale-100'
                          : 'bg-[#192321]/90 text-[#FFF2D8] opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 pointer-events-none'
                      }`}
                    >
                      {marker.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Marker Detail Sidebar (4 cols) */}
          <div className="lg:col-span-4 bg-[#104F46] border border-[#398B78]/40 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#FFC75A] uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F58B24]" />
                  {selectedMarker.sceneRef}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#075B50] font-bold">
                  {selectedMarker.mile}
                </span>
              </div>

              <h3 className="font-display text-3xl text-[#FFF2D8] mt-2 mb-1">
                {selectedMarker.name}
              </h3>

              <div className="text-xs text-[#FFC75A]/90 font-medium mb-4">
                Terrain: {selectedMarker.terrain}
              </div>

              <div className="p-4 rounded-2xl bg-[#075B50]/60 border border-[#398B78]/30 mb-6">
                <h4 className="text-xs uppercase font-mono tracking-wider text-[#FFC75A] font-bold mb-1">
                  Milestone Note
                </h4>
                <p className="text-sm text-[#FFF2D8]/95 leading-relaxed font-medium">
                  {selectedMarker.highlight}
                </p>
              </div>

              <blockquote className="italic text-sm text-[#FFF2D8] border-l-2 border-[#F58B24] pl-4 py-1 leading-relaxed">
                {selectedMarker.dialogue}
              </blockquote>
            </div>

            {/* Waypoint List Selector */}
            <div className="mt-8 pt-6 border-t border-[#398B78]/30 flex flex-col gap-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#FFC75A]">
                All Waypoints:
              </span>
              <div className="flex flex-col gap-1.5">
                {mapMarkers.map((marker) => (
                  <button
                    key={marker.id}
                    onClick={() => setSelectedMarker(marker)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedMarker.id === marker.id
                        ? 'bg-[#FFC75A] text-[#192321] shadow-sm'
                        : 'text-[#FFF2D8]/80 hover:bg-[#075B50] hover:text-[#FFF2D8]'
                    }`}
                  >
                    <span>{marker.name}</span>
                    <span className="font-mono text-[10px] opacity-75">{marker.mile}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
