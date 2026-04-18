import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DesignTokens } from './colorPalette'

export interface AppState {
  businessName: string;
  businessType: string;
  services: string;
  location: string;
  personalities: string[];
  conversionGoal: string;
  setBrandInfo: (info: Partial<AppState>) => void;

  generatedHtml: string | null;
  setGeneratedHtml: (html: string) => void;

  designTokens: DesignTokens | null;
  setDesignTokens: (tokens: DesignTokens) => void;

  // Selected/uploaded images from Visual Truth
  selectedImages: string[]; // URLs (Unsplash URLs or base64 data URIs)
  setSelectedImages: (images: string[]) => void;
  // User Authentication
  user: { name: string; email: string } | null;
  setUser: (user: { name: string; email: string } | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      businessName: "",
      businessType: "",
      services: "",
      location: "",
      personalities: [],
      conversionGoal: "",
      setBrandInfo: (info) => set((state) => ({ ...state, ...info })),

      generatedHtml: null,
      setGeneratedHtml: (html) => set({ generatedHtml: html }),

      designTokens: null,
      setDesignTokens: (tokens) => set({ designTokens: tokens }),

      selectedImages: [],
      setSelectedImages: (images) => set({ selectedImages: images }),

      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: "siteflow-store",
      // Exclude heavy fields (images/HTML) from localStorage to avoid QuotaExceededError
      partialize: (state) => ({
        businessName: state.businessName,
        businessType: state.businessType,
        services: state.services,
        location: state.location,
        personalities: state.personalities,
        conversionGoal: state.conversionGoal,
        designTokens: state.designTokens,
        selectedImages: state.selectedImages,
        user: state.user,
      }),
    }
  )
)

