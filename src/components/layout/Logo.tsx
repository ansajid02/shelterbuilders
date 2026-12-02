import { SITE } from "@/lib/data";

/** Shelter Group's gold ribbon mark (cropped from the brand logo). */
export function Mark({ size = 30 }: { size?: number }) {
  return <img className="os-mark sg-mark" src="/images/shelter-mark.webp" alt="" width={Math.round(size * 0.485)} height={size} aria-hidden draggable={false} />;
}

export function Logo() {
  return (
    <span className="os-logo sg-logo">
      <Mark />
      <span className="sg-word">
        <b className="ff-d">{SITE.short}</b>
        <span className="sg-grp ff-m">Group</span>
      </span>
    </span>
  );
}
