"use client";

import "bootstrap/dist/css/bootstrap.min.css"; // ✅ CSS is fine
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">
          🏫 School Directory
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                href="/addSchool"
                className={`nav-link ${isActive("/addSchool") ? "active" : ""}`}
              >
                Add School
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/showSchools"
                className={`nav-link ${isActive("/showSchools") ? "active" : ""}`}
              >
                Show Schools
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
