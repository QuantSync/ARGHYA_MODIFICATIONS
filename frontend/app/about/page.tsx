import React from 'react';

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-5 py-8 sm:px-8 sm:py-12 md:py-16 lg:py-20">
        <article className="mx-auto max-w-[760px] sm:bg-white sm:dark:bg-neutral-950 sm:border sm:border-neutral-200/80 sm:dark:border-neutral-800 sm:rounded-2xl sm:shadow-[0_4px_28px_rgba(0,0,0,0.04)] sm:p-10 md:p-14 lg:px-16 lg:py-14 font-sans text-left">
          {/* Main Heading */}
          <h1 className="text-[24px] sm:text-[30px] md:text-[34px] font-bold tracking-[-0.015em] leading-[1.2] text-neutral-900 dark:text-white mb-4 sm:mb-5">
            OFFERING! A Feeling Called ARGHYA
          </h1>

          {/* Brand Story Copy */}
          <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] sm:leading-[1.7] text-neutral-800 dark:text-neutral-200">
            <p>Some things are worn. Some things are remembered.</p>

            <p>
              At ARGHYA, we believe jewellery is more than an accessory. It&apos;s an expression
              of who you are, a reflection of your personality, and a little piece of
              confidence you carry wherever you go.
            </p>

            <p>
              Born from a love for timeless elegance and contemporary fashion, ARGHYA
              brings together thoughtfully curated designs that make everyday moments
              feel extraordinary.
            </p>

            <p>
              Our philosophy is simple:{' '}
              <strong className="font-bold text-neutral-950 dark:text-white">
                Luxury should feel personal, style should feel effortless, and beauty should never come with an unreasonable price tag.
              </strong>
            </p>

            <p>
              From delicate everyday essentials to statement pieces that turn heads, every
              ARGHYA creation is chosen to complement your individuality and celebrate
              your unique style.
            </p>

            <p>
              We believe every woman deserves to feel beautiful, confident, and special
              not just on occasions, but every single day.
            </p>
          </div>

          {/* Our Promise */}
          <section className="mt-8 sm:mt-10 space-y-3.5 sm:space-y-4">
            <h2 className="text-[21px] sm:text-[26px] md:text-[28px] font-bold tracking-[-0.01em] leading-[1.25] text-neutral-900 dark:text-white">
              Our Promise
            </h2>
            <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] sm:leading-[1.7] text-neutral-800 dark:text-neutral-200">
              We are here to make beautiful jewellery accessible without compromising on
              style, quality, or experience.
            </p>
            <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] sm:leading-[1.7] text-neutral-800 dark:text-neutral-200">
              Because you don&apos;t need a special occasion to feel special.
            </p>
          </section>

          {/* Our Vision */}
          <section className="mt-8 sm:mt-10 space-y-3.5 sm:space-y-4">
            <h2 className="text-[21px] sm:text-[26px] md:text-[28px] font-bold tracking-[-0.01em] leading-[1.25] text-neutral-900 dark:text-white">
              Our Vision
            </h2>
            <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] sm:leading-[1.7] text-neutral-800 dark:text-neutral-200">
              To become more than just a jewellery destination to become a part of your
              everyday stories, celebrations, memories, and moments of self-expression.
            </p>
          </section>

          {/* Brand Sign-off */}
          <div className="mt-8 sm:mt-10 pt-2 text-[14px] sm:text-[15px] font-bold tracking-[0.04em] leading-[1.45] text-neutral-950 dark:text-white uppercase">
            <p>ARGHYA</p>
            <p>SLAY EVERYDAY</p>
          </div>
        </article>
      </div>
    </main>
  );
}
