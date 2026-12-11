import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { photos, categories } from '../data/photos';
import { commentService } from '../lib/supabase';
import ScrollReveal from '../components/ui/ScrollReveal';
import CategorySelector from '../components/ui/CategorySelector';

const calculatePhotoCategoryCounts = () => {
  const counts: Record<string, number> = {};

  photos.forEach((photo) => {
    const cat = photo.category;
    counts[cat] = (counts[cat] || 0) + 1;
  });

  return [
    { name: 'All', count: photos.length },
    ...categories
      .filter((c) => c !== 'All')
      .map((name) => ({
        name,
        count: counts[name] || 0,
      })),
  ];
};

const photoTags = calculatePhotoCategoryCounts();

interface Dimensions {
  width: number;
  height: number;
}

const Photos = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [photoDimensions, setPhotoDimensions] = useState<Record<number, Dimensions>>({});
  const [photoLoveCounts, setPhotoLoveCounts] = useState<Record<number, number>>({});
  const [userLovedPhotos, setUserLovedPhotos] = useState<Set<number>>(new Set());
  const [lovingPhoto, setLovingPhoto] = useState(false);
  const [showHeart, setShowHeart] = useState<Record<number, boolean>>({});
  const [lastTap, setLastTap] = useState<number>(0);

  // Touch swipe inside lightbox popup
  const [popupTouchStart, setPopupTouchStart] = useState<number | null>(null);
  const [popupTouchEnd, setPopupTouchEnd] = useState<number | null>(null);

  const userId = 'photos-user-' + Math.random().toString(36).substr(2, 9);

  const playClickSound = () => {
    const audio = new Audio('/Audio/mouse-click.mp3');
    audio.volume = 0.2;
    audio.play().catch((err) => console.log('Audio play blocked or failed:', err));
  };

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const handlePrevPopup = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    playClickSound();
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handleNextPopup = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    playClickSound();
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handleClosePopup = useCallback(() => {
    playClickSound();
    setLightboxIndex(null);
  }, []);

  const isLightboxOpen = lightboxIndex !== null;

  // Lock page & html scrollbars with layout shift compensation (matching CommandPalette)
  useEffect(() => {
    const navbar = document.querySelector('nav');
    if (isLightboxOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        if (navbar) {
          navbar.style.paddingRight = `${scrollbarWidth}px`;
        }
      }
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      if (navbar) {
        navbar.style.paddingRight = '';
      }
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      if (navbar) {
        navbar.style.paddingRight = '';
      }
    };
  }, [isLightboxOpen]);

  // Keyboard navigation for lightbox popup
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClosePopup();
      else if (e.key === 'ArrowLeft') handlePrevPopup();
      else if (e.key === 'ArrowRight') handleNextPopup();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handleClosePopup, handlePrevPopup, handleNextPopup]);

  const handleImageLoad = (photoId: number, imageSrc: string, imgEl: HTMLImageElement) => {
    setLoadedImages((prev) => {
      if (prev.has(imageSrc)) return prev;
      const next = new Set(prev);
      next.add(imageSrc);
      return next;
    });

    if (imgEl.naturalWidth && imgEl.naturalHeight) {
      setPhotoDimensions((prev) => {
        if (prev[photoId]) return prev;
        return {
          ...prev,
          [photoId]: { width: imgEl.naturalWidth, height: imgEl.naturalHeight },
        };
      });
    }
  };

  // Load photo love data from Supabase and localStorage on mount
  useEffect(() => {
    const loadPhotoLoveData = async () => {
      const loved = JSON.parse(localStorage.getItem('lovedPhotos') || '[]');
      setUserLovedPhotos(new Set(loved));

      const loveCounts: Record<number, number> = {};
      photos.forEach((photo) => {
        loveCounts[photo.id] = 0;
      });

      try {
        const allCounts = await commentService.getAllPhotoLovesCounts();
        Object.keys(allCounts).forEach((photoId) => {
          loveCounts[Number(photoId)] = allCounts[Number(photoId)];
        });
      } catch (error) {
        console.warn('Supabase not available for photo love counts:', error);
      }

      setPhotoLoveCounts(loveCounts);
    };

    loadPhotoLoveData();
  }, []);

  const saveUserPhotoLove = (photoId: number) => {
    const existing = JSON.parse(localStorage.getItem('lovedPhotos') || '[]');
    if (!existing.includes(photoId)) {
      existing.push(photoId);
      localStorage.setItem('lovedPhotos', JSON.stringify(existing));
    }
  };

  const handleLoveClick = async (photoId: number, e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.stopPropagation();

    setShowHeart((prev) => ({ ...prev, [photoId]: true }));
    setTimeout(() => {
      setShowHeart((prev) => ({ ...prev, [photoId]: false }));
    }, 900);

    if (userLovedPhotos.has(photoId) || lovingPhoto) return;

    try {
      setLovingPhoto(true);
      await commentService.lovePhoto(photoId, userId);
      saveUserPhotoLove(photoId);
      setPhotoLoveCounts((prev) => ({
        ...prev,
        [photoId]: (prev[photoId] || 0) + 1,
      }));
      setUserLovedPhotos((prev) => new Set(prev).add(photoId));
    } catch (error) {
      console.error('Error adding photo love:', error);
    } finally {
      setLovingPhoto(false);
    }
  };

  // Compute orientation-aware classes for the lightbox image container
  const getLightboxContainerClasses = (photoId: number) => {
    const dims = photoDimensions[photoId];
    if (!dims) {
      return 'max-w-[90vw] sm:max-w-[78vw] max-h-[75vh] sm:max-h-[82vh]';
    }
    const ratio = dims.width / dims.height;
    if (ratio > 1.08) {
      // Landscape photo: allow wider horizontal span
      return 'max-w-[92vw] sm:max-w-[82vw] lg:max-w-[960px] max-h-[72vh] sm:max-h-[80vh]';
    }
    if (ratio >= 0.92 && ratio <= 1.08) {
      // Square photo: balanced box
      return 'max-w-[90vw] sm:max-w-[74vh] max-h-[74vh] sm:max-h-[80vh]';
    }
    // Portrait photo: taller vertical emphasis matching portrait aspect
    return 'max-w-[88vw] sm:max-w-[70vw] max-h-[75vh] sm:max-h-[84vh]';
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-20 md:pt-28 pb-16">
      <div className="max-w-5xl mx-auto w-full px-6">
        {/* Header aligned cleanly with other pages */}
        <ScrollReveal>
          <div className="text-left mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-hanken mb-3 text-foreground">
              Gallery
            </h2>
            <p className="text-muted-foreground mt-2 font-hanken text-sm md:text-base max-w-2xl">
              A visual journey through India's diverse wildlife, capturing the beauty and mystery of nature's creatures.
            </p>
          </div>
        </ScrollReveal>

        <CategorySelector
          tags={photoTags}
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => {
            setSelectedCategory(category);
            setLightboxIndex(null);
          }}
        />

        {/* Masonry Photo Grid sized naturally to each photo's dimensions */}
        <ScrollReveal delay={0.1}>
          <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
            {filteredPhotos.map((photo, index) => {
              const isLoved = userLovedPhotos.has(photo.id);

              return (
                <div
                  key={photo.id}
                  onClick={() => {
                    playClickSound();
                    setLightboxIndex(index);
                  }}
                  className="break-inside-avoid group relative overflow-hidden rounded-lg bg-muted/20 cursor-pointer select-none"
                >
                  <div className="relative w-full overflow-hidden">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onLoad={(e) => handleImageLoad(photo.id, photo.image, e.currentTarget)}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder-photo.jpg';
                      }}
                      className={`w-full h-auto block transition-all duration-500 ease-out group-hover:scale-[1.03] ${
                        loadedImages.has(photo.image) ? 'blur-0 scale-100' : 'blur-sm scale-105'
                      }`}
                    />

                    {/* Like Button on Top-Left of Card */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={(e) => handleLoveClick(photo.id, e)}
                      disabled={isLoved || lovingPhoto}
                      aria-label={isLoved ? 'Already loved' : 'Like photo'}
                      className={`absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[11px] font-hanken font-medium transition-all duration-200 ${
                        isLoved ? 'cursor-default' : 'hover:bg-black/65 cursor-pointer'
                      }`}
                    >
                      <Heart
                        className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-colors ${
                          isLoved ? 'text-red-500 fill-red-500' : 'text-white/85'
                        }`}
                      />
                      <span className="tabular-nums">{photoLoveCounts[photo.id] || 0}</span>
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Dimension-Aware Lightbox Popup mounted on document.body (above Navbar/sidebar/scrollbars) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClosePopup}
            onTouchStart={(e) => {
              setPopupTouchEnd(null);
              setPopupTouchStart(e.targetTouches[0].clientX);
            }}
            onTouchMove={(e) => setPopupTouchEnd(e.targetTouches[0].clientX)}
            onTouchEnd={() => {
              if (!popupTouchStart || !popupTouchEnd) return;
              const diff = popupTouchStart - popupTouchEnd;
              if (diff > 50) handleNextPopup();
              else if (diff < -50) handlePrevPopup();
              setPopupTouchStart(null);
              setPopupTouchEnd(null);
            }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Top-Left Counter Pill */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed top-4 left-4 sm:top-6 sm:left-6 z-[110] px-3 py-1.5 rounded-full bg-[#1C1C1E]/90 border border-white/10 text-white/90 text-xs font-hanken font-medium tabular-nums backdrop-blur-md select-none"
            >
              {lightboxIndex + 1} / {filteredPhotos.length}
            </div>

            {/* Top-Right Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClosePopup();
              }}
              aria-label="Close preview"
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1C1C1E]/90 hover:bg-[#2C2C2E] border border-white/10 text-white/90 flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Previous Arrow */}
            {filteredPhotos.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevPopup();
                }}
                aria-label="Previous photo"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[110] w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1C1C1E]/85 hover:bg-[#2C2C2E] border border-white/10 text-white/90 flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Arrow */}
            {filteredPhotos.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPopup();
                }}
                aria-label="Next photo"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[110] w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1C1C1E]/85 hover:bg-[#2C2C2E] border border-white/10 text-white/90 flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Centered Dimension-Adaptive Image */}
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={(e) => handleLoveClick(activePhoto.id, e)}
              onTouchEnd={() => {
                const now = Date.now();
                if (lastTap && now - lastTap < 300) {
                  handleLoveClick(activePhoto.id);
                  setLastTap(0);
                } else {
                  setLastTap(now);
                }
              }}
              className={`relative flex items-center justify-center ${getLightboxContainerClasses(
                activePhoto.id
              )}`}
            >
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                draggable={false}
                onLoad={(e) => handleImageLoad(activePhoto.id, activePhoto.image, e.currentTarget)}
                className="w-auto h-auto max-w-full max-h-[80vh] sm:max-h-[86vh] object-contain rounded-xl sm:rounded-2xl shadow-2xl select-none"
              />

              {/* Like Button positioned on top-left corner of the popup photo */}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={(e) => handleLoveClick(activePhoto.id, e)}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                disabled={userLovedPhotos.has(activePhoto.id) || lovingPhoto}
                aria-label={userLovedPhotos.has(activePhoto.id) ? 'Already loved' : 'Like photo'}
                className={`absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-xs font-hanken font-medium transition-all duration-200 ${
                  userLovedPhotos.has(activePhoto.id)
                    ? 'cursor-default'
                    : 'hover:bg-black/65 cursor-pointer'
                }`}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    userLovedPhotos.has(activePhoto.id)
                      ? 'text-red-500 fill-red-500'
                      : 'text-white/85'
                  }`}
                />
                <span className="tabular-nums">{photoLoveCounts[activePhoto.id] || 0}</span>
              </motion.button>

              {/* Double-Tap Heart Animation */}
              <AnimatePresence>
                {showHeart[activePhoto.id] && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, x: '-50%', y: '-50%' }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: [0, 1.2, 1, 1.4],
                      x: '-50%',
                      y: '-50%',
                    }}
                    exit={{ opacity: 0, scale: 1.8, x: '-50%', y: '-50%' }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className="absolute top-1/2 left-1/2 z-20 pointer-events-none"
                  >
                    <Heart className="w-20 h-20 text-red-500 fill-red-500 drop-shadow-[0_0_16px_rgba(239,68,68,0.65)]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default Photos;
