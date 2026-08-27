import React from 'react';
import { Navigate } from 'react-router-dom';

export const LicenceDetails: React.FC = () => {
  return <Navigate to="/track-status?tab=licence" replace />;
};
