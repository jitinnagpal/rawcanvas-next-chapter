import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import home from '@/data/sanghavi-residence.json';

// Same as the <title> in index.html; restored when the visitor moves on within the site.
const SITE_TITLE = 'Mokha Designs | Interior design and turnkey homes in Hyderabad';
const DIR = '/images/homes/sanghavi-residence';

type PhotoProps = { name: string; alt: string; portrait?: boolean; sizes: string; className?: string; eager?: boolean };

const Photo = ({ name, alt, portrait, sizes, className = '', eager }: PhotoProps) => (
  <img
    src={`${DIR}/${name}-large.jpg`}
    srcSet={`${DIR}/${name}-small.jpg 900w, ${DIR}/${name}-large.jpg ${portrait ? 1400 : 2000}w`}
    sizes={sizes}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    className={`block w-full object-cover rounded-[4px] bg-muted ${className}`}
  />
);

const FULL = '(min-width: 1360px) 1280px, 94vw';
const HALF = '(min-width: 1360px) 700px, (min-width: 768px) 50vw, 94vw';

const h2 = 'font-heading font-medium tracking-[-0.015em] text-foreground text-[28px] leading-[1.12] md:text-[40px]';
const body = 'text-[17px] leading-relaxed text-foreground/80';
const caption = 'text-[15px] leading-snug text-foreground/80';

const Quote = ({ children }: { children: string }) => (
  <blockquote className="flex flex-col gap-5">
    <p className="font-serif italic text-[22px] md:text-[28px] leading-[1.4] text-foreground">{children}</p>
    <footer className="text-[15px] text-muted-foreground">Prerna Mokha</footer>
  </blockquote>
);

const facts = [
  ['Location', 'Lanco Hills, Hyderabad'],
  ['Home', '3,500 sq ft, four bedrooms'],
  ['Work', 'Full renovation, with a new kitchen and five rebuilt bathrooms'],
  ['Built', 'May to September 2026'],
];

const link = 'underline underline-offset-4 decoration-border hover:decoration-foreground';

const SanghaviResidence = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = home.title;
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-max px-5 md:px-10 pt-4 md:pt-9 pb-14 md:pb-[88px] flex flex-col gap-[52px] md:gap-[88px]">
        <section className="flex flex-col gap-7 md:gap-12">
          <a href="/#work" className={`self-start py-2.5 text-[15px] ${link}`}>Back to recent homes</a>
          <div className="grid gap-8 md:grid-cols-[7fr_4fr] md:gap-16 lg:gap-24 md:items-end">
            <div className="flex flex-col gap-5">
              <h1 className="font-heading font-medium tracking-[-0.02em] text-[36px] leading-[1.06] md:text-[52px] xl:text-[68px]">
                The Sanghavi Residence
              </h1>
              <p className="max-w-[600px] text-[17px] md:text-[20px] leading-[1.55] text-foreground/80">
                The family asked for a home that felt spacious and functional, without too much woodwork. We gathered
                most of the storage into one wall at the entrance and left the rooms beyond it open.
              </p>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 text-[16px] leading-snug">
              {facts.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Photo
            name="living-dining"
            eager
            sizes={FULL}
            alt="Open living and dining room with a marble dining table under a black and chrome pendant, terracotta art panels, a wooden jhoola and grey recliners"
            className="h-[260px] sm:h-[50vw] max-h-[680px] object-[50%_60%]"
          />
        </section>

        <section className="grid gap-8 md:grid-cols-[5fr_6fr] md:gap-14">
          <Photo
            name="entrance-gallery"
            portrait
            sizes={HALF}
            alt="Entrance gallery with a full-height marbled storage wall on one side and a lit, textured wall on the other"
            className="h-[400px] sm:h-[620px] md:h-full md:min-h-[600px] xl:min-h-[700px]"
          />
          <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-[560px]">
              <h2 className={h2}>Entrance and foyer</h2>
              <p className={body}>
                The front door opens onto a long gallery. On one side, a full-height wall in swirling grey marbled
                laminate holds most of the home's storage and ends in a curved charcoal column. The wall facing it is
                textured, flecked with gold, and lit along the ceiling and the floor.
              </p>
            </div>
            <figure className="flex flex-col gap-3">
              <Photo
                name="foyer"
                sizes={HALF}
                alt="Foyer looking through open bronze-framed glass panels into the living and dining room"
                className="aspect-[3/2]"
              />
              <figcaption className={caption}>
                Bronze-framed glass panels close the foyer off when guests are being received. Slid open, they stack
                away and it joins the main room.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="flex flex-col gap-7 md:gap-10">
          <div className="grid gap-4 md:grid-cols-[5fr_6fr] md:gap-14">
            <h2 className={h2}>Living and dining</h2>
            <p className={body}>
              Dining, jhoola and living area share one room, on the same pale large-format tiles from end to end. The
              walls and ceiling stay quiet so the pendant, the art and the jhoola can stand out.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
            <figure className="flex flex-col gap-3">
              <Photo
                name="dining-table"
                portrait
                sizes={HALF}
                alt="Marble dining table with cream bentwood chairs under a sculptural black and chrome pendant"
                className="h-[380px] sm:h-[50vw] max-h-[680px]"
              />
              <figcaption className={caption}>
                Marble-topped table and bentwood chairs by Bon True Furniture, under a pendant by Fandom Lights.
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-3">
              <Photo
                name="jhoola"
                portrait
                sizes={HALF}
                alt="Wooden jhoola hung on brass chains between the dining and living areas"
                className="h-[380px] sm:h-[50vw] max-h-[680px]"
              />
              <figcaption className={caption}>
                The jhoola, by The Zula House, hangs on brass chains between the dining table and the living area.
              </figcaption>
            </figure>
          </div>
          <div className="grid gap-8 md:grid-cols-[7fr_5fr] md:gap-14 md:items-center">
            <figure className="flex flex-col gap-3">
              <Photo
                name="tv-wall"
                sizes={HALF}
                alt="Television wall with stacked stone on one side and a floating walnut console below"
                className="aspect-[3/2]"
              />
              <figcaption className={caption}>Stacked stone and a floating walnut console frame the television.</figcaption>
            </figure>
            <Quote>
              "Neutrality doesn't have to mean beige. We chose to keep the architectural palette restrained - greys,
              charcoals, stone and white - while allowing texture, art and a few considered statement pieces to bring
              character and depth to the home."
            </Quote>
          </div>
        </section>

        <section className="flex flex-col gap-7">
          <Photo
            name="balcony"
            sizes={FULL}
            alt="Balcony with a botanical mural, green woven pendants and a wingback chair, looking out over trees and towers"
            className="h-[260px] sm:h-[48vw] max-h-[640px]"
          />
          <div className="grid gap-4 md:grid-cols-[5fr_6fr] md:gap-14">
            <h2 className={h2}>Balcony</h2>
            <p className={body}>
              We widened the opening to bring in more light and air, and closed it with double-glazed glass by Fenesta.
              Deck tiles, a botanical mural and woven green pendants make it a place to read, facing Lanco Hills and the
              Financial District.
            </p>
          </div>
        </section>

        <section className="grid gap-7 md:grid-cols-[4fr_7fr] md:gap-14 md:items-center">
          <div className="flex flex-col gap-4">
            <h2 className={h2}>Kitchen</h2>
            <p className={body}>
              Sage-blue base units run in a U under walnut-toned wall cabinets and black fluted-glass shutters, against
              a boldly veined stone backsplash. A tall pantry with wicker pull-out baskets keeps the counters clear.
            </p>
          </div>
          <Photo
            name="kitchen"
            sizes="(min-width: 1360px) 780px, (min-width: 768px) 60vw, 94vw"
            alt="U-shaped kitchen with sage-blue base units, walnut-toned wall cabinets and a veined stone backsplash"
            className="aspect-[3/2]"
          />
        </section>

        <section className="flex flex-col gap-7 md:gap-10">
          <div className="grid gap-4 md:grid-cols-[5fr_6fr] md:gap-14">
            <h2 className={h2}>Bedrooms</h2>
            <p className={body}>The bedrooms are where pattern and colour come in, a different one for each.</p>
          </div>
          <figure className="flex flex-col gap-3">
            <Photo
              name="primary-bedroom"
              sizes={FULL}
              alt="Primary bedroom with blue-grey botanical wallpaper, a grey headboard and a window seat in a curved alcove"
              className="h-[260px] sm:h-[45vw] max-h-[600px] object-[50%_70%]"
            />
            <figcaption className={caption}>
              Primary bedroom: blue-grey botanical wallpaper, a channel-tufted headboard and a window seat in a curved
              alcove.
            </figcaption>
          </figure>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
            <figure className="flex flex-col gap-3">
              <Photo
                name="fern-bedroom"
                sizes={HALF}
                alt="Second bedroom with green fern-print wallpaper and rose bedding"
                className="aspect-[3/2]"
              />
              <figcaption className={caption}>Second bedroom: fern-print walls with rose tones.</figcaption>
            </figure>
            <figure className="flex flex-col gap-3">
              <Photo
                name="music-room"
                sizes={HALF}
                alt="Bedroom with two guitars hung on a textured charcoal wall above the bed"
                className="aspect-[3/2]"
              />
              <figcaption className={caption}>
                Third bedroom: also the music and work room, with guitars on a textured charcoal wall.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[5fr_6fr] md:gap-14 md:items-center">
          <Photo
            name="crockery-unit"
            portrait
            sizes={HALF}
            alt="The family's crockery unit, reworked with fluted-glass doors and a stone-backed niche"
            className="h-[380px] sm:h-[620px] md:h-[46vw] max-h-[620px] object-[50%_80%]"
          />
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className={h2}>What we kept</h2>
              <p className={body}>
                The family's crockery unit was reworked with fluted-glass doors and a stone-backed niche. The bed in the
                primary bedroom was modified to suit its new setting, and the existing cupboards kept their core
                structure and got new shutters.
              </p>
            </div>
            <Quote>
              "Renovation doesn't always mean starting over. Where something already works, there is value in rethinking
              it rather than replacing it."
            </Quote>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border pt-7 md:grid-cols-[5fr_6fr] md:gap-14 md:pt-10">
          <h2 className="font-heading font-medium text-[24px] leading-tight">Credits</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 text-[16px] leading-snug">
            <dt className="text-muted-foreground">Design</dt>
            <dd>Prerna Mokha, Mokha Designs</dd>
            <dt className="text-muted-foreground">Photography</dt>
            <dd>
              Vikram Varma,{' '}
              <a href="https://www.instagram.com/reddotphotography/" target="_blank" rel="noopener" className={link}>
                Red Dot Photography
              </a>
            </dd>
            <dt className="text-muted-foreground">Styling</dt>
            <dd>
              Maria George,{' '}
              <a href="https://www.instagram.com/sorrelstyling/" target="_blank" rel="noopener" className={link}>
                Sorrel Styling
              </a>
            </dd>
            <dt className="text-muted-foreground">Furniture</dt>
            <dd>Bon True Furniture; jhoola by The Zula House</dd>
            <dt className="text-muted-foreground">Lighting</dt>
            <dd>Dining pendant by Fandom Lights</dd>
            <dt className="text-muted-foreground">Art</dt>
            <dd>Acad Home; Rare Art Hyderabad Store</dd>
            <dt className="text-muted-foreground">Glazing</dt>
            <dd>Fenesta</dd>
          </dl>
        </section>
      </main>

      <section className="bg-secondary">
        <div className="container-max px-5 md:px-10 py-12 md:py-20 flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between md:gap-16">
          <div className="flex flex-col gap-3.5 max-w-[640px]">
            <h2 className="section-title">Planning a home in Hyderabad?</h2>
            <p className={body}>
              Tell us about the space, your timeline and your budget. Prerna takes it from there on a design call.
            </p>
          </div>
          <Link to="/?intent=consultation" className="btn-ink shrink-0">
            Book a design call
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default SanghaviResidence;
