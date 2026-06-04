// import React, { useState, useEffect } from 'react';
// import { Users, Building2 , TrendingUp, UserCheck, Calendar, ChevronUp } from 'lucide-react';
// import NepalCooperativeTable from '../components/Reports/CooperativeReport';
// import CooperativeListTable from '../components/Reports/CooperativeList';
// import { FaRupeeSign } from 'react-icons/fa6';

// const CooperativeDashboard = () => {
//   const [animatedValues, setAnimatedValues] = useState({
//     cooperatives: 0,
//     members: 0,
//     shares: 0,
//     amount: 0
//   });

//   // Sample data - replace with your actual data
//   const dashboardData = {
//     totalCooperatives: 1247,
//     totalMembers: 45632,
//     maleMembers: 23456,
//     femaleMembers: 21876,
//     otherMembers: 300,
//     totalShares: 892456,
//     totalShareAmount: 156789234,
//     growthRate: 12.5
//   };

//   // Animation effect for counters
//   useEffect(() => {
//     const duration = 2000;
//     const steps = 60;
//     const stepDuration = duration / steps;
    
//     let currentStep = 0;
//     const timer = setInterval(() => {
//       currentStep++;
//       const progress = currentStep / steps;
      
//       setAnimatedValues({
//         cooperatives: Math.floor(dashboardData.totalCooperatives * progress),
//         members: Math.floor(dashboardData.totalMembers * progress),
//         shares: Math.floor(dashboardData.totalShares * progress),
//         amount: Math.floor(dashboardData.totalShareAmount * progress)
//       });
      
//       if (currentStep >= steps) {
//         clearInterval(timer);
//         setAnimatedValues({
//           cooperatives: dashboardData.totalCooperatives,
//           members: dashboardData.totalMembers,
//           shares: dashboardData.totalShares,
//           amount: dashboardData.totalShareAmount
//         });
//       }
//     }, stepDuration);
    
//     return () => clearInterval(timer);
//   }, []);

  

//   const formatNumber = (num) => {
//     return new Intl.NumberFormat('en-US').format(num);
//   };

//   const StatCard = ({ icon: Icon, title, value, subtitle, gradient, iconBg, delay = 0 }) => (
//     <div 
//       className={`relative overflow-hidden rounded-2xl p-6 text-white shadow-xl transform transition-all duration-700 hover:scale-105 ${gradient}`}
//       style={{ animationDelay: `${delay}ms` }}
//     >
//       <div className="relative z-10">
//         <div className="flex items-center justify-between mb-4">
//           <div className={`p-3 rounded-xl ${iconBg} transform transition-transform duration-300 hover:rotate-12`}>
//             <Icon className="h-6 w-6" />
//           </div>
//           <div className="text-right">
//             <div className="text-3xl font-bold tracking-tight">{value}</div>
//             <div className="text-sm opacity-90 font-medium">{title}</div>
//           </div>
//         </div>
//         {subtitle && (
//           <div className="text-sm opacity-80 flex items-center">
//             <ChevronUp className="h-3 w-3 mr-1" />
//             {subtitle}
//           </div>
//         )}
//       </div>
//       <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-10"></div>
//       <div className="absolute bottom-0 left-0 -mb-6 -ml-6 h-32 w-32 rounded-full bg-white opacity-5"></div>
//     </div>
//   );

//   const PieChart = ({ data, size = 200 }) => {
//     const total = data.reduce((sum, item) => sum + item.value, 0);
//     let cumulativePercentage = 0;
    
//     const createPath = (percentage, cumulativePercentage, radius) => {
//       const startAngle = cumulativePercentage * 360;
//       const endAngle = (cumulativePercentage + percentage) * 360;
      
//       const startAngleRad = (startAngle - 90) * (Math.PI / 180);
//       const endAngleRad = (endAngle - 90) * (Math.PI / 180);
      
//       const x1 = Math.cos(startAngleRad) * radius;
//       const y1 = Math.sin(startAngleRad) * radius;
//       const x2 = Math.cos(endAngleRad) * radius;
//       const y2 = Math.sin(endAngleRad) * radius;
      
//       const largeArv = percentage > 0.5 ? 1 : 0;
      
//       return `M 0 0 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArv} 1 ${x2} ${y2} Z`;
//     };

//     return (
//       <div className="flex items-center justify-center">
//         <svg width={size} height={size} className="transform -rotate-90">
//           {data.map((item, index) => {
//             const percentage = item.value / total;
//             const path = createPath(percentage, cumulativePercentage, size / 2 - 20);
//             cumulativePercentage += percentage;
            
//             return (
//               <path
//                 key={index}
//                 d={path}
//                 fill={item.color}
//                 className="transition-all duration-300 hover:opacity-80"
//                 transform={`translate(${size / 2}, ${size / 2})`}
//               />
//             );
//           })}
//           <circle
//             cx={size / 2}
//             cy={size / 2}
//             r={size / 4}
//             fill="white"
//             className="drop-shadow-lg"
//           />
//         </svg>
//       </div>
//     );
//   };

//   const BarChart = ({ data }) => {
//     const maxValue = Math.max(...data.map(item => item.value));
    
//     return (
//       <div className="flex items-end justify-between h-64 px-4">
//         {data.map((item, index) => {
//           const height = (item.value / maxValue) * 200;
//           return (
//             <div key={index} className="flex flex-col items-center group">
//               <div
//                 className="bg-[#022B69] rounded-t-lg transition-all duration-700 shadow-lg group-hover:shadow-xl"
//                 style={{
//                   width: '40px',
//                   height: `${height}px`,
//                   animationDelay: `${index * 100}ms`
//                 }}
//               ></div>
//               <div className="mt-2 text-xs font-medium text-gray-600">{item.month}</div>
//               <div className="text-xs text-gray-500">{formatNumber(item.value)}</div>
//             </div>
//           );
//         })}
//       </div>
//     );
//   };

//   const memberDistribution = [
//     { name: 'Male', value: dashboardData.maleMembers, color: '#022B69' },
//     { name: 'Female', value: dashboardData.femaleMembers, color: '#EC4899' },
//     { name: 'Others', value: dashboardData.otherMembers, color: '#10B981' }
//   ];

//   const yearlyData = [
//     { month: '2073', value: 1180 },
//     { month: '2074', value: 1180 },
//     { month: '2075', value: 1180 },
//     { month: '2076', value: 1195 },
//     { month: '2077', value: 1210 },
//     { month: '2078', value: 1225 },
//     { month: '2079', value: 1235 },
//     { month: '2080', value: 1247 }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
        
//         {/* Main Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <StatCard
//             icon={Building2}
//             title="Total financial Cooperatives"
//             value={formatNumber(animatedValues.cooperatives)}
//             // subtitle={`+${dashboardData.growthRate}% from last month`}
//             gradient="bg-[#022B69] from-blue-600 to-blue-800"
//             iconBg="bg-[#022B69] bg-opacity-30"
//             delay={0}
//           />
          
//           <StatCard
//             icon={Users}
//             title="Total Members in Cooperative"
//             value={formatNumber(animatedValues.members)}
//             subtitle="Active registered members"
//             gradient="bg-gradient-to-br from-purple-600 to-purple-800"
//             iconBg="bg-purple-500 bg-opacity-30"
//             delay={200}
//           />
          
//           <StatCard
//             icon={UserCheck}
//             title="Total Number of Shares"
//             value={formatNumber(animatedValues.shares)}
//             subtitle="Distributed shares"
//             gradient="bg-gradient-to-br from-emerald-600 to-emerald-800"
//             iconBg="bg-emerald-500 bg-opacity-30"
//             delay={400}
//           />
          
//           <StatCard
//             icon={FaRupeeSign }
//             title="Total Share Amount(NRs.)"
//             value={formatNumber(animatedValues.amount)}
//             subtitle="Total share value"
//             gradient="bg-gradient-to-br from-orange-600 to-orange-800"
//             iconBg="bg-orange-500 bg-opacity-30"
//             delay={600}
//           />
//         </div>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* Member Distribution Pie Chart */}
//           <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
//             <div className="flex items-center justify-between mb-6">
//               <h3 className="text-xl font-bold text-gray-900">Member Distribution</h3>
//               <div className="flex items-center text-sm text-gray-500">
//                 <Users className="h-4 w-4 mr-1" />
//                 {formatNumber(dashboardData.totalMembers)} Total
//               </div>
//             </div>
            
//             <div className="flex items-center justify-center mb-6">
//               <PieChart data={memberDistribution} size={280} />
//             </div>
            
//             {/* Legend */}
//             <div className="flex justify-center space-x-6">
//               {memberDistribution.map((item) => (
//                 <div key={item.name} className="flex items-center group cursor-pointer">
//                   <div 
//                     className="w-4 h-4 rounded-full mr-2 group-hover:scale-110 transition-transform duration-200"
//                     style={{ backgroundColor: item.color }}
//                   ></div>
//                   <div className="text-center">
//                     <div className="text-sm font-medium text-gray-700">{item.name}</div>
//                     <div className="text-xs text-gray-500">{formatNumber(item.value)}</div>
//                     <div className="text-xs text-gray-400">
//                       {((item.value / dashboardData.totalMembers) * 100).toFixed(1)}%
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Growth Trend Bar Chart */}
//           <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
//             <div className="flex items-center justify-between mb-6">
//               <h3 className="text-xl font-bold text-gray-900">Last 10 year Cooperative Registration Trend</h3>
              
//             </div>
            
//             <BarChart data={yearlyData} />
//           </div>
//         </div>

//         {/* Detailed Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           {/* Male Members */}
//           <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-[#022B69] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <h4 className="text-lg font-semibold text-gray-900">Male Members</h4>
//                 <p className="text-3xl font-bold text-[#022B69] mt-2">
//                   {formatNumber(dashboardData.maleMembers)}
//                 </p>
//               </div>
//               <div className="bg-blue-100 p-3 rounded-full hover:bg-blue-200 transition-colors duration-200">
//                 <Users className="h-8 w-8 text-[#022B69" />
//               </div>
//             </div>
//             <div className="flex items-center text-sm text-gray-600">
//               <div className="w-full bg-gray-200 rounded-full h-3 mr-3 overflow-hidden">
//                 <div 
//                   className="bg-[#022B69] h-3 rounded-full transition-all duration-1000 ease-out" 
//                   style={{ width: `${(dashboardData.maleMembers / dashboardData.totalMembers) * 100}%` }}
//                 ></div>
//               </div>
//               <span className="font-medium">{((dashboardData.maleMembers / dashboardData.totalMembers) * 100).toFixed(1)}%</span>
//             </div>
//           </div>

//           {/* Female Members */}
//           <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-pink-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <h4 className="text-lg font-semibold text-gray-900">Female Members</h4>
//                 <p className="text-3xl font-bold text-pink-600 mt-2">
//                   {formatNumber(dashboardData.femaleMembers)}
//                 </p>
//               </div>
//               <div className="bg-pink-100 p-3 rounded-full hover:bg-pink-200 transition-colors duration-200">
//                 <Users className="h-8 w-8 text-pink-600" />
//               </div>
//             </div>
//             <div className="flex items-center text-sm text-gray-600">
//               <div className="w-full bg-gray-200 rounded-full h-3 mr-3 overflow-hidden">
//                 <div 
//                   className="bg-gradient-to-r from-pink-500 to-pink-600 h-3 rounded-full transition-all duration-1000 ease-out" 
//                   style={{ width: `${(dashboardData.femaleMembers / dashboardData.totalMembers) * 100}%` }}
//                 ></div>
//               </div>
//               <span className="font-medium">{((dashboardData.femaleMembers / dashboardData.totalMembers) * 100).toFixed(1)}%</span>
//             </div>
//           </div>

//           {/* Other Members */}
//           <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-emerald-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <h4 className="text-lg font-semibold text-gray-900">Other Members</h4>
//                 <p className="text-3xl font-bold text-emerald-600 mt-2">
//                   {formatNumber(dashboardData.otherMembers)}
//                 </p>
//               </div>
//               <div className="bg-emerald-100 p-3 rounded-full hover:bg-emerald-200 transition-colors duration-200">
//                 <Users className="h-8 w-8 text-emerald-600" />
//               </div>
//             </div>
//             <div className="flex items-center text-sm text-gray-600">
//               <div className="w-full bg-gray-200 rounded-full h-3 mr-3 overflow-hidden">
//                 <div 
//                   className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-1000 ease-out" 
//                   style={{ width: `${(dashboardData.otherMembers / dashboardData.totalMembers) * 100}%` }}
//                 ></div>
//               </div>
//               <span className="font-medium">{((dashboardData.otherMembers / dashboardData.totalMembers) * 100).toFixed(1)}%</span>
//             </div>
//           </div>
//         </div>

//         {/* Performance Metrics */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
//           <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Performance Indicators</h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             <div className="text-center">
//               <div className="text-3xl font-bold text-[#022B69] mb-2">{dashboardData.growthRate}%</div>
//               <div className="text-sm text-gray-600">Average Assets/Member</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-emerald-600 mb-2">
//                 {((dashboardData.totalMembers / dashboardData.totalCooperatives)).toFixed(0)}
//               </div>
//               <div className="text-sm text-gray-600">Avg Members/Coop</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-purple-600 mb-2">
//                 RS.{((dashboardData.totalShareAmount / dashboardData.totalMembers)).toFixed(0)}
//               </div>
//               <div className="text-sm text-gray-600">Avg Share/Member</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-orange-600 mb-2">98.5%</div>
//               <div className="text-sm text-gray-600">Average Liability/Member</div>
//             </div>
            
//           </div>
//         </div>
//         <NepalCooperativeTable />

        
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center">
//       <CooperativeListTable />
//     </div>


//         {/* Footer */}
        
//       </div>
//     </div>
//   );
// };

// export default CooperativeDashboard;


import React, { useState, useEffect } from 'react';
import { Users, Building2, UserCheck, ChevronUp } from 'lucide-react';
import { FaRupeeSign } from 'react-icons/fa6';
import { useAuthSelectors } from '../store/auth-store';
import NepalCooperativeTable from '../components/Reports/NepalCooperativeTable';
import CooperativeListTable from '../components/Reports/CooperativeListTable';

const CooperativeDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [totals, setTotals] = useState({
    totalCooperatives: 0,
    totalMembers: 0,
    totalShares: 0,
    totalShareAmount: 0
  });
  
  const [memberDistribution, setMemberDistribution] = useState([]);
  const [registrationTrend, setRegistrationTrend] = useState([]);
  const [kpiSummary, setKpiSummary] = useState({});
  const [provinceSummary, setProvinceSummary] = useState([]);
  const [coopList, setCoopList] = useState([]);

  const [animatedValues, setAnimatedValues] = useState({
    cooperatives: 0,
    members: 0,
    shares: 0,
    amount: 0
  });

  const token = useAuthSelectors.token();
  const isAuthenticated = useAuthSelectors.isAuthenticated();

  const fetchData = async () => {
    if (!token || !isAuthenticated) {
      setError('Authentication required');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const baseUrl = 'https://localhost:7120/api/DashboardReport';
      const headers = { Authorization: `Bearer ${token}` };

      const responses = await Promise.all([
        fetch(`${baseUrl}/total-cooperatives`, { headers }),
        fetch(`${baseUrl}/total-members`, { headers }),
        fetch(`${baseUrl}/total-shares`, { headers }),
        fetch(`${baseUrl}/total-share-amount`, { headers }),
        fetch(`${baseUrl}/member-distribution`, { headers }),
        fetch(`${baseUrl}/registration-trend`, { headers }),
        fetch(`${baseUrl}/kpi-summary`, { headers }),
        fetch(`${baseUrl}/province-wise-summary`, { headers }),
        fetch(`${baseUrl}/financial-coop-list`, { headers })
      ]);

      for (const res of responses) {
        if (!res.ok) {
          throw new Error(`API error: ${res.status} ${res.statusText}`);
        }
      }

      const [
        cooperativesData,
        membersData,
        sharesData,
        amountData,
        distData,
        trendData,
        kpiData,
        provincesData,
        listData
      ] = await Promise.all(responses.map(res => res.json()));

      // Set totals using exact API property names
      setTotals({
        totalCooperatives: cooperativesData.totalCooperatives || 0,
        totalMembers: membersData.totalMembers || 0,
        totalShares: sharesData.totalNumberOfShares || 0,
        totalShareAmount: amountData.totalShareAmount || 0
      });

      // Transform member-distribution object → array
      // Transform member distribution object → array
const distArray = [];

// Always add Male and Female if they exist
if (distData.male?.count != null) {
  distArray.push({ gender: 'Male', count: distData.male.count });
}
if (distData.female?.count != null) {
  distArray.push({ gender: 'Female', count: distData.female.count });
}

// Add Others with 0 if not present
if (!distData.others || distData.others.count == null) {
  distArray.push({ gender: 'Others', count: 0 });
} else {
  distArray.push({ gender: 'Others', count: distData.others.count });
}

setMemberDistribution(distArray);

      // Set other data (assuming these are arrays)
      setRegistrationTrend(Array.isArray(trendData) ? trendData : []);
      setKpiSummary(kpiData || {});
      setProvinceSummary(Array.isArray(provincesData) ? provincesData : []);
      setCoopList(Array.isArray(listData) ? listData : []);

      setLoading(false);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError(err.message || 'Failed to load dashboard data');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isAuthenticated, token]);

  // Animation effect
  useEffect(() => {
    if (loading || error) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setAnimatedValues({
        cooperatives: Math.floor(totals.totalCooperatives * progress),
        members: Math.floor(totals.totalMembers * progress),
        shares: Math.floor(totals.totalShares * progress),
        amount: Math.floor(totals.totalShareAmount * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedValues({
          cooperatives: totals.totalCooperatives,
          members: totals.totalMembers,
          shares: totals.totalShares,
          amount: totals.totalShareAmount
        });
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [loading, error, totals]);

  const formatNumber = (num) => new Intl.NumberFormat('en-US').format(num);

  // UI Components
  const StatCard = ({ icon: Icon, title, value, subtitle, gradient, iconBg, delay = 0 }) => (
    <div 
      className={`relative overflow-hidden rounded-2xl p-6 text-white shadow-xl transform transition-all duration-700 hover:scale-105 ${gradient}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${iconBg} transform transition-transform duration-300 hover:rotate-12`}>
            <Icon className="h-6 w-6" />
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold tracking-tight">{value}</div>
            <div className="text-sm opacity-90 font-medium">{title}</div>
          </div>
        </div>
        {subtitle && (
          <div className="text-sm opacity-80 flex items-center">
            <ChevronUp className="h-3 w-3 mr-1" />
            {subtitle}
          </div>
        )}
      </div>
      <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-10"></div>
      <div className="absolute bottom-0 left-0 -mb-6 -ml-6 h-32 w-32 rounded-full bg-white opacity-5"></div>
    </div>
  );

  const PieChart = ({ data, size = 200 }) => {
    const total = data.reduce((sum, item) => sum + (item.count || item.value || 0), 0);
    let cumulativePercentage = 0;

    const createPath = (percentage, cumulativePercentage, radius) => {
      const startAngle = cumulativePercentage * 360;
      const endAngle = (cumulativePercentage + percentage) * 360;
      const startAngleRad = (startAngle - 90) * (Math.PI / 180);
      const endAngleRad = (endAngle - 90) * (Math.PI / 180);
      const x1 = Math.cos(startAngleRad) * radius;
      const y1 = Math.sin(startAngleRad) * radius;
      const x2 = Math.cos(endAngleRad) * radius;
      const y2 = Math.sin(endAngleRad) * radius;
      const largeArc = percentage > 0.5 ? 1 : 0;
      return `M 0 0 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    };

    return (
      <div className="flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          {data.map((item, index) => {
            const value = item.count || item.value || 0;
            const percentage = total > 0 ? value / total : 0;
            const path = createPath(percentage, cumulativePercentage, size / 2 - 20);
            cumulativePercentage += percentage;
            return (
              <path
                key={index}
                d={path}
                fill={item.color}
                className="transition-all duration-300 hover:opacity-80"
                transform={`translate(${size / 2}, ${size / 2})`}
              />
            );
          })}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 4}
            fill="white"
            className="drop-shadow-lg"
          />
        </svg>
      </div>
    );
  };

  const BarChart = ({ data }) => {
    const maxValue = data.length > 0 ? Math.max(...data.map(item => item.count || item.value || 0)) : 1;
    return (
      <div className="flex items-end justify-between h-64 px-4">
        {data.map((item, index) => {
          const value = item.count || item.value || 0;
          const height = (value / maxValue) * 200;
          return (
            <div key={index} className="flex flex-col items-center group">
              <div
                className="bg-[#022B69] rounded-t-lg transition-all duration-700 shadow-lg group-hover:shadow-xl"
                style={{ width: '40px', height: `${height}px` }}
              ></div>
              <div className="mt-2 text-xs font-medium text-gray-600">
                {item.year?.toString() || '—'}
              </div>
              <div className="text-xs text-gray-500">{formatNumber(value)}</div>
            </div>
          );
        })}
      </div>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-700">Please log in to access the dashboard.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-700">Loading Dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-red-600 text-center p-6 max-w-md">
          <div className="font-bold text-lg mb-2">Failed to Load Dashboard</div>
          <div className="text-sm mb-4">{error}</div>
          <button 
            onClick={fetchData}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const pieData = memberDistribution.map(item => {
    let name = 'Others';
    if (item.gender === 'Male') name = 'Male';
    else if (item.gender === 'Female') name = 'Female';
    
    const colorMap = {
      'Male': '#022B69',
      'Female': '#EC4899',
      'Others': '#10B981'
    };

    return {
      name,
      value: item.count,
      color: colorMap[name]
    };
  });

  const barData = registrationTrend.map(item => ({
    year: item.year?.toString() || '—',
    value: item.count || 0
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <StatCard
            icon={Building2}
            title="Total financial Cooperatives"
            value={formatNumber(animatedValues.cooperatives)}
            gradient="bg-[#022B69] from-blue-600 to-blue-800"
            iconBg="bg-[#022B69] bg-opacity-30"
            delay={0}
          />
          <StatCard
            icon={Users}
            title="Total Members in Cooperative"
            value={formatNumber(animatedValues.members)}
            subtitle="Active registered members"
            gradient="bg-gradient-to-br from-purple-600 to-purple-800"
            iconBg="bg-purple-500 bg-opacity-30"
            delay={200}
          />
          <StatCard
            icon={UserCheck}
            title="Total Number of Shares"
            value={formatNumber(animatedValues.shares)}
            subtitle="Distributed shares"
            gradient="bg-gradient-to-br from-emerald-600 to-emerald-800"
            iconBg="bg-emerald-500 bg-opacity-30"
            delay={400}
          />
          <StatCard
            icon={FaRupeeSign}
            title="Total Share Amount(NRs.)"
            value={formatNumber(animatedValues.amount)}
            subtitle="Total share value"
            gradient="bg-gradient-to-br from-orange-600 to-orange-800"
            iconBg="bg-orange-500 bg-opacity-30"
            delay={600}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Member Distribution</h3>
              <div className="flex items-center text-sm text-gray-500">
                <Users className="h-4 w-4 mr-1" />
                {formatNumber(totals.totalMembers)} Total
              </div>
            </div>
            <div className="flex items-center justify-center mb-6">
              <PieChart data={pieData} size={250} />
            </div>
            <div className="flex justify-center flex-wrap gap-6">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-gray-700">{item.name}</div>
                    <div className="text-xs text-gray-500">{formatNumber(item.value)}</div>
                    <div className="text-xs text-gray-400">
                      {totals.totalMembers > 0 ? ((item.value / totals.totalMembers) * 100).toFixed(1) : 0}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Last 10 Year Registration Trend</h3>
            </div>
            <BarChart data={barData} />
          </div>
        </div>

        {/* Member Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          {pieData.map((item, idx) => {
            const styles = {
              Male: { text: 'text-[#022B69]', border: 'border-[#022B69]', bg: 'bg-blue-100' },
              Female: { text: 'text-pink-600', border: 'border-pink-500', bg: 'bg-pink-100' },
              Others: { text: 'text-emerald-600', border: 'border-gray-500', bg: 'bg-blue-100' }
            }[item.name] || { text: 'text-gray-600', border: 'border-gray-500', bg: 'bg-gray-100' };
            return (
              <div key={item.name} className={`bg-white rounded-2xl shadow-xl p-5 border-l-4 ${styles.border} hover:shadow-2xl transition-all duration-300`}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{item.name} Members</h4>
                    <p className={`text-2xl md:text-3xl font-bold ${styles.text} mt-1`}>
                      {formatNumber(item.value)}
                    </p>
                  </div>
                  <div className={`${styles.bg} p-2.5 rounded-full`}>
                    <Users className={`h-7 w-7 ${styles.text}`} />
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2.5 overflow-hidden">
                    <div 
                      className={`h-2.5 rounded-full ${styles.text.replace('text', 'bg')}`} 
                      style={{ width: `${(item.value / totals.totalMembers) * 100}%` }}
                    ></div>
                  </div>
                  <span className="font-medium">{((item.value / totals.totalMembers) * 100).toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* KPI Summary */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6 md:mb-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-5 text-center">Key Performance Indicators</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-[#022B69] mb-1">
                {kpiSummary.avgAssetsPerMember ? `${kpiSummary.avgAssetsPerMember}%` : 'N/A'}
              </div>
              <div className="text-xs md:text-sm text-gray-600">Avg Assets/Member</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-emerald-600 mb-1">
                {totals.totalCooperatives > 0 ? (totals.totalMembers / totals.totalCooperatives).toFixed(0) : '0'}
              </div>
              <div className="text-xs md:text-sm text-gray-600">Avg Members/Coop</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-1">
                Rs.{totals.totalMembers > 0 ? (totals.totalShareAmount / totals.totalMembers).toFixed(0) : '0'}
              </div>
              <div className="text-xs md:text-sm text-gray-600">Avg Share/Member</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-1">
                {kpiSummary.avgLiabilityPerMember ? `${kpiSummary.avgLiabilityPerMember}%` : '98.5%'}
              </div>
              <div className="text-xs md:text-sm text-gray-600">Avg Liability/Member</div>
            </div>
          </div>
        </div>

        {/* Tables */}
        <NepalCooperativeTable data={provinceSummary} />
        <div className="mt-6">
          <CooperativeListTable data={coopList} />
        </div>
      </div>
    </div>
  );
};

export default CooperativeDashboard;