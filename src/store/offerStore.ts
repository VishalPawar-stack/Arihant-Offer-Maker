import { create } from 'zustand';
import type { DraftOffer, OfferType } from '../types';
import { calcDiscountPercent } from '../utils/discount';

interface OfferCreationState {
  draft: DraftOffer;
  // Step actions
  setOfferType: (type: OfferType) => void;
  setProduct: (productId: string, productName: string, imageUri?: string) => void;
  setFormFields: (fields: Partial<DraftOffer>) => void;
  resetDraft: () => void;
  // Computed getter
  discountPercent: () => number;
}

const EMPTY_DRAFT: DraftOffer = {};

export const useOfferStore = create<OfferCreationState>((set, get) => ({
  draft: EMPTY_DRAFT,

  setOfferType: (type) =>
    set((state) => ({ draft: { ...state.draft, offerType: type } })),

  setProduct: (productId, productName, imageUri) =>
    set((state) => ({
      draft: { ...state.draft, productId, productName, productImageUri: imageUri },
    })),

  setFormFields: (fields) =>
    set((state) => ({ draft: { ...state.draft, ...fields } })),

  resetDraft: () => set({ draft: EMPTY_DRAFT }),

  discountPercent: () => {
    const { originalPrice, offerPrice } = get().draft;
    if (!originalPrice || !offerPrice) return 0;
    return calcDiscountPercent(originalPrice, offerPrice);
  },
}));
