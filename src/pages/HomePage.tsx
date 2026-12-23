import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Headphones, Laptop, Pause, Play, Smartphone, Tv, Zap } from "lucide-react";
import { useCatalog } from "@/state/CatalogContext";
import { cn } from "@/lib/utils";
import { CategoryIllustration } from "@/components/product/CategoryIllustration";
import { ProductCard } from "@/components/product/ProductCard";
import { NightBackground } from "@/components/layout/NightBackground";
import { usePointerEffects } from "@/lib/usePointerEffects";
import { Reveal } from "@/components/ui/Reveal";
import { discountPercent } from "@/lib/currency";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function HomePage() {
  useDocumentTitle("עמוד הבית");
  const { categories, products } = useCatalog();
  const featured = products.filter((product) => product.featured);

  const [paused, setPaused] = useState(false);
  usePointerEffects(!paused);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("motion-paused", paused);
    return () => root.classList.remove("motion-paused");
  }, [paused]);
  const deals = products.flatMap((product) => {
    const discount = discountPercent(product.price, product.compareAtPrice);
    return discount ? [`${discount}% הנחה על ${product.name}`] : [];
  });
  const ticker = [...deals.slice(0, 6), ...categories.map((category) => category.name)];

  return (
    <div className="flex flex-col gap-10">
      <NightBackground />
      <section className="hero-gradient relative overflow-hidden rounded-3xl px-6 py-16 text-white shadow-xl shadow-violet-500/30 sm:px-12 sm:py-24">
        <div
          className="circuit-pattern pointer-events-none absolute inset-0 text-white/15"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 end-0 hidden w-2/5 md:block"
          aria-hidden
        >
          {[
            {
              Icon: Smartphone,
              position: "start-[10%] top-[14%]",
              color: "bg-electric-400",
              delay: "0s",
            },
            {
              Icon: Laptop,
              position: "start-[55%] top-[24%]",
              color: "bg-pink-500",
              delay: "-1.5s",
            },
            {
              Icon: Headphones,
              position: "start-[18%] top-[60%]",
              color: "bg-orange-500",
              delay: "-3s",
            },
            { Icon: Tv, position: "start-[62%] top-[65%]", color: "bg-violet-500", delay: "-4s" },
          ].map(({ Icon, position, color, delay }) => (
            <span
              key={position}
              className={cn(
                "animate-float absolute flex h-20 w-20 items-center justify-center rounded-3xl shadow-2xl ring-4 ring-white/30",
                position,
                color,
              )}
              style={{ animationDelay: delay }}
            >
              <Icon className="h-10 w-10 text-white" strokeWidth={1.75} />
            </span>
          ))}
        </div>
        {["start-[46%] top-4", "start-6 bottom-20"].map((position, i) => (
          <Zap
            key={position}
            className={cn(
              "animate-bolt pointer-events-none absolute h-24 w-24 text-electric-300",
              position,
            )}
            style={{ animationDelay: `${i * 2.3}s` }}
            fill="currentColor"
            aria-hidden
          />
        ))}
        <div className="relative max-w-2xl">
          <span
            className="animate-fade-up mb-5 inline-flex items-center gap-1.5 rounded-full bg-electric-400 px-4 py-1.5 text-sm font-extrabold text-brand-900"
            style={{ animationDelay: "0.1s" }}
          >
            <Zap className="h-4 w-4" fill="currentColor" />
            מחירים בהספק מלא
          </span>
          <h1
            className="animate-fade-up text-4xl font-black leading-tight sm:text-6xl"
            style={{ animationDelay: "0.2s" }}
          >
            טכנוזון חשמל אונליין — <span className="text-electric-300">כל החשמל</span> במקום אחד
          </h1>
          <p
            className="animate-fade-up mt-4 max-w-lg text-lg text-white"
            style={{ animationDelay: "0.3s" }}
          >
            סלולר, מחשבים, טלוויזיות, מוצרי חשמל קטנים וגדולים, אודיו ואוזניות — במחירים משתלמים
            ובמגוון רחב.
          </p>
          <div className="animate-fade-up mt-8" style={{ animationDelay: "0.4s" }}>
            <Link
              to={`/category/${categories[0]?.slug ?? ""}`}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-electric-400 px-8 py-4 text-lg font-extrabold text-brand-900 shadow-lg shadow-black/20 transition hover:bg-electric-300 motion-safe:hover:scale-105"
            >
              <span
                className="animate-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/60"
                aria-hidden
              />
              <span className="relative">לגלות מוצרים</span>
              <ArrowLeft className="relative h-5 w-5" />
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="absolute bottom-3 end-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/50 motion-reduce:hidden"
          aria-label={paused ? "הפעלת התנועה" : "עצירת התנועה"}
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <div
          className="animate-power-flash pointer-events-none absolute inset-0 bg-electric-200"
          aria-hidden
        />
      </section>

      <div
        dir="ltr"
        className="marquee -mt-4 overflow-hidden rounded-2xl bg-electric-400 py-3 text-brand-900"
      >
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {ticker.map((item) => (
                <li
                  dir="rtl"
                  key={item}
                  className="flex items-center gap-2 whitespace-nowrap px-5 text-sm font-extrabold"
                >
                  <Zap className="h-4 w-4" fill="currentColor" aria-hidden />
                  <bdi>{item}</bdi>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-black text-white">קטגוריות</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={index * 90}>
              <div className="glow-ring h-full rounded-[1.2rem] p-[3px]">
                <Link
                  to={`/category/${category.slug}`}
                  className={cn(
                    "group flex h-full flex-col gap-2 rounded-2xl bg-gradient-to-br p-2 text-center shadow-md transition duration-300 hover:shadow-2xl motion-safe:hover:-translate-y-2 motion-safe:hover:-rotate-2",
                    category.gradient,
                  )}
                >
                  <CategoryIllustration
                    icon={category.icon}
                    gradient={category.gradient}
                    className="h-28 w-full"
                    iconClassName="h-14 w-14"
                  />
                  <span className="flex flex-1 items-center justify-center rounded-xl bg-white px-2 py-2 text-sm font-extrabold text-slate-900">
                    {category.name}
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {featured.length > 0 ? (
        <section>
          <h2 className="mb-4 text-2xl font-black text-white">מוצרים נבחרים</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={(index % 4) * 120}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
