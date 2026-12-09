
import { create } from 'zustand';

interface UIState {
    isMobileMenuOpen: boolean;
    isCommandPaletteOpen: boolean;
    isSnowfallEnabled: boolean;
    toggleMobileMenu: () => void;
    setMobileMenuOpen: (isOpen: boolean) => void;
    toggleCommandPalette: () => void;
    setCommandPaletteOpen: (isOpen: boolean) => void;
    toggleSnowfall: () => void;
}

// Auto-enable snowfall only during December (month index 11); auto-off from January onward
const isDecemberMonth = () => new Date().getMonth() === 11;

const useUIStore = create<UIState>((set) => ({
    isMobileMenuOpen: false,
    isCommandPaletteOpen: false,
    isSnowfallEnabled: isDecemberMonth(),
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
    setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
    toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
    setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
    toggleSnowfall: () => set((state) => ({ isSnowfallEnabled: !state.isSnowfallEnabled })),
}));

export default useUIStore;
