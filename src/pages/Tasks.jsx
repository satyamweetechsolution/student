import React from 'react';
import DashboardLayout from '../components/DashboardLayout';

const Tasks = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="text-gray-600 mt-2">Manage tasks here</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Tasks management content will be added here</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Tasks;
