import { site } from "@/data/site";

/**
 * The door to Courtney Rose's own site: the first and the largest link on every page. The whole of it is one link. It reads as
 * a way out, never as this site's own name, and it carries no mark of the lab's.
 */
export default function Door() {
  const { above, label, address, href } = site.door;
  return (
    <a href={href} className="door">
      <span className="frame door-in">
        <span className="door-above">{above}</span>
        <span className="door-label">{label}</span>
        <span className="door-address">{address}</span>
      </span>
    </a>
  );
}
