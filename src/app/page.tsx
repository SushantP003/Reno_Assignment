import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="display-4 mb-3">Welcome to the School Directory</h1>
      <p className="lead mb-4">
        Manage and explore schools easily. Add new schools or browse the
        existing ones.
      </p>

      <div className="d-flex justify-content-center gap-3">
        <Link href="/addSchool" className="btn btn-primary btn-lg">
          ➕ Add School
        </Link>
        <Link href="/showSchools" className="btn btn-outline-success btn-lg">
          📚 Show Schools
        </Link>
      </div>
    </div>
  );
}
