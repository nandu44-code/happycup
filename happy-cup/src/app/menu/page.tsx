"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { categories, menu } from "@/data/menu";
import Reveal from "@/components/animations/Reveal";
export default function MenuPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("Coffee");
  return (
    <div className="inner-page">
      <Reveal>
        <PageIntro
          kicker="GOOD THINGS, GATHERED"
          title="The menu."
          text="A little something for every kind of day. Made with care, served with a smile."
        />
      </Reveal>
      <section className="menu-content">
        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={active === category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <Reveal>
          <div className="menu-grid">
            {menu[active].map((item, index) => (
              <article className="menu-card" key={item.name}>
                <div className="menu-card-image">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 700px) 90vw, 40vw"
                  />
                  {item.tag && <span className="image-tag">{item.tag}</span>}
                </div>
                <div className="menu-card-info">
                  <div>
                    <span className="menu-number">0{index + 1}</span>
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                  </div>
                  <strong>{item.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
          <p className="text-xl">
            Our menu changes with the seasons. Please ask our team about today's
            specials and dietary information.
          </p>
      </section>
    </div>
  );
}
