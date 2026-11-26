import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import PageIntro from "@/components/PageIntro";
export default function StoryPage() {
  return (
    <div className="inner-page">
      <Reveal>
        <PageIntro
          kicker="THE HEART OF HAPPY CUP"
          title="A little joy,in every day."
          text="We believe the best moments are often the simplest: a familiar face, a warm cup, and nowhere else you need to be."
        />
      </Reveal>
      <Reveal>
        <section className="story-feature">
          <div className="story-image">
            <Image
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=90"
              alt="Sunlit café counter and coffee equipment"
              fill
              sizes="(max-width: 800px) 100vw, 55vw"
            />
          </div>
          <div className="story-copy">
            <span className="eyebrow">OUR LITTLE PHILOSOPHY</span>
            <h2>
              Make room for
              <br />
              <em>the good stuff.</em>
            </h2>
            <p>
              Happy Cup started with a simple thought: a café should feel like a
              small, happy pause in the middle of everything. A place where the
              coffee is thoughtful, the food is full of flavour, and everyone is
              welcome.
            </p>
            <p>
              We keep things uncomplicated. We care about the ingredients, the
              details, and the people who walk through our doors. The rest is
              just good company.
            </p>
            <Link className="under-link" href="/visit">
              Come experience it <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section className="values-row">
          <div>
            <span className="eyebrow">01 / THOUGHTFUL</span>
            <h3>Made with care.</h3>
            <p>
              Little details matter. From the first pour to the final plate, we
              put thought into what we serve.
            </p>
          </div>
          <div>
            <span className="eyebrow">02 / WELCOMING</span>
            <h3>Room for everyone.</h3>
            <p>
              Catch up, slow down, take a moment. There&apos;s always a place for
              you here.
            </p>
          </div>
          <div>
            <span className="eyebrow">03 / JOYFUL</span>
            <h3>Everyday, elevated.</h3>
            <p>
              We find happiness in the everyday and love sharing it, one cup at
              a time.
            </p>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
