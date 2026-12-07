import Link from "next/link";
import { hq, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="harbor-footer">
      <div className="harbor-footer-inner">
        <Link href="/" className="harbor-footer-brand">
          <span className="btw-mark" />
          <span>
            Bmore
            <span>Tech Week</span>
          </span>
        </Link>
        <div className="harbor-footer-meta">
          <div>
            <p>{site.idea}</p>
            <p>{site.dates}</p>
          </div>
          <div>
            <p>
              {hq.name}
              <br />
              <a href={hq.websiteUrl} target="_blank" rel="noreferrer">{hq.venue}</a>
              <br />
              <span className="hq-address">
                {hq.street}
                <br />
                {hq.cityLine}
              </span>
            </p>
            <p>
              {hq.mapsUrl ? <a href={hq.mapsUrl} target="_blank" rel="noreferrer">Directions to {hq.venue}</a> : "Venue address coming soon"}
            </p>
          </div>
          <div>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              {" · "}
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
            <p>
              <Link href="/schedule">Schedule</Link>
              {" · "}
              <Link href="/privacy">Privacy</Link>
            </p>
            <p>
              <Link href="/conduct">Code of Conduct</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
