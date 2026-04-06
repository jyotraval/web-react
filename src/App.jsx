import { useState, useEffect, useMemo } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setLoading(false);
      });
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>User Directory</h1>
      </header>

      <div className="controls-container">
        <div className="search-wrapper">
          <input 
            type="text" 
            placeholder="Search by name..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button onClick={() => setSearchQuery('')} className="clear-btn">
            Clear Filter
          </button>
        </div>
        <p className="results-count">Showing {filteredUsers.length} users</p>
      </div>

      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          Loading Directory...
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map(user => (
            <div key={user.id} className="user-card" tabIndex="0">
              <h2 className="user-name">{user.name}</h2>
              <div className="user-details">
                <p>
                  <span className="label">Email:</span> 
                  <span className="value"><a href={`mailto:${user.email}`}>{user.email}</a></span>
                </p>
                <p>
                  <span className="label">Company:</span> 
                  <span className="value">{user.company.name}</span>
                </p>
              </div>
            </div>
          ))}
          {filteredUsers.length === 0 && !loading && (
            <div className="no-results">
              <p>No users found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
