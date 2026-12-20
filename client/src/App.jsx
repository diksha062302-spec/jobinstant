import { useEffect, useState } from 'react';
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from './services/applicationApi';
import LoginPage from './pages/Login.jsx';
import SignupPage from './pages/Signup.jsx';
import './App.css';

const STATUSES = [
  'Applied',
  'Interview',
  'Offer',
  'Rejected',
  'Accepted',
  'Withdrawn',
];

const initialForm = {
  company: '',
  role: '',
  location: '',
  appliedDate: new Date().toISOString().slice(0, 10),
  jobLink: '',
  status: 'Applied',
  notes: '',
};

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [profileName, setProfileName] = useState(
    () => localStorage.getItem('jobinstant-name') || 'My Profile'
  );

  const [email, setEmail] = useState(
    () => localStorage.getItem('jobinstant-email') || ''
  );

  const [notifications, setNotifications] = useState(
    () => localStorage.getItem('jobinstant-notifications') !== 'false'
  );

  const [reminders, setReminders] = useState(
    () => localStorage.getItem('jobinstant-reminders') !== 'false'
  );

  const [settingsMessage, setSettingsMessage] = useState('');

  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Auth state initialization
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('jobinstant-token');
      const userData = localStorage.getItem('jobinstant-user');
      
      if (token && userData) {
        setIsAuthenticated(true);
        setUser(JSON.parse(userData));
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  const logout = () => {
    localStorage.removeItem('jobinstant-token');
    localStorage.removeItem('jobinstant-user');
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('Dashboard');
  };

  // Fetch applications from backend
  async function fetchApplications() {
    try {
      setLoading(true);
      setError('');

      const data = await getApplications();

      setApplications(
        Array.isArray(data) ? data : data.applications || []
      );
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Unable to load applications. Check backend connection.');
    } finally {
      setLoading(false);
    }
  }

  // Initial data loading
  useEffect(() => {
    let active = true;

    async function loadInitialApplications() {
      try {
        const data = await fetchApplications();

        if (active) {
          setApplications(
            Array.isArray(data) ? data : data.applications || []
          );
          setError('');
        }
      } catch (err) {
        console.error('Initial fetch error:', err);

        if (active) {
          setError(
            'Unable to load applications. Check backend connection.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInitialApplications();

    return () => {
      active = false;
    };
  }, []);

  // Statistics
  const total = applications.length;

  const applied = applications.filter(
    job => job.status === 'Applied'
  ).length;

  const interviews = applications.filter(
    job => job.status === 'Interview'
  ).length;

  const offers = applications.filter(
    job => job.status === 'Offer'
  ).length;

  const rejected = applications.filter(
    job => job.status === 'Rejected'
  ).length;

  const accepted = applications.filter(
    job => job.status === 'Accepted'
  ).length;

  const withdrawn = applications.filter(
    job => job.status === 'Withdrawn'
  ).length;

  // Search and filter
  const filteredApplications = applications.filter(job => {
    const searchText = [
      job.company,
      job.role,
      job.location,
    ]
      .join(' ')
      .toLowerCase();

    const matchesSearch = searchText.includes(
      search.toLowerCase()
    );

    const matchesStatus =
      statusFilter === 'All' || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Recent applications
  const recentApplications = [...applications]
    .sort(
      (a, b) =>
        new Date(b.appliedDate || 0) -
        new Date(a.appliedDate || 0)
    )
    .slice(0, 5);

  // Open add modal
  function openAddModal() {
    setEditingId(null);
    setFormData({
      ...initialForm,
      appliedDate: new Date().toISOString().slice(0, 10),
    });
    setFormError('');
    setShowModal(true);
  }

  // Open edit modal
  function openEditModal(job) {
    setEditingId(job._id);

    setFormData({
      company: job.company || '',
      role: job.role || '',
      location: job.location || '',
      appliedDate: job.appliedDate
        ? new Date(job.appliedDate).toISOString().slice(0, 10)
        : '',
      jobLink: job.jobLink || '',
      status: job.status || 'Applied',
      notes: job.notes || '',
    });

    setFormError('');
    setShowModal(true);
  }

  // Handle form input
  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value,
    }));
  }

  // Add or update application
  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      setFormError('Company name and job role are required.');
      return;
    }

    try {
      setSaving(true);
      setFormError('');

      if (editingId) {
        await updateApplication(editingId, formData);
      } else {
        await addApplication(formData);
      }

      setShowModal(false);
      setEditingId(null);
      setFormData(initialForm);

      await fetchApplications();
    } catch (err) {
      console.error('Save error:', err);
      setFormError(
        err.response?.data?.message || 'Unable to save application.'
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete application
  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);

      setApplications(previous =>
        previous.filter(job => job._id !== id)
      );
    } catch (err) {
      console.error('Delete error:', err);
      alert('Unable to delete application.');
    }
  }

  // Update status
  async function handleStatusChange(id, status) {
    const job = applications.find(item => item._id === id);

    if (!job) return;

    try {
      await updateApplication(id, {
        ...job,
        status,
      });

      setApplications(previous =>
        previous.map(item =>
          item._id === id
            ? { ...item, status }
            : item
        )
      );
    } catch (err) {
      console.error('Status update error:', err);
      alert('Unable to update status.');
    }
  }

  // Format date
  function formatDate(date) {
    if (!date) return '—';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return '—';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  // Save settings
  function handleSaveSettings() {
    localStorage.setItem('jobinstant-name', profileName);
    localStorage.setItem('jobinstant-email', email);

    localStorage.setItem(
      'jobinstant-notifications',
      String(notifications)
    );

    localStorage.setItem(
      'jobinstant-reminders',
      String(reminders)
    );

    setSettingsMessage('Settings saved successfully!');

    window.setTimeout(() => {
      setSettingsMessage('');
    }, 3000);
  }

  // Applications table
  function renderTable(jobs) {
    if (jobs.length === 0) {
      return (
        <div className="empty-state">
          <h3>No applications found</h3>
          <p>Add a new application to get started.</p>
          <button className="primary-btn" onClick={openAddModal}>
            + Add Application
          </button>
        </div>
      );
    }

    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Location</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map(job => (
              <tr key={job._id}>
                <td>
                  <strong>{job.company}</strong>
                </td>

                <td>{job.role}</td>
                <td>{job.location || '—'}</td>
                <td>{formatDate(job.appliedDate)}</td>

                <td>
                  <select
                    className="status-select"
                    value={job.status || 'Applied'}
                    onChange={event =>
                      handleStatusChange(
                        job._id,
                        event.target.value
                      )
                    }
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-button"
                      onClick={() => openEditModal(job)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Dashboard page
  function renderDashboard() {
    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Track your job applications and progress.</p>
          </div>

          <button className="primary-btn" onClick={openAddModal}>
            + Add Application
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{total}</h2>
            <span>All applications</span>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{applied}</h2>
            <span>Applications submitted</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviews}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>{offers}</h2>
            <span>Offers received</span>
          </div>
        </div>

        <div className="section-heading">
          <h2>Recent Applications</h2>

          <button
            className="text-btn"
            onClick={() => setCurrentPage('Applications')}
          >
            View All →
          </button>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          renderTable(recentApplications)
        )}
      </>
    );
  }

  // Applications page
  function renderApplications() {
    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Applications</h1>
            <p>Manage all your job applications.</p>
          </div>

          <button className="primary-btn" onClick={openAddModal}>
            + Add Application
          </button>
        </div>

        <div className="application-toolbar">
          <input
            className="search-input"
            type="text"
            placeholder="Search company, role or location..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <select
            className="filter-select"
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>

            {STATUSES.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <span>{filteredApplications.length} results</span>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          renderTable(filteredApplications)
        )}
      </>
    );
  }

  // Analytics page
  function renderAnalytics() {
    const analytics = [
      { name: 'Applied', value: applied },
      { name: 'Interview', value: interviews },
      { name: 'Offer', value: offers },
      { name: 'Rejected', value: rejected },
      { name: 'Accepted', value: accepted },
      { name: 'Withdrawn', value: withdrawn },
    ];

    const maxValue = Math.max(
      ...analytics.map(item => item.value),
      1
    );

    const responseRate = total
      ? Math.round(
        ((interviews + offers + accepted) / total) * 100
      )
      : 0;

    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Analytics</h1>
            <p>Understand your job application progress.</p>
          </div>

          <button
            className="secondary-btn"
            onClick={fetchApplications}
          >
            ↻ Refresh
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{total}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviews}</h2>
          </div>

          <div className="stat-card">
            <p>Offers Received</p>
            <h2>{offers}</h2>
          </div>

          <div className="stat-card">
            <p>Response Rate</p>
            <h2>{responseRate}%</h2>
          </div>
        </div>

        <div className="analytics-card">
          <h2>Application Status Overview</h2>
          <p className="analytics-subtitle">
            Distribution of applications by status.
          </p>

          {analytics.map(item => (
            <div className="analytics-row" key={item.name}>
              <div className="analytics-label">
                <span>{item.name}</span>
                <strong>{item.value}</strong>
              </div>

              <div className="analytics-track">
                <div
                  className="analytics-bar"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="analytics-card">
          <h2>Application Summary</h2>

          <div className="summary-grid">
            <div>
              <span>Rejected</span>
              <strong>{rejected}</strong>
            </div>

            <div>
              <span>Accepted</span>
              <strong>{accepted}</strong>
            </div>

            <div>
              <span>Withdrawn</span>
              <strong>{withdrawn}</strong>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Settings page
  function renderSettings() {
    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Settings</h1>
            <p>Manage your profile and preferences.</p>
          </div>
        </div>

        <div className="settings-card">
          <h2>Profile Information</h2>
          <p>Update your profile details.</p>

          <label>Display Name</label>

          <input
            type="text"
            value={profileName}
            onChange={event => setProfileName(event.target.value)}
            placeholder="Enter your name"
          />

          <label>Email Address</label>

          <input
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            placeholder="Enter your email"
          />

        </div>

        <div className="settings-card">
          <h2>Preferences</h2>

          <div className="setting-option">
            <div>
              <strong>Notifications</strong>
              <p>Save your notification preference.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={event =>
                setNotifications(event.target.checked)
              }
            />

          </div>

          <div className="setting-option">
            <div>
              <strong>Application Reminders</strong>
              <p>Save your reminder preference.</p>
            </div>

            <input
              type="checkbox"
              checked={reminders}
              onChange={event =>
                setReminders(event.target.checked)
              }
            />
          </div>
        </div>

        <div className="settings-actions">
          <button
            className="primary-btn"
            onClick={handleSaveSettings}
          >
            Save Settings
          </button>

          {settingsMessage && (
            <p className="success-message">{settingsMessage}</p>
          )}
        </div>
      </>
    );
  }

  // Protected route logic
  const requireAuth = (children) => isAuthenticated ? children : <LoginPage />;
  const requireNoAuth = (children) => !isAuthenticated ? children : null;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <h2>JobInstant</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="navigation">
          {requireNoAuth(
            <>
              {[
                { name: 'Dashboard', icon: '▦' },
                { name: 'Applications', icon: '▤' },
                { name: 'Analytics', icon: '◫' },
                { name: 'Settings', icon: '⚙' },
              ].map(item => (
                <button
                  key={item.name}
                  className={`nav-link ${
                    currentPage === item.name ? 'active' : ''
                  }`}
                  onClick={() => setCurrentPage(item.name)}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </button>
              ))}
            </>
          )}
          
          {requireAuth(
            <>
              <div className="sidebar-bottom">
                <div className="profile-avatar">
                  {profileName.trim().charAt(0).toUpperCase() || 'U'}
                </div>

                <div>
                  <strong>{profileName || 'My Profile'}</strong>
                  <p>Job Seeker</p>
                </div>
                
                <button 
                  className="primary-btn" 
                  onClick={logout}
                  style={{ 
                    marginTop: '15px',
                    width: '100%', 
                    background: 'linear-gradient(110deg, var(--purple), var(--pink))',
                    color: 'white',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span>Workspace</span>
            <p>{currentPage}</p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchApplications}
            title="Refresh applications"
          >
            ↻
          </button>
        </header>

        <section className="page-content">
          {currentPage === 'Dashboard' && renderDashboard()}
          {currentPage === 'Applications' && renderApplications()}
          {currentPage === 'Analytics' && renderAnalytics()}
          {currentPage === 'Settings' && renderSettings()}
        </section>
      </main>

      {/* Add / Edit Modal */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={event => {
            if (event.target === event.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>
                  {editingId ? 'Edit Application' : 'Add Application'}
                </h2>
                <p>Enter job application details.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company name"
                    required
                  />

                </div>

                <div className="form-group">
                  <label>Job Role *</label>
                  <input
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="Job role"
                    required
                  />

                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Location"
                  />

                </div>

                <div className="form-group">
                  <label>Applied Date</label>
                  <input
                    type="date"
                    name="appliedDate"
                    value={formData.appliedDate}
                    onChange={handleInputChange}
                  />

                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Job Link</label>
                  <input
                    type="url"
                    name="jobLink"
                    value={formData.jobLink}
                    onChange={handleInputChange}
                    placeholder="https://..."
                  />
                </div>

              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Additional notes..."
                />
              </div>

              {formError && (
                <p className="error-message">{formError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Application'
                      : 'Save Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;