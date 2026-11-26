import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="footer-brand">
            happy cup<span>®</span>
          </Link>
          <p>
            A little pause in your day.
            <br />A little joy in every cup.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <Link href="/menu">The menu</Link>
            <Link href="/story">Our story</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
          <div>
            <span className="eyebrow">FIND US</span>
            <Link href="/visit">Visit the café</Link>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer"
            >
              Directions <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Happy Cup. Made with care.</span>
        <span>GOOD COFFEE. GOOD COMPANY.</span>
      </div>
    </footer>
  );
}
