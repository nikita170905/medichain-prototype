import React, { useState } from 'react';
import { X, Copy, Check, Download, Shield, FileText, Calendar, User } from 'lucide-react';
import { truncateAddress, formatDate } from '../../utils/mockBlockchain';
import toast from 'react-hot-toast';

const PatientDetailsModal = ({ patient, isOpen, onClose }) => {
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

  if (!isOpen || !patient) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-medical-green rounded-full flex items-center justify-center">
              <User className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{patient.name}</h2>
              <p className="text-gray-600">Patient ID: {patient.patientId}</p>
            </div>
            {patient.verified && (
              <div className="flex items-center space-x-1 px-3 py-1 bg-green-100 rounded-full">
                <Shield className="text-green-600" size={16} />
                <span className="text-sm text-green-700 font-medium">Verified</span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Patient Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span className="font-medium">{patient.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    patient.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {patient.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Room:</span>
                  <span className="font-medium">#{patient.roomNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Admission:</span>
                  <span className="font-medium">{formatDate(patient.admissionDate)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Blockchain Information</h3>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-600 text-sm">Blockchain ID:</span>
                  <div className="flex items-center space-x-2 mt-1">
                    <code className="text-sm text-gray-800 font-mono bg-gray-100 px-2 py-1 rounded">
                      {truncateAddress(patient.blockchainId)}
                    </code>
                    <button
                      onClick={() => handleCopy(patient.blockchainId, 'blockchain')}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Copy blockchain ID"
                    >
                      {copiedId === 'blockchain' ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-gray-400" size={16} />
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Verification Status:</span>
                  <div className="flex items-center space-x-2 mt-1">
                    <Shield className={patient.verified ? "text-green-500" : "text-gray-400"} size={16} />
                    <span className="text-sm font-medium">
                      {patient.verified ? 'Cryptographically Secured' : 'Pending Verification'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Records */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Medical Records</h3>
            <div className="space-y-3">
              {patient.records.map((record, index) => (
                <div key={record.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="text-medical-green" size={20} />
                      <div>
                        <div className="font-medium text-gray-800">{record.title}</div>
                        <div className="text-sm text-gray-600">
                          {formatDate(record.uploadedAt)} • {record.fileSize} • {record.fileType}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {record.verified && (
                        <div className="flex items-center space-x-1 px-2 py-1 bg-green-100 rounded-full">
                          <Shield className="text-green-600" size={14} />
                          <span className="text-xs text-green-700 font-medium">Verified</span>
                        </div>
                      )}
                      <button
                        onClick={() => handleCopy(record.txHash, record.id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        aria-label="Copy transaction hash"
                      >
                        {copiedId === record.id ? (
                          <Check className="text-green-600" size={14} />
                        ) : (
                          <Copy className="text-gray-400" size={14} />
                        )}
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                        <Download className="text-gray-400" size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500 font-mono">
                    TX: {truncateAddress(record.txHash, 8, 8)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-medical-green hover:bg-medical-green-dark text-white rounded-lg transition-colors duration-200">
            Download All Records
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsModal;
