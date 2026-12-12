'use client';

/**
 * HorizontalProductCard — Used in the Horizontal (grid) view of the product catalogue.
 * Design inspired by reference: portrait image → name → price → full-width "Buy Now" button.
 *
 * When a razorpay_url is present on the product, "Buy Now" opens the Razorpay payment link
 * in a new tab. Otherwise it navigates to the product detail page.
 */

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../lib/api';

interface HorizontalProductCardProps {
  product: Product;
  index: number;
  onBuyNow?: (product: Product) => void;
}

export const HorizontalProductCard: React.FC<HorizontalProductCardProps> = ({
  product,
  index,
  onBuyNow,
}) => {
  const [showSoldAlert, setShowSoldAlert] = useState(false);
  const hasImage  = Boolean(product.images?.[0]?.trim());
  const mainImage = product.images?.[0] || '';
  const secondImage = product.images?.[1]?.trim() ? product.images[1] : null;
  const razorUrl  = (product as Product & { razorpay_url?: string }).razorpay_url;
  const isSoldOut = Boolean(product.isSoldOut);
  const isBestSelling = Boolean(product.isBestSelling);

  const discountPct =
    product.compare_at_price && product.price < product.compare_at_price
      ? Math.round((1 - product.price / product.compare_at_price) * 100)
      : 0;

  const isMysteryJar = product.slug === 'mystery-jar';

  const handleBuyNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isMysteryJar) return;
    if (isSoldOut) {
      e.stopPropagation();
      setShowSoldAlert(true);
      return;
    }
    if (onBuyNow) {
      onBuyNow(product);
    } else if (razorUrl) {
      window.open(razorUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={`flex flex-col bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 group overflow-hidden relative ${isMysteryJar ? 'pointer-events-none select-none' : ''}`}>
      {isMysteryJar && (
        <div className="absolute inset-0 z-20 bg-white/40 dark:bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center p-3 text-center pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-black/80 text-white dark:bg-white/90 dark:text-black text-[10px] font-bold tracking-wider uppercase shadow">
            Updating Soon
          </span>
        </div>
      )}

      {/* ── Product Image ── */}
      <Link
        href={`/products/${product.slug}`}
        className="relative w-full overflow-hidden block"
        style={{ aspectRatio: '3/4' }}
        tabIndex={-1}
      >
        {hasImage ? (
          <>
            <Image
              src={mainImage}
              alt={
                product.category === 'Anti Tarnish'
                  ? `${product.name} - Anti-Tarnish Fine Jewelry`
                  : product.category === 'Hot Deals' || product.subcategory === 'Combos'
                  ? `${product.name} - Exclusive Hot Deal`
                  : `${product.name} - 925 Sterling Silver`
              }
              fill
              className={`object-cover object-center transition-all duration-500 ${
                secondImage ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
              }`}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={index < 4}
            />
            {secondImage && (
              <Image
                src={secondImage}
                alt={`${product.name} - Pair View`}
                fill
                className="object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            )}
            {/* Combo inset preview showing second item at a glance */}
            {secondImage && !isSoldOut && (
              <div className="absolute bottom-2 right-2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden border-2 border-white shadow-lg bg-white transition-opacity duration-300 group-hover:opacity-0">
                <Image
                  src={secondImage}
                  alt={`${product.name} included pair`}
                  fill
                  className="object-cover object-center"
                  sizes="48px"
                />
              </div>
            )}
          </>
        ) : (
          /* Placeholder when no image is uploaded yet */
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200 dark:from-neutral-900 dark:to-neutral-950 flex flex-col items-center justify-center px-4 text-center">
            <span className="text-[11px] sm:text-xs uppercase font-black tracking-wider text-neutral-800 dark:text-neutral-200">
              PRODUCT OUT OF STOCK
            </span>
          </div>
        )}

        {/* Discount badge — top-left */}
        {discountPct > 0 && (
          <span className="absolute top-0 left-0 bg-black text-white text-[10px] font-bold px-2.5 py-1.5 uppercase tracking-wider z-10">
            {discountPct}% OFF
          </span>
        )}

        {/* Combo badge — bottom-left */}
        {product.combo_price && !isSoldOut && (
          <span className="absolute bottom-0 left-0 bg-black text-white text-[10px] font-bold px-2.5 py-1.5 uppercase tracking-wider z-10">
            BUY 2 @ ₹{product.combo_price.toLocaleString('en-IN')}
          </span>
        )}

        {/* Sold out category label — red banner */}
        {isSoldOut && (
          <div className="absolute bottom-0 inset-x-0 z-20 bg-red-600 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wide px-2 py-1.5 text-center leading-tight shadow-md">
            {product.soldOutLabel || 'All products of this category have been sold'}
          </div>
        )}

        {/* Best Selling + Category badges — top-right */}
        <div className="absolute top-2 right-2 z-10 flex flex-col items-end gap-1">
          {product.category !== 'Hot Deals' && product.subcategory !== 'Combos' && (
            <span className="bg-white/90 dark:bg-black/80 text-black dark:text-white text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-widest border border-neutral-200 dark:border-neutral-700">
              {product.category === 'Anti Tarnish' ? 'Anti-Tarnish' : '925 Silver'}
            </span>
          )}
          {isBestSelling && (
            <span className="bg-amber-400 text-black text-[9px] sm:text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md border border-amber-500/60">
              Best Selling
            </span>
          )}
        </div>
      </Link>

      {/* ── Info Section ── */}
      <div className="flex flex-col flex-1 justify-between gap-2 p-3">
        <div className="flex flex-col gap-2">
          {/* Product name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-sm font-semibold text-black dark:text-white leading-snug line-clamp-2 hover:underline underline-offset-2">
              {product.name}
            </h3>
          </Link>

          {/* Price row */}
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base font-bold text-black dark:text-white">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.compare_at_price && (
              <span className="text-xs text-neutral-400 line-through">
                ₹{product.compare_at_price.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 mt-1">
          {/* ── Buy Now button ── */}
          <button
            type="button"
            onClick={handleBuyNow}
            aria-label={isSoldOut ? `Sold Out — ${product.name}` : `Buy Now — ${product.name}`}
            aria-disabled={isSoldOut || undefined}
            className={
              isSoldOut
                ? 'w-full bg-neutral-400 dark:bg-neutral-600 text-white dark:text-neutral-200 text-xs font-bold uppercase tracking-widest py-3 cursor-not-allowed hover:bg-neutral-400 dark:hover:bg-neutral-600 transition-colors duration-200'
                : 'w-full bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-widest py-3 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black dark:focus-visible:outline-white'
            }
          >
            Buy Now
          </button>

          {isSoldOut && showSoldAlert && (
            <p
              role="alert"
              className="text-[11px] font-semibold text-red-600 dark:text-red-400 text-center bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 rounded px-2 py-1.5 leading-snug"
            >
              This product has been currently sold
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

