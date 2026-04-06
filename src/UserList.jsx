import { useState, useEffect, useMemo } from 'react';

// Simple Search Icon
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

// Simple Email Icon
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2-2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

// Simple Company Icon
const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

function UserList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch user directory');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const handleViewProfile = (user) => {
    alert(`Viewing Profile: ${user.name}\nUsername: ${user.username}\nWebsite: ${user.website}`);
  };

  if (error) {
    return (
      <div className="error-state">
        <div className="error-icon">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="reset-btn">Try Again</button>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <header className="header">
        <h1 className="title">User Directory</h1>
        <p className="subtitle">Manage and explore your team members effortlessly</p>
      </header>

      <div className="controls-container">
        <div className="search-bar-container">
          <div className="search-input-wrapper">
            <span className="search-icon"><SearchIcon /></span>
            <input 
              type="text" 
              placeholder="Search users by name..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <button 
            onClick={() => setSearchTerm('')} 
            className={`clear-btn ${searchTerm ? 'visible' : ''}`}
          >
            Clear Filter
          </button>
        </div>
        <p className="results-info">
          {isLoading ? 'Fetching records...' : `Showing ${filteredUsers.length} active users`}
        </p>
      </div>

      {isLoading ? (
        <div className="loader-container">
          <div className="pulse-loader"></div>
          <p>Syncing directory...</p>
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user, index) => (
            <div 
              key={user.id} 
              className="user-card" 
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="card-header">
                <div className="avatar">
                  {getInitials(user.name)}
                </div>
                <div className="user-meta">
                  <h2 className="user-name">{user.name}</h2>
                  <span className="username">@{user.username.toLowerCase()}</span>
                </div>
              </div>
              
              <div className="card-body">
                <div className="info-item">
                  <span className="info-icon"><MailIcon /></span>
                  <div className="info-content">
                    <label>Email</label>
                    <a href={`mailto:${user.email}`} className="info-value">{user.email}</a>
                  </div>
                </div>
                
                <div className="info-item">
                  <span className="info-icon"><BriefcaseIcon /></span>
                  <div className="info-content">
                    <label>Company</label>
                    <span className="info-value">{user.company.name}</span>
                  </div>
                </div>
              </div>
              
              <div className="card-footer">
                <button onClick={() => handleViewProfile(user)} className="view-profile-btn">View Profile</button>
              </div>
            </div>
          ))}
          
          {filteredUsers.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No users found</h3>
              <p>We couldn't find any results matching "{searchTerm}". Try a different spelling or name.</p>
              <button onClick={() => setSearchTerm('')} className="reset-btn">Reset Search</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default UserList;
