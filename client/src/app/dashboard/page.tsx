export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
                    <h3 className="text-slate-500 text-sm font-medium">Total Revenue</h3>
                    <p className="text-3xl font-bold text-slate-900 mt-2">$45,231.89</p>
                    <div className="mt-2 text-sm text-green-600 font-medium">
                        +20.1% <span className="text-slate-400 font-normal">from last month</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
                    <h3 className="text-slate-500 text-sm font-medium">Active Users</h3>
                    <p className="text-3xl font-bold text-slate-900 mt-2">+2,350</p>
                    <div className="mt-2 text-sm text-green-600 font-medium">
                        +180.1% <span className="text-slate-400 font-normal">from last month</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
                    <h3 className="text-slate-500 text-sm font-medium">Sales</h3>
                    <p className="text-3xl font-bold text-slate-900 mt-2">+12,234</p>
                    <div className="mt-2 text-sm text-green-600 font-medium">
                        +19% <span className="text-slate-400 font-normal">from last month</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
