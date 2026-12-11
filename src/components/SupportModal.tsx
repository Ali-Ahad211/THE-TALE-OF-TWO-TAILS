import React, { useState } from 'react';
import { X, Heart, Award, CheckCircle2, Sparkles, Download, Share2 } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [pledgeCount, setPledgeCount] = useState(24388);
  const [hasSigned, setHasSigned] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    pledge1: true,
    pledge2: true,
    pledge3: true,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    setPledgeCount((prev) => prev + 1);
    setHasSigned(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#192321]/90 backdrop-blur-md p-4 md:p-8 select-none"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full bg-[#075B50] border border-[#398B78]/60 rounded-3xl p-6 md:p-10 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#104F46] text-[#FFF2D8] hover:text-[#FFC75A] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!hasSigned ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-[#F58B24]/20 flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#F58B24] fill-current" />
              </div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#FFC75A] font-bold">
                The Understanding Pledge
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl text-[#FFF2D8] leading-tight">
              JOIN THE CIRCLE OF COMPASSION
            </h3>

            <p className="mt-2 text-sm text-[#FFF2D8]/85 leading-relaxed font-medium">
              Take the pledge inspired by Barnaby and Milo. Every signature strengthens our global
              movement supporting animal sanctuaries and empathy education.
            </p>

            {/* Counter Banner */}
            <div className="mt-4 p-3 rounded-2xl bg-[#104F46] border border-[#398B78]/40 flex items-center justify-between">
              <span className="text-xs text-[#FFF2D8]/80 font-medium">
                Global Pledges Signed:
              </span>
              <span className="font-mono text-base font-bold text-[#FFC75A] tabular-nums">
                {pledgeCount.toLocaleString()} Pledges
              </span>
            </div>

            {/* Pledge Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#FFC75A] mb-1 font-semibold">
                  Your Name / Traveling Alias
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elena & Scout"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A3D35] border border-[#398B78]/40 text-[#FFF2D8] placeholder-[#FFF2D8]/40 text-sm focus:outline-none focus:border-[#FFC75A]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#FFC75A] mb-1 font-semibold">
                  City / Country (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Portland, Oregon"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, location: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A3D35] border border-[#398B78]/40 text-[#FFF2D8] placeholder-[#FFF2D8]/40 text-sm focus:outline-none focus:border-[#FFC75A]"
                />
              </div>

              {/* Checkboxes */}
              <div className="flex flex-col gap-2 mt-2">
                <label className="flex items-start gap-2.5 text-xs text-[#FFF2D8]/90 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.pledge1}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, pledge1: e.target.checked }))
                    }
                    className="mt-0.5 rounded text-[#F58B24] accent-[#F58B24]"
                  />
                  <span>I pledge to treat every living creature with kindness, dignity, and care.</span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-[#FFF2D8]/90 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.pledge2}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, pledge2: e.target.checked }))
                    }
                    className="mt-0.5 rounded text-[#F58B24] accent-[#F58B24]"
                  />
                  <span>I pledge to respect differences in temperament, nature, and perspective.</span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-[#FFF2D8]/90 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.pledge3}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, pledge3: e.target.checked }))
                    }
                    className="mt-0.5 rounded text-[#F58B24] accent-[#F58B24]"
                  />
                  <span>I pledge to protect open lands, wild habitats, and the quiet spaces beings call home.</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-4 w-full py-3.5 rounded-full bg-[#F58B24] hover:bg-[#FFC75A] text-[#192321] font-display text-base tracking-wide shadow-lg hover:shadow-xl transition-all cursor-pointer font-bold"
              >
                SIGN & RECEIVE PLEDGE CERTIFICATE
              </button>
            </form>
          </div>
        ) : (
          /* Certificate View */
          <div className="flex flex-col items-center text-center py-4 animate-fadeIn">
            <div className="w-14 h-14 rounded-full bg-[#FFC75A]/20 flex items-center justify-center mb-4 text-[#FFC75A]">
              <Award className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#FFC75A] mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F58B24]" />
              <span>Pledge Registered · Traveler #{pledgeCount}</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl text-[#FFF2D8]">
              OFFICIAL CERTIFICATE OF COMPASSION
            </h3>

            {/* Certificate Canvas Box */}
            <div className="my-6 p-6 rounded-2xl bg-[#FFF2D8] text-[#192321] border-4 border-[#FFC75A] shadow-inner max-w-md w-full relative">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C5029] block mb-1">
                The Tale of Two Tails Fellowship
              </span>
              <div className="font-display text-2xl text-[#075B50] mb-2">
                {formData.name || 'Honored Traveler'}
              </div>
              <p className="text-xs text-[#192321]/80 leading-relaxed italic">
                “Having walked the road of empathy and honored the sacred bond between all living
                creatures, you are hereby recognized as an Ambassador of Understanding.”
              </p>
              <div className="mt-4 pt-3 border-t border-[#8C5029]/30 flex items-center justify-between text-[11px] font-mono text-[#075B50]">
                <span>🐾 Barnaby’s Paw</span>
                <span>🐾 Milo’s Paw</span>
              </div>
            </div>

            <p className="text-xs text-[#FFF2D8]/80 max-w-sm mb-6">
              Thank you for standing with Barnaby and Milo. Your compassion ripples across all
              creatures who call this earth home.
            </p>

            <button
              onClick={() => {
                setHasSigned(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-[#FFC75A] hover:bg-[#F58B24] text-[#192321] font-display text-sm tracking-wide transition-colors cursor-pointer"
            >
              CONTINUE THE EXPEDITION
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
