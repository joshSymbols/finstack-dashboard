import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, Users, CreditCard, Settings, Bell, Search, 
  ChevronDown, MoreHorizontal, ArrowUpRight, ArrowDownRight, 
  Wallet, Activity, PieChart, Moon, Sun, ArrowUpDown 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility for cleaner classes ---
function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data ---
const chartData = [
  { name: 'Mon', value: 2400 },
  { name: 'Tue', value: 1398 },
  { name: 'Wed', value: 9800 },
  { name: 'Thu', value: 3908 },
  { name: 'Fri', value: 4800 },
  { name: 'Sat', value: 3800 },
  { name: 'Sun', value: 4300 },
];

const initialTransactions = [
  { id: 1, name: 'Adobe Creative Cloud', date: '2025-11-19', displayDate: 'Nov 19, 2025', amount: -54.00, status: 'Pending', icon: 'A' },
  { id: 2, name: 'Spotify Premium', date: '2025-11-18', displayDate: 'Nov 18, 2025', amount: -12.00, status: 'Done', icon: 'S' },
  { id: 3, name: 'Client Payment - Upwork', date: '2025-11-17', displayDate: 'Nov 17, 2025', amount: 1250.00, status: 'Done', icon: 'U' },
  { id: 4, name: 'Figma Pro', date: '2025-11-15', displayDate: 'Nov 15, 2025', amount: -15.00, status: 'Done', icon: 'F' },
  { id: 5, name: 'Amazon AWS', date: '2025-11-14', displayDate: 'Nov 14, 2025', amount: -120.50, status: 'Done', icon: 'A' },
];

// --- Sub-Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick, isDark }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex items-center w-full gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? (isDark ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'bg-gray-900 text-white shadow-lg shadow-gray-200') 
        : (isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-100' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900')
    )}
  >
    <Icon size={20} strokeWidth={active ? 2.5 : 2} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const StatCard = ({ title, value, trend, trendValue, icon: Icon, colorClass, isDark }: any) => (
  <div className={cn(
    "p-6 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md",
    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
  )}>
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", colorClass)}>
        <Icon size={22} className="text-gray-800" />
      </div>
      <button className={isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}>
        <MoreHorizontal size={20} />
      </button>
    </div>
    <h3 className={cn("text-sm font-medium mb-1", isDark ? 'text-gray-400' : 'text-gray-500')}>{title}</h3>
    <div className="flex items-end gap-2">
      <span className={cn("text-2xl font-bold", isDark ? 'text-white' : 'text-gray-900')}>{value}</span>
      <span className={cn(
        "flex items-center text-xs font-semibold mb-1 px-2 py-0.5 rounded-full",
        trend === 'up' 
          ? (isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-600') 
          : (isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-600')
      )}>
        {trend === 'up' ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
        {trendValue}
      </span>
    </div>
  </div>
);

// --- Main Component ---

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isDark, setIsDark] = useState(false);
  const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'asc' });

  // Sorting Logic
  const sortedTransactions = useMemo(() => {
    let sortableItems = [...initialTransactions];
    if (sortConfig.key !== null) {
      sortableItems.sort((a: any, b: any) => {
        if (a[sortConfig.key!] < b[sortConfig.key!]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key!] > b[sortConfig.key!]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [sortConfig]);

  const requestSort = (key: string) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={cn(
      "flex h-screen font-sans transition-colors duration-300",
      isDark ? 'bg-[#0F172A] text-gray-100' : 'bg-[#F9FAFB] text-gray-900'
    )}>
      
      {/* --- Sidebar --- */}
      <aside className={cn(
        "w-64 border-r flex flex-col justify-between p-6 hidden md:flex transition-colors duration-300",
        isDark ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-100'
      )}>
        <div>
          <div className="flex items-center gap-2 mb-10 px-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white" size={20} />
            </div>
            <span className={cn("text-xl font-bold tracking-tight", isDark ? 'text-white' : 'text-gray-900')}>
              FinStack
            </span>
          </div>

          <div className="space-y-1">
            {['Dashboard', 'Analytics', 'Wallet', 'Customers', 'Cards'].map((item) => {
               const Icons: any = { Dashboard: LayoutDashboard, Analytics: PieChart, Wallet: Wallet, Customers: Users, Cards: CreditCard };
               return (
                 <SidebarItem 
                    key={item}
                    icon={Icons[item]} 
                    label={item} 
                    active={activeTab === item} 
                    onClick={() => setActiveTab(item)} 
                    isDark={isDark}
                 />
               )
            })}
          </div>
        </div>

        <div>
          <div className={cn("p-4 rounded-xl mb-6", isDark ? 'bg-gray-800' : 'bg-gray-50')}>
            <p className={cn("text-xs font-semibold mb-2", isDark ? 'text-gray-400' : 'text-gray-500')}>Pro Plan</p>
            <div className={cn("w-full h-1.5 rounded-full overflow-hidden mb-2", isDark ? 'bg-gray-700' : 'bg-gray-200')}>
              <div className="bg-indigo-600 h-full w-3/4 rounded-full"></div>
            </div>
            <p className="text-xs text-gray-400">4 days left</p>
          </div>
          <SidebarItem icon={Settings} label="Settings" isDark={isDark} />
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className={cn(
          "h-20 backdrop-blur-md border-b flex items-center justify-between px-8 z-10 transition-colors duration-300",
          isDark ? 'bg-[#0F172A]/80 border-gray-800' : 'bg-white/50 border-gray-100'
        )}>
          <div className={cn(
            "flex items-center gap-4 border rounded-xl px-4 py-2.5 w-96 shadow-sm focus-within:ring-2 ring-indigo-500/20 transition-all",
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          )}>
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              className={cn(
                "bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400",
                isDark ? 'text-white' : 'text-gray-700'
              )}
            />
          </div>

          <div className="flex items-center gap-6">
             {/* Dark Mode Toggle */}
            <button onClick={toggleTheme} className={cn("p-2 rounded-lg transition-colors", isDark ? 'hover:bg-gray-800 text-yellow-400' : 'hover:bg-gray-100 text-gray-500')}>
               {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className={cn("relative p-2 rounded-lg transition-colors", isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500')}>
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className={cn("flex items-center gap-3 pl-6 border-l", isDark ? 'border-gray-700' : 'border-gray-200')}>
              <img src="https://i.pravatar.cc/150?img=33" alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <div className="hidden lg:block">
                <p className={cn("text-sm font-semibold", isDark ? 'text-white' : 'text-gray-900')}>Alex Morgan</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <ChevronDown size={16} className="text-gray-400 cursor-pointer" />
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Title Section */}
            <div className="flex justify-between items-end">
              <div>
                <h1 className={cn("text-2xl font-bold", isDark ? 'text-white' : 'text-gray-900')}>Overview</h1>
                <p className="text-gray-500 text-sm mt-1">Welcome back, here's what's happening today.</p>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/30">
                + Add Transaction
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Revenue" value="$54,239" trend="up" trendValue="12.5%" icon={Wallet} colorClass="bg-indigo-50" isDark={isDark} />
              <StatCard title="Total Customers" value="8,549" trend="up" trendValue="8.2%" icon={Users} colorClass="bg-orange-50" isDark={isDark} />
              <StatCard title="Active Projects" value="42" trend="down" trendValue="1.4%" icon={LayoutDashboard} colorClass="bg-blue-50" isDark={isDark} />
              <StatCard title="Pending" value="$1,205" trend="up" trendValue="4.3%" icon={Activity} colorClass="bg-pink-50" isDark={isDark} />
            </div>

            {/* Charts & Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Chart */}
              <div className={cn("lg:col-span-2 p-6 rounded-2xl border shadow-sm", isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100')}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className={cn("font-bold", isDark ? 'text-white' : 'text-gray-900')}>Revenue Statistics</h3>
                  <select className={cn("border text-xs font-medium rounded-lg px-3 py-1.5 outline-none", isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900')}>
                    <option>This Week</option>
                    <option>This Month</option>
                  </select>
                </div>
                
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#374151' : '#F3F4F6'} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                      <Tooltip 
                        contentStyle={{
                            borderRadius: '12px', 
                            border: 'none', 
                            backgroundColor: isDark ? '#1F2937' : '#fff',
                            color: isDark ? '#fff' : '#000',
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                        }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Sortable Table */}
              <div className={cn("p-6 rounded-2xl border shadow-sm flex flex-col", isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100')}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className={cn("font-bold", isDark ? 'text-white' : 'text-gray-900')}>Recent Transactions</h3>
                  <button className="text-indigo-500 text-xs font-semibold hover:underline">See All</button>
                </div>
                
                {/* Sort Headers */}
                <div className="flex text-xs font-semibold text-gray-500 border-b pb-2 mb-4 border-gray-200/10">
                    <button onClick={() => requestSort('name')} className="flex-1 text-left flex items-center hover:text-indigo-500">
                        Name <ArrowUpDown size={10} className="ml-1" />
                    </button>
                    <button onClick={() => requestSort('date')} className="flex-1 text-left flex items-center hover:text-indigo-500">
                        Date <ArrowUpDown size={10} className="ml-1" />
                    </button>
                    <button onClick={() => requestSort('amount')} className="w-20 text-right flex items-center justify-end hover:text-indigo-500">
                        Amount <ArrowUpDown size={10} className="ml-1" />
                    </button>
                </div>

                <div className="space-y-5 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {sortedTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0", 
                             isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                        )}>
                          {tx.icon}
                        </div>
                        <div className="min-w-0">
                          <p className={cn("text-sm font-semibold truncate group-hover:text-indigo-500 transition-colors", 
                             isDark ? 'text-gray-200' : 'text-gray-900'
                          )}>{tx.name}</p>
                          <p className="text-xs text-gray-400">{tx.displayDate}</p>
                        </div>
                      </div>
                      
                      <div className="text-right pl-2">
                        <p className={cn("text-sm font-bold", 
                            tx.amount > 0 ? 'text-green-500' : (isDark ? 'text-white' : 'text-gray-900')
                        )}>
                          {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                 
                 {/* Mini Progress Bar */}
                 <div className={cn("mt-auto pt-6 border-t", isDark ? 'border-gray-700' : 'border-gray-100')}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                       <span className={isDark ? 'text-white' : 'text-gray-900'}>$2,400</span>
                       <span className="text-gray-400">/ $5,000</span>
                    </div>
                    <div className={cn("w-full h-2 rounded-full overflow-hidden", isDark ? 'bg-gray-700' : 'bg-gray-100')}>
                       <div className="bg-orange-400 h-full w-[48%] rounded-full"></div>
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
