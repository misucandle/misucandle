import { Suspense } from "react";
import Image from "next/image";
import { getPortfolio, optimizeImage } from "@/lib/sanity";

export default function PortfolioPage() {
  return (
    <Suspense
      fallback={
        <p className="py-20 text-center text-xs uppercase tracking-[0.3em] text-neutral-400">
          Đang tải...
        </p>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}

async function PortfolioContent() {
  const { intro, images } = await getPortfolio();
  const hasIntro = Boolean(intro.title || intro.text || intro.image);

  return (
    <>
      {/* Phần giới thiệu */}
      <section
        className={`mb-14 grid items-center gap-8 md:mb-20 md:gap-12 lg:gap-20 ${
          intro.image && (intro.title || intro.text) ? "md:grid-cols-2" : ""
        }`}
      >
        {intro.image && (
          <div className="relative aspect-3/2 overflow-hidden bg-neutral-100">
            <Image
              src={optimizeImage(intro.image.url, 1200)}
              alt={intro.image.alt}
              fill
              unoptimized
              priority
              sizes="(min-width:768px) 45vw, 100vw"
              style={{ objectPosition: intro.image.position }}
              className="object-cover"
            />
          </div>
        )}

        {(intro.title || intro.text || !hasIntro) && (
          <div>
            <h1 className="text-3xl font-light tracking-wide md:text-4xl">
              {intro.title ?? "Portfolio"}
            </h1>
            {intro.text && (
              <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-neutral-600">
                {intro.text}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Lưới ảnh */}
      {images.length === 0 ? (
        <p className="py-20 text-center text-neutral-500">Chưa có ảnh nào.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
          {images.map((img, i) => (
            <figure
              key={img.url + i}
              className="group relative aspect-[4/5] overflow-hidden bg-neutral-100"
            >
              <Image
                src={optimizeImage(img.url, 800)}
                alt={img.alt}
                fill
                unoptimized
                priority={!hasIntro && i < 4}
                sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
                style={{ objectPosition: img.position }}
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              {img.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent)] p-4 text-[11px] uppercase tracking-[0.25em] text-white transition duration-300 md:opacity-0 md:group-hover:opacity-100">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </>
=======
import Link from "next/link";
import { getProducts, getPortfolioImage, optimizeImage } from "@/lib/sanity";

export default function PortfolioPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold uppercase tracking-[0.3em]">
        Portfolio
      </h1>

      <Suspense
        fallback={
          <p className="py-20 text-center text-xs uppercase tracking-[0.3em] text-neutral-400">
            Đang tải...
          </p>
        }
      >
        <PortfolioGrid />
      </Suspense>
    </section>
  );
}

async function PortfolioGrid() {
  const products = await getProducts();
  const items = products
    .map((p) => ({ p, img: getPortfolioImage(p) }))
    .filter((x) => x.img !== null);

  if (items.length === 0) {
    return (
      <p className="py-20 text-center text-neutral-500">Chưa có ảnh nào.</p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
      {items.map(({ p, img }, i) => (
        <Link
          key={p._id}
          href={p.slug ? `/product/${p.slug}` : "#"}
          className="group relative block aspect-[4/5] overflow-hidden bg-neutral-100"
        >
          <Image
            src={optimizeImage(img!.url, 800)}
            alt={img!.alt}
            fill
            unoptimized
            priority={i < 4}
            sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
            style={{ objectPosition: img!.position }}
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent)] p-4 text-[11px] uppercase tracking-[0.25em] text-white transition duration-300 md:opacity-0 md:group-hover:opacity-100">
            {p.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
