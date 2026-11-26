import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import { ArrowDown, ArrowUpRight } from "lucide-react";
const photos = [
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90",
    alt: "Freshly brewed coffee",
    className: "photo-tall",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=90",
    alt: "Warm and welcoming café interior",
    className: "photo-wide",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=90",
    alt: "Coffee shop seating",
    className: "photo-small",
  },
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow light">YOUR EVERYDAY HAPPY PLACE</span>
          <Reveal>
            <h1>
              Good days
              <br />
              start with a<br />
              <em>happy cup.</em>
            </h1>
            <p>
              Thoughtful coffee, feel-good food, and the kind of moments you
              wish would last a little longer.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="/menu">
                Explore the menu <ArrowUpRight size={16} />
              </Link>
              <Link className="text-link light-link" href="/story">
                A little about us <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-note">
          <span>01 / 05</span>
          <span>BREWED SLOWLY · ENJOYED FULLY</span>
        </div>
        <a className="scroll-cue" href="#intro">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>
      <section className="intro-section section-pad" id="intro">
        <div className="section-label">
          <span className="eyebrow">A PLACE TO PRESS PAUSE</span>
          <span className="label-line" />
        </div>
        <Reveal>
          <div className="intro-grid">
            <h2>
              More than a coffee.
              <br />
              <em>A feeling.</em>
            </h2>
            <div className="intro-copy">
              <p className="large-copy">
                Some days call for a little extra comfort. We made Happy Cup for
                exactly those days.
              </p>
              <p>
                From the first sip of your morning coffee to the last bite of
                something sweet, every detail is here to make the everyday feel
                a little more special.
              </p>
              <Link className="under-link" href="/story">
                Get to know us <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
      <Reveal>
        <section className="feature-section">
          <div className="feature-copy">
            <span className="eyebrow">MADE WITH A LITTLE MORE LOVE</span>
            <h2>
              Simple things.
              <br />
              <em>Beautifully done.</em>
            </h2>
            <p>
              Good ingredients, considered details, and flavours that feel like
              a familiar favourite. Find your new go-to, or let us surprise you.
            </p>
            <Link className="button button-dark" href="/menu">
              Take a look at the menu <ArrowUpRight size={16} />
            </Link>
            <span className="feature-index">01 — THE GOOD STUFF</span>
          </div>
          <div className="feature-image">
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=90"
              alt="Coffee being poured into a ceramic cup"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section className="favorites-section section-pad">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A FEW HOUSE FAVOURITES</span>
              <h2>
                Made to make
                <br />
                <em>your day.</em>
              </h2>
            </div>
            <Link className="under-link" href="/menu">
              See the full menu <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="favorites-grid">
            <article className="favorite-card">
              <div className="favorite-image">
                <Image
                  src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
                  alt="Creamy flat white coffee"
                  fill
                  sizes="(max-width: 700px) 90vw, 30vw"
                />
              </div>
              <span className="eyebrow">01 / COFFEE</span>
              <h3>The everyday flat white</h3>
              <p>Comfort in your favourite cup.</p>
            </article>
            <article className="favorite-card offset-card">
              <div className="favorite-image">
                <Image
                  src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85"
                  alt="Fresh breakfast toast"
                  fill
                  sizes="(max-width: 700px) 90vw, 30vw"
                />
              </div>
              <span className="eyebrow">02 / BRUNCH</span>
              <h3>A brighter breakfast</h3>
              <p>A lovely way to start again.</p>
            </article>
            <article className="favorite-card">
              <div className="favorite-image">
                <Image
                  src="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85"
                  alt="Slice of cheesecake"
                  fill
                  sizes="(max-width: 700px) 90vw, 30vw"
                />
              </div>
              <span className="eyebrow">03 / SOMETHING SWEET</span>
              <h3>Just one more bite</h3>
              <p>Because you deserve the treat.</p>
            </article>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section className="gallery-teaser">
          <div className="gallery-teaser-head">
            <span className="eyebrow light">A LITTLE LOOK AROUND</span>
            <h2>
              Come for the coffee.
              <br />
              <em>Stay for the feeling.</em>
            </h2>
            <Link className="text-link light-link" href="/gallery">
              Step inside <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="teaser-photos">
            {photos.map((photo) => (
              <div
                className={`teaser-photo ${photo.className}`}
                key={photo.src}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 700px) 90vw, 35vw"
                />
              </div>
            ))}
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section className="visit-strip section-pad">
          <div>
            <span className="eyebrow">YOUR TABLE ISN&apos;T A REQUIREMENT</span>
            <h2>
              Just drop by.
              <br />
              <em>We&apos;d love to see you.</em>
            </h2>
          </div>
          <div className="visit-strip-right">
            <p>
              Find your way to Happy Cup for a good cup, a good bite, and a
              little breathing room.
            </p>
            <Link className="button button-dark" href="/visit">
              Find our café <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </Reveal>
    </>
  );
}
