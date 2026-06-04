import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Building2, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Hash,
  DollarSign,
  Calendar,
  FileText,
  BarChart3,
  TrendingUp,
  Award,
  Info,
  Edit,
  Download,
  Share2,
  Eye,
  Star} from 'lucide-react';
import { FaRupeeSign } from 'react-icons/fa6';

// Sample comprehensive cooperative data
const cooperativeData = {
  id: 1,
  sNo: 1,
  name: "Himalayan Savings & Credit Cooperative",
  code: "HSC001",
  phone: "01-4567890",
  email: "info@himalayancoop.com",
  district: "Kathmandu",
  localLevel: "Kathmandu Metropolitan City",
  address: "Thamel, Ward 26",
  members: { male: 120, female: 180, others: 2, total: 302 },
  totalShare: 2500000,
  establishedDate: "2015-05-15",
  registrationNumber: "REG/2015/HSC001",
  website: "www.himalayancoop.com",
  chairman: "Ram Bahadur Thapa",
  manager: "Sita Kumari Sharma",
  status: "Active",
  category: "Savings & Credit",
  license: "Class 'A' License",
  panNumber: "301234567",
  vatNumber: "601234567",
  
  financialInfo: {
    totalshare: 15000000,
    totalshareamount: 1500000,
  },
  
};

function CooperativeDetail() {
  const [activeTab, setActiveTab] = useState('overview');
  const [cooperative] = useState(cooperativeData);

  const handleBack = () => {
    console.log('Navigate back to cooperatives list');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const StatCard = ({ icon: Icon, title, value, color, bgColor }) => (
    <div className={`${bgColor} p-6 rounded-xl shadow-lg border-l-4 ${color} transform hover:scale-105 transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <Icon className={`h-8 w-8 ${color.replace('border-', 'text-')}`} />
      </div>
    </div>
  );

  const TabButton = ({ id, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`px-6 py-3 font-medium rounded-lg transition-all duration-200 ${
        isActive
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-white text-gray-600 hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );

  if (!cooperative) {
    return (
      <div className="min-h-screen bg-[#022B69] flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <div className="text-red-500 mb-4">
            <Building2 className="h-16 w-16 mx-auto" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cooperative Not Found</h2>
          <p className="text-gray-600 mb-6">The cooperative you're looking for doesn't exist or has been removed.</p>
         
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 mt-4">
      
      <div className="bg-[#022B69] text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <div className="bg-white/20 p-3 rounded-full mr-4">
                  <Building2 className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{cooperative.name}</h1>
                  <div className="flex items-center space-x-4 text-blue-100">
                    <span className="flex items-center">
                      <Hash className="h-4 w-4 mr-1" />
                      {cooperative.code}
                    </span>
                    <span className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      {cooperative.status}
                    </span>
                    <span className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {cooperative.category}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-blue-100 text-lg mb-6">
                Established in {new Date(cooperative.establishedDate).getFullYear()} • 
                Serving {cooperative.members.total} members • 
                {cooperative.district} District
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mt-6 lg:mt-0">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{formatCurrency(cooperative.totalShare)}</div>
                <div className="text-blue-100">Total Share Capital</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-16 mb-8">
          <StatCard
            icon={Users}
            title="Total Members"
            value={cooperative.members.total.toLocaleString()}
            color="border-blue-500"
            bgColor="bg-white"
          />
          <StatCard
            icon={FaRupeeSign}
            title="Total Share"
            value={formatCurrency(cooperative.financialInfo.totalshare)}
            color="border-green-500"
            bgColor="bg-white"
          />
          <StatCard
            icon={FaRupeeSign}
            title="Share Amount"
            value={formatCurrency(cooperative.financialInfo.totalshareamount)}
            color="border-purple-500"
            bgColor="bg-white"
          />
          <StatCard
            icon={BarChart3}
            title="Active Status"
            value={cooperative.status}
            color="border-orange-500"
            bgColor="bg-white"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-2 mb-6">
            <TabButton
              id="overview"
              label="Overview"
              isActive={activeTab === 'overview'}
              onClick={setActiveTab}
            />
            
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Basic Information */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Info className="h-5 w-5 mr-2 text-blue-600" />
                    Basic Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 text-gray-500 mr-3" />
                      <span className="text-gray-600">Phone:</span>
                      <span className="ml-2 font-medium">{cooperative.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 text-gray-500 mr-3" />
                      <span className="text-gray-600">Email:</span>
                      <span className="ml-2 font-medium text-blue-600">{cooperative.email}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-gray-500 mr-3" />
                      <span className="text-gray-600">Address:</span>
                      <span className="ml-2 font-medium">{cooperative.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-3" />
                      <span className="text-gray-600">Established:</span>
                      <span className="ml-2 font-medium">{new Date(cooperative.establishedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center">
                      <FileText className="h-4 w-4 text-gray-500 mr-3" />
                      <span className="text-gray-600">Registration:</span>
                      <span className="ml-2 font-medium">{cooperative.registrationNumber}</span>
                    </div>
                  </div>
                </div>

                {/* Management */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-blue-600" />
                    Management Team
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center p-3 bg-white rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-blue-600 font-semibold">C</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{cooperative.chairman}</div>
                        <div className="text-sm text-gray-600">Chairman</div>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-white rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-green-600 font-semibold">M</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{cooperative.manager}</div>
                        <div className="text-sm text-gray-600">Manager</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Member Statistics */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Member Statistics
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">{cooperative.members.male}</div>
                    <div className="text-sm text-gray-600">Male Members</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-pink-600">{cooperative.members.female}</div>
                    <div className="text-sm text-gray-600">Female Members</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">{cooperative.members.others}</div>
                    <div className="text-sm text-gray-600">Others</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{cooperative.members.total}</div>
                    <div className="text-sm text-gray-600">Total Members</div>
                  </div>
                </div>
              </div>

              {/* Financial Information */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FaRupeeSign className="h-5 w-5 mr-2 text-blue-600" />
                  Financial Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(cooperative.financialInfo.totalshare)}</div>
                    <div className="text-sm text-gray-600">Total Share</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(cooperative.financialInfo.totalshareamount)}</div>
                    <div className="text-sm text-gray-600">Share Amount</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">{formatCurrency(cooperative.totalShare)}</div>
                    <div className="text-sm text-gray-600">Total Share Capital</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CooperativeDetail;