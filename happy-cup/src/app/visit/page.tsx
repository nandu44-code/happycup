import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, Phone, Instagram } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/animations/Reveal";

export default function VisitPage() {
  return (
      <div className="inner-page">
          <Reveal>
              
      <PageIntro
        kicker="WE'LL PUT THE KETTLE ON"
        title="Come on in."
        text="Whether it's your first visit or your usual stop, there's a happy cup waiting for you."
        />
        </Reveal>
      <section className="visit-layout">
        <div className="visit-details">
          <div className="detail-block">
            <span className="detail-icon">
              <MapPin />
            </span>
            <div>
              <span className="eyebrow">FIND THE CAFÉ</span>
              <h2>Come find us.</h2>
              <p>
                [Add café street address]
                <br />
                [City, State, PIN]
              </p>
              <a
                className="under-link"
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="detail-block">
            <span className="detail-icon">
              <Clock3 />
            </span>
            <div>
              <span className="eyebrow">WHEN WE'RE HERE</span>
              <h2>Take your time.</h2>
              <p>
                Monday – Sunday
                <br />
                [Add opening hours]
              </p>
              <small>Hours may vary on holidays.</small>
            </div>
          </div>
          <div className="detail-block">
            <span className="detail-icon">
              <Phone />
            </span>
            <div>
              <span className="eyebrow">SAY HELLO</span>
              <h2>Let's talk.</h2>
              <p>[Add phone number]</p>
              <a
                className="under-link"
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
              >
                Message on WhatsApp <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="social-note">
            <Instagram size={18} />
            <span>Follow along for daily cups and little updates.</span>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              @happycup <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="map-panel">
          <div className="map-art">
            <span className="map-pin">
              <MapPin size={25} />
            </span>
            <span className="map-label">HAPPY CUP</span>
            <span className="map-sub">YOUR HAPPY PLACE</span>
          </div>
          <a
            className="map-link"
            href="https://www.google.com/maps"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
