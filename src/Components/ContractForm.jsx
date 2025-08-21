// ContractForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaSave, FaTimes } from 'react-icons/fa';

const ContractForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const editId = queryParams.get('edit');

    const [contract, setContract] = useState({
        contractId: '',
        name: '',
        email: '',
        cropName: '',
        landArea: '',
        location: '',
        duration: '1 year',
        startDate: 'Immediate',
        plantingPeriod: 'July-September',
        price: '',
        description: ''
    });
    const [error, setError] = useState('');

    useEffect(() => {
        if (editId) {
            const fetchContract = async () => {
                try {
                    const response = await fetch(`http://localhost:5000/api/contracts/${editId}`);
                    if (!response.ok) throw new Error('Failed to fetch contract');
                    const data = await response.json();
                    setContract(data);
                } catch (err) {
                    setError(err.message);
                }
            };
            fetchContract();
        }
    }, [editId]);

    const handleChange = (e) => {
        setContract({ ...contract, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error('Authentication token missing');

            const method = editId ? 'PUT' : 'POST';
            const url = editId
                ? `http://localhost:5000/api/contracts/${editId}`
                : 'http://localhost:5000/api/contracts';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(contract)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Operation failed');
            }

            alert(`Contract ${editId ? 'updated' : 'created'} successfully!`);
            navigate('/FarmerDashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen py-8 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-green-800">
                        {editId ? 'Edit Contract' : 'Create New Contract'}
                    </h2>
                    <button
                        onClick={() => navigate('/FarmerDashboard')}
                        className="text-red-600 hover:text-red-800"
                    >
                        <FaTimes size={24} />
                    </button>
                </div>

                {error && <p className="text-red-500 mb-4">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Contract ID */}
                        <div>
                            <label className="block text-gray-700 mb-2">Contract ID*</label>
                            <input
                                type="text"
                                name="contractId"
                                value={contract.contractId}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Name */}
                        <div>
                            <label className="block text-gray-700 mb-2">Name*</label>
                            <input
                                type="text"
                                name="name"
                                value={contract.name}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 mb-2">Email*</label>
                            <input
                                type="email"
                                name="email"
                                value={contract.email}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Crop Name */}
                        <div>
                            <label className="block text-gray-700 mb-2">Crop Name*</label>
                            <input
                                type="text"
                                name="cropName"
                                value={contract.cropName}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Land Area */}
                        <div>
                            <label className="block text-gray-700 mb-2">Land Area (acres)*</label>
                            <input
                                type="number"
                                name="landArea"
                                value={contract.landArea}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-gray-700 mb-2">Location*</label>
                            <input
                                type="text"
                                name="location"
                                value={contract.location}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>

                        {/* Duration */}
                        <div>
                            <label className="block text-gray-700 mb-2">Duration*</label>
                            <select
                                name="duration"
                                value={contract.duration}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            >
                                <option value="1 year">1 year</option>
                                <option value="6 months">6 months</option>
                                <option value="2 years">2 years</option>
                            </select>
                        </div>

                        {/* Start Date */}
                        <div>
                            <label className="block text-gray-700 mb-2">Start Date*</label>
                            <select
                                name="startDate"
                                value={contract.startDate}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            >
                                <option value="Immediate">Immediate</option>
                                <option value="Next month">Next month</option>
                                <option value="Next season">Next season</option>
                            </select>
                        </div>

                        {/* Planting Period */}
                        <div>
                            <label className="block text-gray-700 mb-2">Planting Period*</label>
                            <select
                                name="plantingPeriod"
                                value={contract.plantingPeriod}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            >
                                <option value="July-September">July-September</option>
                                <option value="October-December">October-December</option>
                                <option value="January-March">January-March</option>
                                <option value="April-June">April-June</option>
                            </select>
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-gray-700 mb-2">Price (₹)*</label>
                            <input
                                type="number"
                                name="price"
                                value={contract.price}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-gray-700 mb-2">Additional Description</label>
                        <textarea
                            name="description"
                            value={contract.description}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                            rows="4"
                        />
                    </div>

                    <div className="flex justify-end space-x-4">
                        <button
                            type="button"
                            onClick={() => navigate('/FarmerDashboard')}
                            className="px-6 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
                        >
                            <FaSave />
                            {editId ? 'Update Contract' : 'Save Contract'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContractForm;
