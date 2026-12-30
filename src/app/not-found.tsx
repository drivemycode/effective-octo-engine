import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="not-found"><p className="eyebrow">404 / Out of frame</p><h1>This one didn’t<br />make the <em>cut.</em></h1><p>Let’s get you back to the good stuff.</p><Link href="/" className="text-link">Back to home <span aria-hidden="true">+</span></Link></main>;
}
