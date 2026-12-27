import Image from "next/image";
import Link from "next/link";
import type { Guide } from "../data/guide-data";
import { guideLabel, guideLeadImage } from "../data/guide-helpers";

export function GuideCard({ guide, compact = false, showDate = false }: { guide: Guide; compact?: boolean; showDate?: boolean }) {
  const lead = guideLeadImage(guide);
  return (
    <article className={`guide-card${compact ? " guide-card-compact" : ""}`}>
      <Link href={`/guides/${guide.slug}`} className="guide-card-media" aria-label={guide.title}>
        <Image src={lead.src} alt={lead.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" referrerPolicy="no-referrer" />
        <span className="guide-card-label">{guideLabel(guide)}</span>
        {guide.isNew && <span className="new-badge">New</span>}
      </Link>
      <div className="guide-card-body">
        <h3><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h3>
        {!compact && <p>{guide.description}</p>}
        <div className="guide-card-meta">
          <span>{showDate ? `Updated ${guide.updated}` : lead.count ? `${lead.count} models compared` : guide.readTime}</span>
          <Link href={`/guides/${guide.slug}`} className="text-link">Read the guide <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}
