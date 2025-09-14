import React, { useState } from 'react';
import { Copy, Check, Shield, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const BlockchainIdModal = ({ blockchainId, onContinue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(blockchainId);
      setCopied(true);
      toast.success('Blockchain ID copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        <div className="text-center">
          {/* Success Icon */}
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-green-600" size={32} />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Account Created Successfully!
          </h2>
          
          <p className="text-gray-600 mb-6">
            Your blockchain identity has been generated and is now linked to your account.
          </p>

          {/* Blockchain ID Display */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="text-sm text-gray-600 mb-2">Your Blockchain ID:</div>
            <div className="flex items-center justify-between bg-white rounded-lg p-3 border">
              <div className="flex items-center space-x-2">
                <code className="font-mono text-sm text-gray-800">
                  {formatAddress(blockchainId)}
                </code>
                <button
                  onClick={handleCopy}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Copy full address"
                >
                  {copied ? (
                    <Check className="text-green-600" size={16} />
                  ) : (
                    <Copy className="text-gray-400" size={16} />
                  )}
                </button>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(blockchainId);
                  toast.success('Full address copied!');
                }}
                className="text-xs text-medical-green hover:text-medical-green-dark"
              >
                Copy Full
              </button>
            </div>
          </div>

          {/* Full Address (Collapsible) */}
          <details className="mb-6">
            <summary className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">
              View full blockchain address
            </summary>
            <div className="mt-2 p-3 bg-gray-50 rounded-lg">
              <code className="text-xs text-gray-700 break-all">
                {blockchainId}
              </code>
            </div>
          </details>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-2">
              <ExternalLink className="text-blue-600 mt-0.5" size={16} />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">What is a Blockchain ID?</p>
                <p className="text-blue-700">
                  This unique identifier ensures your medical records are cryptographically secured 
                  and tamper-proof. It's your digital identity on the MediChain network.
                </p>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={onContinue}
            className="w-full bg-medical-green hover:bg-medical-green-dark text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlockchainIdModal;
