import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getContact } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Contact | Misu Candle",
  description:
    "Liên hệ Misu Candle: điện thoại, địa chỉ, Instagram và Facebook.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <p className="py-20 text-center text-xs uppercase tracking-[0.3em] text-neutral-400">
          Đang tải...
        </p>
      }
    >
      <ContactContent />
    </Suspense>
  );
}

async function ContactContent() {
  const { intro, rows } = await getContact();

  return (
    <section className="mx-auto max-w-6xl">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Cột trái: tiêu đề + lời nhắn */}
        <div>
          <h1 className="text-3xl font-light tracking-wide md:text-4xl">
            Contact Us
          </h1>
          {intro && (
            <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-neutral-600">
              {intro}
            </p>
          )}
        </div>

        {/* Cột phải: danh sách thông tin */}
        {rows.length > 0 && (
          <ul className="border-b border-neutral-200">
            {rows.map((row) => (
              <li key={row.title} className="border-t border-neutral-200">
                <a
                  href={row.href}
                  {...(row.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-4 py-6 transition-colors hover:text-amber-700 sm:grid-cols-[9rem_1fr_auto]"
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 transition-colors group-hover:text-amber-700">
                    {row.title}
                  </span>
                  <span className="wrap-break-words text-base leading-snug tracking-wide md:text-lg">
                    {row.value}
                  </span>
                  {row.external ? (
                    <ArrowUpRight
                      size={18}
                      aria-hidden
                      className="translate-y-0.5 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-amber-700"
                    />
                  ) : (
                    <span aria-hidden />
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
