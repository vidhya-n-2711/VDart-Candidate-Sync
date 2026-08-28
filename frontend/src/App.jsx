
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [candidates, setCandidates] = useState([]);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [skillFilter, setSkillFilter] = useState("All");
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newCandidate, setNewCandidate] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
  });

  const fetchCandidates = () => {
    fetch("http://localhost:8000/candidates.php")
      .then((response) => response.json())
      .then((data) => {
        setCandidates(data);
      })
      .catch((error) => {
        console.error("Error fetching candidates:", error);
      });
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // ADD CANDIDATE
  const addCandidate = () => {
    if (
      newCandidate.name.trim() === "" ||
      newCandidate.email.trim() === "" ||
      newCandidate.phone.trim() === "" ||
      newCandidate.skills.trim() === ""
    ) {
      setMessage("All fields are required");
      return;
    }

    fetch("http://localhost:8000/add_candidate.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newCandidate),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage(data.message);

          setNewCandidate({
            name: "",
            email: "",
            phone: "",
            skills: "",
          });

          setShowAddForm(false);
          fetchCandidates();
        } else {
          setMessage(data.message || "Failed to add candidate");
        }
      })
      .catch((error) => {
        console.error("Error adding candidate:", error);
        setMessage("Failed to add candidate");
      });
  };

  // SYNC CANDIDATES
  const syncCandidates = () => {
    fetch("http://localhost:8000/sync.php")
      .then((response) => response.json())
      .then((data) => {
        setMessage(
          data.message + " (" + data.synced + " candidates)"
        );

        fetchCandidates();
      })
      .catch((error) => {
        console.error("Error syncing candidates:", error);
        setMessage("Sync failed");
      });
  };

  // DELETE CANDIDATE
  const deleteCandidate = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this candidate?"
    );

    if (!confirmDelete) {
      return;
    }

    fetch("http://localhost:8000/delete_candidate.php", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage(data.message);
          fetchCandidates();
        } else {
          setMessage(data.message || "Delete failed");
        }
      })
      .catch((error) => {
        console.error("Error deleting candidate:", error);
        setMessage("Delete failed");
      });
  };

  // UPDATE CANDIDATE
  const updateCandidate = () => {
    if (!editingCandidate) {
      return;
    }

    fetch("http://localhost:8000/update_candidate.php", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editingCandidate),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage(data.message);
          setEditingCandidate(null);
          fetchCandidates();
        } else {
          setMessage(data.message || "Update failed");
        }
      })
      .catch((error) => {
        console.error("Error updating candidate:", error);
        setMessage("Update failed");
      });
  };

  // FILTER
  const filteredCandidates = candidates.filter((candidate) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      candidate.name.toLowerCase().includes(search) ||
      candidate.email.toLowerCase().includes(search);

    const matchesSkill =
      skillFilter === "All" ||
      candidate.skills.toLowerCase() === skillFilter.toLowerCase();

    return matchesSearch && matchesSkill;
  });

  const skills = [
    "All",
    ...new Set(candidates.map((candidate) => candidate.skills)),
  ];

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <h1>VDart Candidate Sync</h1>
          <p>Candidate synchronization dashboard</p>
        </div>

        <div className="header-actions">
          <button
            className="add-btn"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "Close Form" : "+ Add Candidate"}
          </button>

          <button className="sync-btn" onClick={syncCandidates}>
            Sync Candidates
          </button>
        </div>
      </header>

      {/* MESSAGE */}
      {message && <div className="message">{message}</div>}

      {/* ADD FORM */}
      {showAddForm && (
        <div className="add-form">
          <h2>Add New Candidate</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Full Name"
              value={newCandidate.name}
              onChange={(event) =>
                setNewCandidate({
                  ...newCandidate,
                  name: event.target.value,
                })
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={newCandidate.email}
              onChange={(event) =>
                setNewCandidate({
                  ...newCandidate,
                  email: event.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Phone"
              value={newCandidate.phone}
              onChange={(event) =>
                setNewCandidate({
                  ...newCandidate,
                  phone: event.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Skills (e.g. Python, SQL)"
              value={newCandidate.skills}
              onChange={(event) =>
                setNewCandidate({
                  ...newCandidate,
                  skills: event.target.value,
                })
              }
            />
          </div>

          <button className="add-submit-btn" onClick={addCandidate}>
            Add Candidate
          </button>
        </div>
      )}

      {/* EDIT FORM */}
      {editingCandidate && (
        <div className="edit-form">
          <h2>Edit Candidate</h2>

          <input
            type="text"
            value={editingCandidate.name}
            onChange={(event) =>
              setEditingCandidate({
                ...editingCandidate,
                name: event.target.value,
              })
            }
            placeholder="Name"
          />

          <input
            type="email"
            value={editingCandidate.email}
            onChange={(event) =>
              setEditingCandidate({
                ...editingCandidate,
                email: event.target.value,
              })
            }
            placeholder="Email"
          />

          <input
            type="text"
            value={editingCandidate.phone}
            onChange={(event) =>
              setEditingCandidate({
                ...editingCandidate,
                phone: event.target.value,
              })
            }
            placeholder="Phone"
          />

          <input
            type="text"
            value={editingCandidate.skills}
            onChange={(event) =>
              setEditingCandidate({
                ...editingCandidate,
                skills: event.target.value,
              })
            }
            placeholder="Skills"
          />

          <button
            className="update-btn"
            onClick={updateCandidate}
          >
            Update Candidate
          </button>

          <button
            className="cancel-btn"
            onClick={() => setEditingCandidate(null)}
          >
            Cancel
          </button>
        </div>
      )}

      {/* TOTAL CANDIDATES */}
      <div className="stats-card">
        <h3>Total Candidates</h3>
        <p>{candidates.length}</p>
      </div>

      {/* CANDIDATE TABLE */}
      <div className="table-container">
        <div className="table-header">
          <h2>Candidate List</h2>

          <div className="filters">
            <input
              type="text"
              placeholder="Search name or email..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <select
              value={skillFilter}
              onChange={(event) => setSkillFilter(event.target.value)}
            >
              {skills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Skills</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCandidates.length > 0 ? (
              filteredCandidates.map((candidate) => (
                <tr key={candidate.id}>
                  <td>{candidate.id}</td>
                  <td>{candidate.name}</td>
                  <td>{candidate.email}</td>
                  <td>{candidate.phone}</td>

                  <td>
                    <span className="skill">
                      {candidate.skills}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() =>
                        setEditingCandidate({ ...candidate })
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteCandidate(candidate.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-results">
                  No candidates found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="result-count">
          Showing {filteredCandidates.length} of{" "}
          {candidates.length} candidates
        </p>
      </div>
    </div>
  );
}

export default App;

