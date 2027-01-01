import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { AddOnOption, Dish, SizeOption } from '../types';
import { formatCurrency } from '../utils/pricing';
import { DishArtwork } from './DishArtwork';

interface QuickViewModalProps {
  dish: Dish | null;
  isFavorite: boolean;
  onToggleFavorite: (dishId: string) => void;
  onClose: () => void;
  onAddToCart: (
    dish: Dish,
    options: {
      size: SizeOption;
      addOns: AddOnOption[];
      specialInstructions: string;
      quantity: number;
    },
  ) => void;
}

export function QuickViewModal({
  dish,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!dish) return;
    setSelectedSizeId(dish.sizes[0]?.id ?? '');
    setSelectedAddOnIds([]);
    setSpecialInstructions('');
    setQuantity(1);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dish, onClose]);

  const selectedSize = useMemo(
    () => dish?.sizes.find((s) => s.id === selectedSizeId) ?? dish?.sizes[0],
    [dish, selectedSizeId],
  );

  const selectedAddOns = useMemo(
    () => dish?.addOns.filter((a) => selectedAddOnIds.includes(a.id)) ?? [],
    [dish, selectedAddOnIds],
  );

  const unitTotal = useMemo(() => {
    if (!dish || !selectedSize) return 0;
    const addOnsPrice = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
    return dish.price + selectedSize.priceDelta + addOnsPrice;
  }, [dish, selectedSize, selectedAddOns]);

  if (!dish || !selectedSize) return null;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = () => {
    onAddToCart(dish, {
      size: selectedSize,
      addOns: selectedAddOns,
      specialInstructions,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] shadow-2xl md:grid md:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1C1917] shadow-sm hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {/* Left Image Column */}
        <div className="relative aspect-[4/3] w-full shrink-0 border-b border-[#E7E5E4] bg-[#F5F5F4] md:col-span-5 md:aspect-auto md:border-b-0 md:border-r">
          <DishArtwork
            name={dish.name}
            category={dish.category}
            image={dish.image}
            artworkVariant={dish.artworkVariant}
            artworkAccent={dish.artworkAccent}
            artworkGround={dish.artworkGround}
          />
          <button
            type="button"
            onClick={() => onToggleFavorite(dish.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1C1917] shadow-sm hover:bg-white transition-colors"
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-[#C2410C] text-[#C2410C]' : 'text-[#57534E]'}`}
              strokeWidth={1.75}
            />
          </button>
        </div>

        {/* Right Details & Customization Column */}
        <div className="flex flex-1 flex-col overflow-hidden md:col-span-7">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
              <span>{dish.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#1C1917] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#C2410C] text-[#C2410C]" />
                {dish.rating.toFixed(1)} ({dish.reviewCount})
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dish.prepTimeMinutes} min</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dish.calories} kcal</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2 font-display text-2xl font-semibold leading-snug text-[#1C1917] pr-8"
            >
              {dish.name}
            </h2>

            {dish.dietaryTags.length > 0 && (
              <p className="mt-1 text-xs font-medium text-[#4D7C0F]">
                {dish.dietaryTags.join(' · ')}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {dish.description}
            </p>

            <p className="mt-3 text-xs text-[#78716C]">
              <strong className="font-medium text-[#57534E]">Key ingredients:</strong>{' '}
              {dish.keyIngredients.join(', ')}
            </p>

            {/* Portion / Size Selector */}
            <fieldset className="mt-6">
              <legend className="text-xs font-semibold tracking-wide text-[#1C1917]">
                Select Portion Size
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {dish.sizes.map((size) => {
                  const active = size.id === selectedSize.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#C2410C] bg-white ring-1 ring-[#C2410C]/20'
                          : 'border-[#E7E5E4] bg-white hover:border-[#1C1917]/30'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium text-[#1C1917]">
                          {size.label}
                        </span>
                        <span className="block text-xs text-[#78716C]">{size.portionNote}</span>
                      </div>
                      <span className="tabular-nums text-xs font-semibold text-[#57534E]">
                        {size.priceDelta === 0 ? 'Base' : `+${formatCurrency(size.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Add-ons */}
            {dish.addOns.length > 0 && (
              <fieldset className="mt-6">
                <legend className="text-xs font-semibold tracking-wide text-[#1C1917]">
                  Optional Pairings & Add-ons
                </legend>
                <div className="mt-2.5 space-y-2">
                  {dish.addOns.map((addOn) => {
                    const checked = selectedAddOnIds.includes(addOn.id);
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        onClick={() => toggleAddOn(addOn.id)}
                        aria-pressed={checked}
                        className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                          checked
                            ? 'border-[#4D7C0F] bg-white'
                            : 'border-[#E7E5E4] bg-white hover:border-[#1C1917]/30'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#4D7C0F] bg-[#4D7C0F] text-white'
                                : 'border-[#D6D3D1] bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                          </span>
                          <span className="text-sm text-[#1C1917]">{addOn.label}</span>
                        </div>
                        <span className="tabular-nums text-xs font-medium text-[#57534E]">
                          +{formatCurrency(addOn.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* Special Instructions */}
            <div className="mt-6">
              <label
                htmlFor="special-instructions"
                className="block text-xs font-semibold tracking-wide text-[#1C1917]"
              >
                Special Instructions (Optional)
              </label>
              <textarea
                id="special-instructions"
                rows={2}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Allergies, sauce on the side, extra cutlery..."
                maxLength={200}
                className="mt-2 w-full resize-none rounded-lg border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#C2410C] focus:outline-none focus:ring-1 focus:ring-[#C2410C]/30"
              />
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="flex items-center gap-3 border-t border-[#E7E5E4] bg-white px-6 py-4">
            <div className="flex items-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-9 items-center justify-center text-[#57534E] hover:text-[#1C1917] disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-10 w-9 items-center justify-center text-[#57534E] hover:text-[#1C1917]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="flex flex-1 items-center justify-between rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
            >
              <span>Add to Cart</span>
              <span className="tabular-nums font-semibold">
                {formatCurrency(unitTotal * quantity)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
