// /hoc/withAuthProtection.js
import React from 'react';
import { isAuthenticated } from '../auth'; // fake auth check

const withAuthProtection = (WrappedComponent) => {
  return function ProtectedComponent(props) {
    if (!isAuthenticated()) {
      return <h2 style={{ color: 'red' }}>Access Denied</h2>;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthProtection;
