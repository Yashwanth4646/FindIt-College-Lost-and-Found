import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

const initialForm = {
  itemName: "",
  description: "",
  category: "Electronics",
  type: "Lost",
  location: "",
  date: "",
  contactName: "",
  contactEmail: "",
};

const loadItems = () => API.get("/");

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all items from MongoDB through the backend
  const fetchItems = async () => {
    try {
      const response = await loadItems();
      setItems(response.data);
      setError("");
    } catch {
      setError("Unable to load items. Please check the backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    loadItems()
      .then((response) => {
        if (active) {
          setItems(response.data);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load items. Please check the backend connection.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create or update an item
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/${editingId}`, form);
      } else {
        await API.post("/", form);
      }

      setForm(initialForm);
      setEditingId(null);
      setError("");
      setLoading(true);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  // Edit an item
  const handleEdit = (item) => {
    setForm({
      itemName: item.itemName,
      description: item.description,
      category: item.category,
      type: item.type,
      location: item.location,
      date: item.date ? item.date.slice(0, 10) : "",
      contactName: item.contactName,
      contactEmail: item.contactEmail,
    });

    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete an item
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      await API.delete(`/${id}`);
      setLoading(true);
      await fetchItems();
    } catch {
      setError("Unable to delete the report.");
    }
  };

  // Mark an item as resolved or reopen it
  const toggleStatus = async (item) => {
    try {
      await API.put(`/${item._id}`, {
        status: item.status === "Open" ? "Resolved" : "Open",
      });

      setLoading(true);
      await fetchItems();
    } catch {
      setError("Unable to update item status.");
    }
  };

  // Search and filter items
  const filteredItems = items.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.itemName.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.location.toLowerCase().includes(searchText);

    const matchesType =
      filterType === "All" || item.type === filterType;

    const matchesStatus =
      filterStatus === "All" || item.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const lostCount = items.filter(
    (item) => item.type === "Lost" && item.status === "Open"
  ).length;

  const foundCount = items.filter(
    (item) => item.type === "Found" && item.status === "Open"
  ).length;

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span className="logo-icon">F</span>
          FindIt
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#report">Report Item</a>
          <a href="#browse">Browse Items</a>
        </nav>
        <a href="#report" className="nav-button">
          + Report Item
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">CAMPUS LOST & FOUND PORTAL</span>
            <h1>
              Lost something?
              <br />
              <span>Let's Find It.</span>
            </h1>
            <p>
              A simple way to report lost belongings and help return
              found items to their rightful owners.
            </p>
            <div className="hero-buttons">
              <a href="#report" className="primary-button">
                Report an Item
              </a>
              <a href="#browse" className="secondary-button">
                Browse Items
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">
              <span className="search-icon">⌕</span>
              <div className="floating-card card-one">🎒 Backpack</div>
              <div className="floating-card card-two">📱 Phone</div>
              <div className="floating-card card-three">🔑 Keys</div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span className="stat-icon">🔎</span>
            <div>
              <h2>{lostCount}</h2>
              <p>Open Lost Reports</p>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📦</span>
            <div>
              <h2>{foundCount}</h2>
              <p>Open Found Reports</p>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📋</span>
            <div>
              <h2>{items.length}</h2>
              <p>Total Reports</p>
            </div>
          </div>
        </section>

        <section className="report-section" id="report">
          <div className="section-heading">
            <span className="section-tag">GET STARTED</span>
            <h2>{editingId ? "Update Your Report" : "Report an Item"}</h2>
            <p>
              Provide the details below to report a lost or found item.
            </p>
          </div>

          <form className="report-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Item Name *</label>
                <input
                  name="itemName"
                  value={form.itemName}
                  onChange={handleChange}
                  placeholder="e.g. Black Samsung Phone"
                  required
                  minLength="2"
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option>Electronics</option>
                  <option>Documents</option>
                  <option>Accessories</option>
                  <option>Clothing</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Report Type *</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  required
                >
                  <option>Lost</option>
                  <option>Found</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location *</label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Library, Block A"
                  required
                />
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Name *</label>
                <input
                  name="contactName"
                  value={form.contactName}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the item and any identifying details..."
                  required
                  minLength="5"
                  rows="4"
                />
              </div>

              <div className="form-group full-width">
                <label>Contact Email *</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={form.contactEmail}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editingId ? "Update Report" : "Submit Report"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setForm(initialForm);
                    setEditingId(null);
                    setError("");
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="browse-section" id="browse">
          <div className="section-heading">
            <span className="section-tag">CAMPUS COMMUNITY</span>
            <h2>Browse Lost & Found Items</h2>
            <p>Search through reports submitted by students.</p>
          </div>

          <div className="filter-bar">
            <input
              type="search"
              placeholder="Search by item name, description or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {loading ? (
            <p className="empty-message">Loading reports...</p>
          ) : filteredItems.length === 0 ? (
            <div className="empty-message">
              <span>🔍</span>
              <h3>No items found</h3>
              <p>Try another search or submit a new report.</p>
            </div>
          ) : (
            <div className="items-grid">
              {filteredItems.map((item) => (
                <article className="item-card" key={item._id}>
                  <div className="item-card-top">
                    <span
                      className={`type-badge ${item.type.toLowerCase()}`}
                    >
                      {item.type}
                    </span>
                    <span
                      className={`status-badge ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3>{item.itemName}</h3>
                  <p className="item-description">{item.description}</p>

                  <div className="item-details">
                    <p>📁 {item.category}</p>
                    <p>📍 {item.location}</p>
                    <p>📅 {new Date(item.date).toLocaleDateString()}</p>
                    <p>👤 {item.contactName}</p>
                    <p>✉️ {item.contactEmail}</p>
                  </div>

                  <div className="item-actions">
                    <button onClick={() => handleEdit(item)}>
                      Edit
                    </button>

                    <button onClick={() => toggleStatus(item)}>
                      {item.status === "Open" ? "Resolve" : "Reopen"}
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <div className="footer-logo">FindIt.</div>
        <p>Helping campus communities reconnect with their belongings.</p>
        <p className="copyright">
          © {new Date().getFullYear()} FindIt College Lost & Found Portal.
        </p>
      </footer>
    </div>
  );
}

export default App;