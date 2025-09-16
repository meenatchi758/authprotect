// App.js
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';

import withAuthProtection from './hoc/withAuthProtection';
import './styles.css'; // optional

const ProtectedDashboard = withAuthProtection(Dashboard);

const App = () => {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  const toggleLogin = () => {
    const newStatus = !loggedIn;
    localStorage.setItem('isLoggedIn', newStatus);
    setLoggedIn(newStatus);
  };

  return (
    <div className="app-container">
      <h1>Authentication Protected Page</h1>
      <button onClick={toggleLogin}>
        {loggedIn ? 'Logout' : 'Login'}
      </button>
      <hr />
      <ProtectedDashboard />
    </div>
  );
};

export default App;
