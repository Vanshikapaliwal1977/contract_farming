import React, { useState } from 'react';

const ViewDetails = () => {
  const [status, setStatus] = useState('Pending');
  const [buyerInfo, setBuyerInfo] = useState({
    name: 'John Doe',
    email: 'john@example.com',
  });
  const [contractId] = useState('CNTRCT-2025-001');
  const [message] = useState('Looking to finalize by next week.');

  const handleAction = (newStatus) => {
    setStatus(newStatus);
    alert(`Status changed to: ${newStatus}`);
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg p-6 rounded-2xl border border-gray-300">
      <h2 className="text-2xl font-bold mb-6 text-green-800">Contract View Details</h2>

      <div className="mb-4">
        <span className="font-medium">Status:</span>{' '}
        <span className="text-blue-600">{status}</span>
      </div>

      <div className="mb-2">
        <span className="font-medium">Buyer Name/Email:</span><br />
        <span>{buyerInfo.name} ({buyerInfo.email})</span>
      </div>

      <div className="mb-2">
        <span className="font-medium">Contract ID:</span><br />
        <span>{contractId}</span>
      </div>

      <div className="mb-4">
        <span className="font-medium">Negotiation Message:</span><br />
        <span className="text-gray-700">{message}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button onClick={() => handleAction('Closed')} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600">
          Closed
        </button>
        <button onClick={() => handleAction('Deal')} className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600">
          Deal
        </button>
        <button onClick={() => handleAction('Accepted')} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          Accepted
        </button>
        <button onClick={() => handleAction('Rejected')} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
          Reject
        </button>
      </div>
    </div>
  );
};

export default ViewDetails;
