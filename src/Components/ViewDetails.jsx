import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEdit, FaTrash } from 'react-icons/fa';

const ViewDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [contract, setContract] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('Pending');
    const [buyerInfo, setBuyerInfo] = useState({ name: '', email: '' });
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchContract = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost:5000/api/contracts/${id}`);
                
                if (!response.ok) {
                    throw new Error('Failed to fetch contract');
                }
                
                const data = await response.json();
                setContract(data);
            } catch (err) {
                console.error('Error:', err);
                setError(err.message || 'Failed to load contract');
            } finally {
                setLoading(false);
            }
        };
        
        fetchContract();
    }, [id]);

    const handleStatusChange = (newStatus) => {
        setStatus(newStatus);
        // You would typically send this to your backend here
        console.log(`Status changed to: ${newStatus}`);
    };

    const handleSendMessage = () => {
        // You would typically send this to your backend here
        console.log('Message sent:', message);
        alert('Message sent successfully!');
        setMessage('');
    };

    const handleDelete = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/contracts/${id}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                alert('Contract deleted successfully!');
                navigate('/FarmerDashboard');
            } else {
                throw new Error('Failed to delete contract');
            }
        } catch (err) {
            console.error('Error:', err);
            setError(err.message || 'Error deleting contract');
        }
    };

    if (loading) return (
        <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-600"></div>
            <p>Loading contract details...</p>
        </div>
    );

    if (error) return (
        <div className="text-center py-8 text-red-500">
            <p>Error: {error}</p>
            <button 
                onClick={() => navigate(-1)}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
            >
                Go Back
            </button>
        </div>
    );

    if (!contract) return (
        <div className="text-center py-8">
            <p>No contract data found</p>
            <button 
                onClick={() => navigate(-1)}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
            >
                Go Back
            </button>
        </div>
    );

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto py-8 px-4">
                <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center text-green-800 mb-6 hover:text-green-600"
                >
                    <FaArrowLeft className="mr-2" /> Back to Dashboard
                </button>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-6 bg-green-800 text-white">
                        <h1 className="text-3xl font-bold">{contract.cropName}</h1>
                        <p className="text-lg mt-2">{contract.landArea} acres • {contract.location}</p>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-2xl font-semibold mb-4 text-green-800">Contract Details</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold">Duration:</h3>
                                    <p>{contract.duration}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold">Start Date:</h3>
                                    <p>{contract.startDate}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold">Price:</h3>
                                    <p>₹{contract.price}</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold mb-4 text-green-800">Planting Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold">Planting Period:</h3>
                                    <p>{contract.plantingPeriod}</p>
                                </div>
                                {contract.description && (
                                    <div>
                                        <h3 className="font-semibold">Additional Notes:</h3>
                                        <p>{contract.description}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Negotiation Section - Matching your image */}
                    <div className="p-6 border-t border-gray-200">
                        <h2 className="text-2xl font-semibold mb-4 text-green-800">Negotiation Status</h2>
                        
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-1">Status:</label>
                            <div className="flex items-center">
                                <span className={`px-3 py-1 rounded-full ${
                                    status === 'Pending' ? 'bg-yellow-200 text-yellow-800' : 
                                    status === 'Success' ? 'bg-green-200 text-green-800' : 
                                    'bg-gray-200 text-gray-800'
                                }`}>
                                    {status}
                                </span>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 mb-1">Buyer Name/Email:</label>
                            <input
                                type="text"
                                value={buyerInfo.name}
                                onChange={(e) => setBuyerInfo({...buyerInfo, name: e.target.value})}
                                placeholder="Buyer name"
                                className="w-full p-2 border rounded mb-2"
                            />
                            <input
                                type="email"
                                value={buyerInfo.email}
                                onChange={(e) => setBuyerInfo({...buyerInfo, email: e.target.value})}
                                placeholder="Buyer email"
                                className="w-full p-2 border rounded"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 mb-1">Contract ID:</label>
                            <p className="text-gray-900">{id}</p>
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 mb-1">Negotiation Message:</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your message here..."
                                className="w-full p-2 border rounded"
                                rows="3"
                            />
                            <button
                                onClick={handleSendMessage}
                                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Send Message
                            </button>
                        </div>

                        <div className="flex justify-between">
                            <button 
                                onClick={() => handleStatusChange('Closed')}
                                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                            >
                                Closed
                            </button>
                            <button 
                                onClick={() => handleStatusChange('Deal')}
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                Deal
                            </button>
                            <button 
                                onClick={() => handleStatusChange('Accepted')}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Accepted
                            </button>
                            <button 
                                onClick={() => handleStatusChange('Reject')}
                                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                            >
                                Reject
                            </button>
                        </div>
                    </div>

                    <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-4">
                        <button 
                            onClick={() => navigate(`/CreateContract?edit=${id}`)}
                            className="flex items-center px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                        >
                            <FaEdit className="mr-2" /> Edit
                        </button>
                        <button 
                            onClick={handleDelete}
                            className="flex items-center px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            <FaTrash className="mr-2" /> Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewDetails;