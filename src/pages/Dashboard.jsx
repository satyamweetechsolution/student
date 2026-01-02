import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-semibold text-gray-800">
          Welcome to Scolage Student Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Start building your application here
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
