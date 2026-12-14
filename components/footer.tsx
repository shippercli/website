import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Link href="/" className="brand">Shipper</Link>
        <p>© {new Date().getFullYear()} Shipper · MIT license · Built by <a href="https://ulties.com">Ulties</a></p>
        <Link href="/docs">Docs</Link>
        <a href="https://github.com/shippercli/cli">GitHub ↗</a>
      </div>
    </footer>
  );
}
