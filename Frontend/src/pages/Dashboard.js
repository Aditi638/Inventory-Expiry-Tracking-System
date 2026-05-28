import React, { useContext, useEffect, useState } from "react";
import Chart from "react-apexcharts";
import AuthContext from "../AuthContext";
import { Doughnut } from "react-chartjs-2";
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const StatCard = ({ title, value, color, chartData, icon }) => (
  <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-50 flex flex-col gap-3 hover:scale-105 transition-transform duration-300">
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-2xl bg-gray-50 text-xl">{icon}</div>
      <div className="w-24 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`color${color}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="pv" stroke={color} fillOpacity={1} fill={`url(#color${color})`} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div>
      <p className="text-sm font-semibold text-gray-400">{title}</p>
      <h3 className="text-2xl font-black text-gray-800">{value}</h3>
    </div>
  </div>
);

function Dashboard() {
  const authContext = useContext(AuthContext);
  const [saleAmount, setSaleAmount] = useState(0);
  const [purchaseAmount, setPurchaseAmount] = useState(0);
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);
  const [monthlySales, setMonthlySales] = useState(new Array(12).fill(0));

  const waveData = [{pv: 400}, {pv: 800}, {pv: 500}, {pv: 1000}, {pv: 700}];

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!authContext.user) return;
        
        const salesRes = await fetch(`http://localhost:4000/api/sales/get/${authContext.user}/totalsaleamount`);
        const salesData = await salesRes.json();
        setSaleAmount(salesData.totalSaleAmount || 0);

        const purchaseRes = await fetch(`http://localhost:4000/api/purchase/get/${authContext.user}/totalpurchaseamount`);
        const purchaseData = await purchaseRes.json();
        setPurchaseAmount(purchaseData.totalPurchaseAmount || 0);

        const storesRes = await fetch(`http://localhost:4000/api/store/get/${authContext.user}`);
        const storesData = await storesRes.json();
        setStores(Array.isArray(storesData) ? storesData : []);

        const productsRes = await fetch(`http://localhost:4000/api/product/get/${authContext.user}`);
        const productsData = await productsRes.json();
        setProducts(Array.isArray(productsData) ? productsData : []);

        // ✅ MONTHLY SALES FETCH
        const chartRes = await fetch(`http://localhost:4000/api/sales/getmonthly/${authContext.user}`);
        const chartData = await chartRes.json();
        if (chartData && chartData.salesAmount) {
          console.log("Chart Data Received:", chartData.salesAmount);
          // Hamesha naya array spread karke set karein taaki React detect kar sake change
          setMonthlySales([...chartData.salesAmount]);
        }
      } catch (e) { console.error("Error:", e); }
    };
    fetchData();
  }, [authContext.user]);

  const barChartConfig = {
    series: [{ name: "Monthly Sales", data: monthlySales }],
    options: {
      chart: { id: "sales-bar", toolbar: { show: false }, animations: { enabled: true } },
      colors: ["#3B82F6"],
      plotOptions: { 
        bar: { borderRadius: 6, columnWidth: "45%", dataLabels: { position: 'top' } } 
      },
      dataLabels: { 
        enabled: true, 
        formatter: (val) => val > 0 ? "₹" + val : "", 
        offsetY: -20,
        style: { fontSize: '10px', colors: ["#64748b"] }
      },
      xaxis: { 
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        title: { text: "Months", style: { fontWeight: 700 } }
      },
      yaxis: {
        min: 0,
        // ✅ Dynamic Max Calculation
        max: (max) => max < 1000 ? 5000 : Math.ceil(max * 1.2),
        labels: { 
            formatter: (val) => "₹" + Math.round(val),
        },
        title: { text: "Sales Amount (₹)", style: { fontWeight: 700 } }
      },
      grid: { borderColor: '#f1f5f9' }
    },
  };

  const pastelColors = ["rgba(165, 180, 252, 0.6)", "rgba(167, 243, 208, 0.6)", "rgba(253, 230, 138, 0.6)", "rgba(251, 207, 232, 0.6)"];
  const borderColors = ["rgba(99, 102, 241, 1)", "rgba(16, 185, 129, 1)", "rgba(245, 158, 11, 1)", "rgba(236, 72, 153, 1)"];

  return (
    <div className="p-8 bg-slate-50 col-span-10 min-h-screen">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Business Overview</h1>
        <p className="text-slate-500 font-medium">Monitoring your inventory metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Sales" value={`₹${saleAmount}`} color="#6366f1" chartData={waveData} icon="💰" />
        <StatCard title="Purchases" value={`₹${purchaseAmount}`} color="#10b981" chartData={waveData} icon="🛒" />
        <StatCard title="Products" value={products.length} color="#f59e0b" chartData={waveData} icon="📦" />
        <StatCard title="Stores" value={stores.length} color="#ec4899" chartData={waveData} icon="🏪" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-50">
          <h3 className="text-lg font-bold text-slate-700 mb-6">Monthly Sales Analytics</h3>
          <div className="h-[320px]">
            {/* ✅ KEY ADDED: Jaise hi monthlySales change hoga, chart refresh ho jayega */}
            <Chart 
              key={JSON.stringify(monthlySales)} 
              options={barChartConfig.options} 
              series={barChartConfig.series} 
              type="bar" 
              height="100%" 
            />
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-50 flex flex-col items-center">
          <h3 className="text-lg font-bold text-slate-700 mb-6">Stock Distribution</h3>
          <div className="w-full h-64">
            <Doughnut 
              data={{
                labels: products.map(p => p.name),
                datasets: [{
                  data: products.map(p => p.stock),
                  backgroundColor: pastelColors,
                  borderColor: borderColors,
                  borderWidth: 2
                }]
              }} 
              options={{ cutout: '75%', maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;