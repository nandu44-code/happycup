import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/animations/Reveal";
const images = [
  [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85",
    "A fresh cup, made just right",
    "Coffee",
  ],
  [
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85",
    "A corner to call yours",
    "The space",
  ],
  [
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85",
    "Slow mornings, good food",
    "From the kitchen",
  ],
  [
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85",
    "Come as you are",
    "The space",
  ],
  [
    "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85",
    "A little something sweet",
    "From the kitchen",
  ],
  [
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85",
    "The daily ritual",
    "Coffee",
  ],
];
export default function GalleryPage() {
  return (
    <Reveal>
      <div className="inner-page">
        <PageIntro
          kicker="LITTLE MOMENTS, BIG FEELINGS"
          title="A look around."
          text="A peek at the cups, corners, plates and people that make Happy Cup what it is."
        />
        <section className="gallery-grid">
          {images.map(([src, alt, label], i) => (
            <figure className={`gallery-item gallery-item-${i + 1}`} key={src}>
              <div className="gallery-image">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 700px) 90vw, 45vw"
                />
              </div>
              <figcaption>
                <span>{label}</span>
                <strong>{alt}</strong>
              </figcaption>
            </figure>
          ))}
        </section>
      </div>
    </Reveal>
  );
}
