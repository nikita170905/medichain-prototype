import React, { useState } from 'react';
import { Users, Search, Filter, Download, Shield, Eye, Copy, Check } from 'lucide-react';
import { truncateAddress, formatDate } from '../../utils/mockBlockchain';
import toast from 'react-hot-toast';

const PatientList = ({ patients, onViewPatient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterStatus, setFilterStatus] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || patient.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const sortedPatients = [...filteredPatients].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'date':
        return new Date(a.admissionDate) - new Date(b.admissionDate);
      case 'age':
        return a.age - b.age;
      default:
        return 0;
    }
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Users className="text-medical-green" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Patient List (Blockchain Verified)</h3>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-green focus:border-transparent w-64"
              aria-label="Search patients"
            />
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-green focus:border-transparent"
            aria-label="Sort by"
          >
            <option value="name">Sort by Name</option>
            <option value="date">Sort by Date</option>
            <option value="age">Sort by Age</option>
          </select>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-green focus:border-transparent"
            aria-label="Filter by status"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="discharged">Discharged</option>
          </select>
          
          <button 
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors duration-200"
            aria-label="Export data"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-600">
                <input type="checkbox" className="rounded border-gray-300" aria-label="Select all" />
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Patient Name</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Blockchain ID</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Admission Date</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Age</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Diagnosis</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedPatients.map((patient) => (
              <tr key={patient.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-medical-green rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{patient.name}</div>
                      <div className="text-sm text-gray-500">ID: {patient.patientId}</div>
                    </div>
                    {patient.verified && (
                      <div className="flex items-center space-x-1">
                        <Shield className="text-green-500" size={16} />
                        <span className="text-xs text-green-600 font-medium">Verified</span>
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <code className="text-sm text-gray-600 font-mono">
                      {truncateAddress(patient.blockchainId)}
                    </code>
                    <button
                      onClick={() => handleCopy(patient.blockchainId, patient.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Copy blockchain ID"
                    >
                      {copiedId === patient.id ? (
                        <Check className="text-green-600" size={14} />
                      ) : (
                        <Copy className="text-gray-400" size={14} />
                      )}
                    </button>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600">{formatDate(patient.admissionDate)}</td>
                <td className="py-4 px-4 text-gray-600">{patient.age}</td>
                <td className="py-4 px-4 text-gray-600">{patient.diagnosis}</td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    patient.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <div className={`w-2 h-2 rounded-full mr-1 ${
                      patient.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></div>
                    {patient.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <button
                    onClick={() => onViewPatient(patient)}
                    className="flex items-center space-x-1 px-3 py-1 bg-medical-green hover:bg-medical-green-dark text-white rounded-lg text-sm transition-colors duration-200"
                    aria-label={`View details for ${patient.name}`}
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>Showing {sortedPatients.length} of {patients.length} patients</span>
        <div className="flex items-center space-x-2">
          <span>Rows per page:</span>
          <select className="px-2 py-1 border border-gray-300 rounded text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PatientList;
