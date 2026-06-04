import React, { useState, useEffect } from 'react';
import { 
  X, Check, FileText, Image, Eye, CheckCircle, XCircle, Clock, AlertCircle 
} from 'lucide-react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuthSelectors } from '../../store/auth-store'; // ✅ Adjust path if needed

// Main Cooperative Verification Component
const CooperativeVerification = ({ cooperative, onStatusUpdate }) => {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [confirmationAction, setConfirmationAction] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'unverified': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'unverified': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const handleVerificationAction = (action) => {
    setConfirmationAction(action);
    setShowConfirmationModal(true);
  };

  const handleConfirmAction = () => {
    if (confirmationAction && cooperative) {
      const newStatus = confirmationAction === 'verify' ? 'verified' : 'unverified';
      onStatusUpdate(cooperative.id, newStatus);
      alert(`Cooperative "${cooperative.name}" has been ${confirmationAction === 'verify' ? 'verified' : 'rejected'}!`);
    }
    setShowConfirmationModal(false);
    setConfirmationAction(null);
  };

  const handleCancelAction = () => {
    setShowConfirmationModal(false);
    setConfirmationAction(null);
  };

  const handleDocumentClick = (document) => setSelectedDocument(document);
  const closeDocumentModal = () => setSelectedDocument(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-lg text-[#022B69] text-center">Review and verify cooperative details</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3"> {/* Fixed max-w */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Side - Cooperative Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              {/* Header */}
              <div className="p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-900">{cooperative.name}</h2>
                <p className="text-sm text-gray-600 mt-1">Registration Number: {cooperative.registrationNumber}</p>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(cooperative.status)}`}>
                    {getStatusIcon(cooperative.status)}
                    <span className="ml-1 capitalize">{cooperative.status}</span>
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <InfoSection title="Basic Information">
                  <InfoItem label="District" value={cooperative.district || 'N/A'} />
                  <InfoItem label="Members" value={cooperative.members} />
                  <InfoItem label="Address" value={cooperative.address} />
                  <InfoItem label="Registered Year" value={cooperative.registeredFiscalYear || 'N/A'} />
                </InfoSection>

                {/* Contact Info */}
                <InfoSection title="Contact Information">
                  <InfoItem label="Phone" value={cooperative.contact} />
                  <InfoItem label="Email" value={cooperative.email} />
                </InfoSection>

                {/* Share Details */}
                <InfoSection title="Share Details">
                  <InfoItem label="Total Share" value={cooperative.totalShare || 'N/A'} />
                  <InfoItem label="Total Share Amount" value={cooperative.totalShareAmount || 'N/A'} />
                </InfoSection>
              </div>
            </div>
          </div>

          {/* Right Side - Documents + Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Documents */}
            <DocumentsSection documents={cooperative.documents} onDocumentClick={handleDocumentClick} />

            {/* Verification Actions */}
            <VerificationActions 
              cooperative={cooperative} 
              onAction={handleVerificationAction} 
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedDocument && <DocumentModal document={selectedDocument} onClose={closeDocumentModal} />}
      {showConfirmationModal && 
        <ConfirmationModal 
          cooperative={cooperative} 
          action={confirmationAction} 
          onConfirm={handleConfirmAction} 
          onCancel={handleCancelAction} 
        />}
    </div>
  );
};

// Reusable sub-components (keep as-is)
const InfoSection = ({ title, children }) => (
  <div>
    <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
  </div>
);

const InfoItem = ({ label, value }) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <p className="text-sm text-gray-900">{value}</p>
  </div>
);

const DocumentsSection = ({ documents, onDocumentClick }) => (
  <div className="bg-white rounded-lg shadow">
    <div className="p-6 border-b">
      <h3 className="text-lg font-medium text-gray-900">Documents</h3>
      <p className="text-sm text-gray-600 mt-1">Click to view documents</p>
    </div>
    <div className="p-6 space-y-3">
      {documents.length > 0 ? (
        documents.map(doc => (
          <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => onDocumentClick(doc)}>
            <div className="flex items-center">
              {doc.type === 'image' ? <Image className="w-5 h-5 text-blue-500 mr-3" /> : <FileText className="w-5 h-5 text-red-500 mr-3" />}
              <div>
                <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                <span className="text-xs text-gray-500 uppercase">{doc.type}</span>
              </div>
            </div>
            <Eye className="w-4 h-4 text-gray-400" />
          </div>
        ))
      ) : (
        <p className="text-sm text-gray-500">No documents available.</p>
      )}
    </div>
  </div>
);

const VerificationActions = ({ cooperative, onAction }) => (
  <div className="bg-white rounded-lg shadow">
    <div className="p-6 border-b">
      <h3 className="text-lg font-medium text-gray-900">Verification Actions</h3>
    </div>
    <div className="p-6">
      {cooperative.status === 'verified' ? (
        <div className="text-center py-4">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600">This cooperative has been verified</p>
        </div>
      ) : (
        <div className="space-y-4">
          <button onClick={() => onAction('verify')} className="w-full inline-flex items-center justify-center px-4 py-2 bg-[#022B69] text-white rounded-md shadow-sm text-sm font-medium">
            <Check className="w-4 h-4 mr-2" /> Verify Cooperative
          </button>
          <button onClick={() => onAction('unverify')} className="w-full inline-flex items-center justify-center px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md shadow-sm text-sm font-medium hover:bg-gray-50">
            <X className="w-4 h-4 mr-2" /> Reject Application
          </button>
        </div>
      )}
    </div>
  </div>
);

const DocumentModal = ({ document, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="text-lg font-medium">{document.name}</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
      </div>
      {/* Optional: Add image/PDF viewer if you have URLs */}
      <div className="p-4 text-center text-gray-500">Document preview not implemented</div>
    </div>
  </div>
);

const ConfirmationModal = ({ cooperative, action, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
      <div className="flex items-center mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${action === 'verify' ? 'bg-green-100' : 'bg-red-100'}`}>
          {action === 'verify' ? <Check className="w-6 h-6 text-[#022B69]" /> : <X className="w-6 h-6 text-red-600" />}
        </div>
        <div>
          <h3 className="text-lg font-medium">{action === 'verify' ? 'Verify Cooperative' : 'Reject Application'}</h3>
          <p className="text-sm text-gray-600">{cooperative.name}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        Are you sure you want to {action === 'verify' ? 'verify' : 'reject'} this cooperative application?
      </p>
      <div className="flex justify-end space-x-3">
        <button onClick={onCancel} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Cancel</button>
        <button onClick={onConfirm} className={`px-4 py-2 rounded-md text-sm font-medium text-white ${action === 'verify' ? 'bg-[#022B69] hover:bg-[#022B69]' : 'bg-red-600 hover:bg-red-700'}`}>
          {action === 'verify' ? 'Verify' : 'Reject'}
        </button>
      </div>
    </div>
  </div>
);

// ✅ Wrapper Component with Auth Token
const CooperativeVerificationPage = () => {
  const { id } = useParams();
  const [cooperative, setCooperative] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Get token from Zustand store
  const token = useAuthSelectors.token();

  useEffect(() => {
    const fetchCooperative = async () => {
      if (!token || !id) {
        alert('Authentication required or missing ID.');
        setLoading(false);
        return;
      }

      try {
        // ✅ Add Authorization header
        const res = await axios.get(`https://localhost:7120/api/DashboardReport/financial-coop/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.data) {
          setCooperative({
            id: res.data.id,
            name: res.data.coopName,
            registrationNumber: res.data.code,
            status: (res.data.status || 'pending').toLowerCase(),
            registeredFiscalYear: res.data.registeredFiscalYear,
            district: res.data.district,
            members: (res.data.male || 0) + (res.data.female || 0) + (res.data.others || 0),
            contact: res.data.phone,
            email: res.data.email,
            documents: [], // You can enhance this later if API provides doc URLs
            totalShare: res.data.totalShare,
            totalShareAmount: res.data.totalShareAmount,
            address: res.data.address
          });
        }
      } catch (error) {
        console.error('Failed to fetch cooperative:', error);
        alert('Failed to load cooperative details. You may not have permission.');
      } finally {
        setLoading(false);
      }
    };

    fetchCooperative();
  }, [id, token]); // ✅ Re-run if token or ID changes

  const handleStatusUpdate = (id, newStatus) => {
    setCooperative(prev => ({ ...prev, status: newStatus }));
  };

  if (loading) return <p className="text-center mt-10">Loading cooperative details...</p>;
  if (!cooperative) return <p className="text-center mt-10 text-red-500">No cooperative data found.</p>;

  return <CooperativeVerification cooperative={cooperative} onStatusUpdate={handleStatusUpdate} />;
};

export default CooperativeVerificationPage;