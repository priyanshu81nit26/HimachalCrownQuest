import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Himachal Crown Quest</strong>
        <span>Professional district-to-finale championship platform.</span>
      </div>
      <div className="footer-links">
        <nav aria-label="Footer navigation">
          <Link href="/districts">Districts</Link>
          <Link href="/register">Register</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Social links">
          <Link href="https://www.instagram.com/" target="_blank">Instagram</Link>
          <Link href="https://www.linkedin.com/" target="_blank">LinkedIn</Link>
          <Link href="https://twitter.com/" target="_blank">Twitter</Link>
          <Link href="https://www.facebook.com/" target="_blank">Facebook</Link>
        </nav>
        <small>Copyright © 2026 Himachal Crown Quest. All rights reserved.</small>
      </div>
    </footer>
  );
}
