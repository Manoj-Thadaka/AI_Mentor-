import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark";

export function Brand({ inverse = false, showTagline = false }: { inverse?: boolean; showTagline?: boolean }) {
  return (
    <Link to="/" className={`brand${inverse ? " brand--inverse" : ""}`} aria-label="EduGenie home">
      <span className="brand-mark" aria-hidden="true"><BrandMark /></span>
      <span className="brand-text">
        <span className="brand-word">EduGenie</span>
        {showTagline && <span className="brand-tagline">LEARN · PRACTICE · GROW</span>}
      </span>
    </Link>
  );
}
