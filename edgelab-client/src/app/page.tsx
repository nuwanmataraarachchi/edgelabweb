import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, products } from '@/lib/products';
import { Newsletter, ProductGrid } from '@/components/storefront';

const tradingDesk = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=2200&q=90';

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[610px] overflow-hidden bg-[#e6e7e1] md:min-h-[690px]">
        <Image src={tradingDesk} alt="Market charts on a trader’s desk" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
        <div className="container relative flex min-h-[610px] items-center md:min-h-[690px]">
          <div className="max-w-[670px] text-white">
            <p className="eyebrow mb-5">An independent trading lifestyle brand</p>
            <h1 className="text-[clamp(48px,8vw,106px)] font-semibold leading-[.88] tracking-[-.075em]">
              BUILT FOR<br />THE MARKETS<span className="text-[#b2c9a0]">.</span>
            </h1>
            <p className="mt-7 max-w-[335px] text-sm leading-6 text-white/85 md:text-base">
              Trading culture. Everyday essentials.<br />Designed for the work behind the screen.
            </p>
            <Link href="/shop" className="mt-9 inline-flex items-center bg-white px-6 py-4 text-[10px] font-bold tracking-[.15em] text-black transition hover:bg-[#b2c9a0]">
              EXPLORE THE COLLECTION <ArrowRight size={15} className="ml-7" />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-6 right-8 hidden text-right text-[9px] tracking-[.14em] text-white/80 md:block">
          DESIGNED IN COLOMBO<br />MADE FOR THE LONG GAME
        </div>
      </section>

      <section className="container grid gap-8 border-b py-12 md:grid-cols-[1fr_2fr] md:items-center md:py-16">
        <div>
          <p className="eyebrow mb-3 text-[#819871]">More than what’s on your desk</p>
          <h2 className="max-w-sm text-3xl tracking-[-.05em]">A considered approach to trader life.</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ['Useful by design', 'Practical pieces made to earn their place in your routine.'],
            ['Built around process', 'Tools and objects for preparation, focus and reflection.'],
            ['Rooted in Sri Lanka', 'An independent Colombo brand with a global point of view.'],
          ].map(([title, body]) => (
            <div key={title} className="border-l border-[#dcded8] pl-4">
              <h3 className="text-xs font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-[#777]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-3 text-[#819871]">Find your focus</p>
            <h2 className="text-3xl tracking-[-.05em] md:text-4xl">Made for your everyday.</h2>
          </div>
          <Link href="/shop" className="hidden border-b border-black pb-1 text-xs md:block">View all pieces <ArrowRight size={13} className="ml-2 inline" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.slug} href={`/collections/${category.slug}`} className="group relative aspect-[4/5] overflow-hidden bg-[#efefeb]">
              <Image src={category.image} alt={category.name} fill sizes="(max-width:700px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white md:bottom-6 md:left-6">
                <p className="text-lg tracking-tight md:text-2xl">{category.name}</p>
                <p className="mt-1 text-[10px] text-white/80 md:text-xs">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f5f5f2] py-20 md:py-24">
        <div className="container">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow mb-3 text-[#819871]">Good things, often used</p>
              <h2 className="text-3xl tracking-[-.05em] md:text-4xl">The considered edit.</h2>
            </div>
            <Link href="/shop" className="border-b border-black pb-1 text-xs">Shop all <ArrowRight size={13} className="ml-2 inline" /></Link>
          </div>
          <ProductGrid items={products.filter((product) => product.featured)} />
        </div>
      </section>

      <section className="container grid items-center gap-10 py-20 md:grid-cols-2 md:gap-20 md:py-28">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#e7e7e2]">
          <Image src={tradingDesk} alt="A close look at market charts and trading tools" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="max-w-[475px]">
          <p className="eyebrow mb-4 text-[#819871]">The EdgeLab point of view</p>
          <h2 className="text-4xl leading-[1.04] tracking-[-.06em] md:text-5xl">Good decisions<br />need good rituals.</h2>
          <p className="mt-6 text-sm leading-7 text-[#777]">
            Trading asks a lot of your attention. We make useful, well-made things that help you show up with a little more focus, at the desk and away from it.
          </p>
          <Link href="/about" className="mt-7 inline-block border-b border-black pb-1 text-xs">Meet EdgeLab <ArrowRight size={14} className="ml-2 inline" /></Link>
        </div>
      </section>

      <section className="bg-[#e8ece4] px-5 py-16 text-center md:py-20">
        <p className="eyebrow mb-3 text-[#607354]">Notes from EdgeLab</p>
        <h2 className="text-3xl tracking-[-.05em] md:text-4xl">A little perspective, occasionally.</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#666]">New pieces, thoughtful reads, and the occasional note from the desk.</p>
        <div className="mx-auto mt-7 text-left"><Newsletter /></div>
      </section>
    </main>
  );
}
