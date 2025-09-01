"use client";

import { useEffect, useState } from "react";

interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state?: string;
  image: string;
}

export default function ShowSchoolsPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [filteredSchools, setFilteredSchools] = useState<School[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  useEffect(() => {
    fetch("/api/schools")
      .then((res) => res.json())
      .then((data) => {
        setSchools(data);
        setFilteredSchools(data);
      });
  }, []);

  useEffect(() => {
    let result = schools;

    if (search.trim()) {
      result = result.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (cityFilter) {
      result = result.filter((s) => s.city === cityFilter);
    }

    if (stateFilter) {
      result = result.filter((s) => s.state === stateFilter);
    }

    setFilteredSchools(result);
  }, [search, cityFilter, stateFilter, schools]);

  const uniqueCities = Array.from(new Set(schools.map((s) => s.city)));
  const uniqueStates = Array.from(
    new Set(schools.map((s) => s.state).filter(Boolean))
  );

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center text-primary">Schools Directory</h2>

      {/* Filters */}
      <div className="row g-2 mb-4 justify-content-center">
        <div className="col-12 col-md-4">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-12 col-md-3">
          <select
            className="form-select shadow-sm"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            <option value="">Filter by City</option>
            {uniqueCities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-12 col-md-3">
          <select
            className="form-select shadow-sm"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="">Filter by State</option>
            {uniqueStates.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* School Cards */}
      <div className="row g-4">
        {filteredSchools.length === 0 ? (
          <p className="text-center text-muted">No schools found.</p>
        ) : (
          filteredSchools.map((s) => (
            <div key={s.id} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 rounded-4 hover-scale">
                <img
                  src={s.image}
                  className="card-img-top rounded-top-4"
                  alt={s.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{s.name}</h5>
                  <p className="card-text text-muted">{s.city}</p>
                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => setSelectedSchool(s)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {selectedSchool && (
        <div
          className="modal fade show d-block"
          tabIndex={-1}
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setSelectedSchool(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content rounded-4 shadow-lg">
              <div className="modal-header">
                <h5 className="modal-title">{selectedSchool.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedSchool(null)}
                ></button>
              </div>
              <div className="modal-body">
                <img
                  src={selectedSchool.image}
                  className="img-fluid rounded mb-3 w-100"
                  alt={selectedSchool.name}
                />
                <p>
                  <strong>Address:</strong> {selectedSchool.address}
                </p>
                <p>
                  <strong>City:</strong> {selectedSchool.city}
                </p>
                {selectedSchool.state && (
                  <p>
                    <strong>State:</strong> {selectedSchool.state}
                  </p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedSchool(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Extra CSS */}
      <style jsx>{`
        .hover-scale:hover {
          transform: scale(1.03);
          transition: transform 0.3s ease;
        }
      `}</style>
    </div>
  );
}
