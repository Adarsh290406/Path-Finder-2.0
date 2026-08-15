import institutes from "../data/institutes.json";

function Institutions() {
  if (!Array.isArray(institutes)) {
    return (
      <main className="dashboard-page">
        <section className="dashboard-section">
          <h2 className="section-heading">Institutions</h2>
          <p>Institute data is unavailable.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-section">
        <h2 className="section-heading">Institutions</h2>

        <div className="institution-grid">
          {institutes.map((inst, index) => (
            <div className="institution-card" key={index}>
              <h3>{inst.Institution || "Unnamed Institution"}</h3>

              <p>
                <b>Type:</b> {inst.Type || "N/A"}
              </p>

              <p>
                <b>Primary Field:</b>{" "}
                {inst["Primary Fields"] || "Not specified"}
              </p>

              <p>
                <b>Location:</b>{" "}
                {inst.City || "Unknown"},{" "}
                {inst.State || "Unknown"}
              </p>

              {inst["Admission Criteria"] && (
                <p>
                  <b>Admission:</b> {inst["Admission Criteria"]}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Institutions;
