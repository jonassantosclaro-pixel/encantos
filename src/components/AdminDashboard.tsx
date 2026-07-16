import React from "react";
import { 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Truck
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { Order } from "../types";

interface AdminDashboardProps {
  orders: Order[];
  onNavigateToTab: (tab: string) => void;
  onViewOrder: (order: Order) => void;
}

export default function AdminDashboard({
  orders,
  onNavigateToTab,
  onViewOrder
}: AdminDashboardProps) {
  
  // Calculations
  const totalSales = orders.length;
  
  const paidOrders = orders.filter(o => o.status === "Pago" || o.status === "Enviado" || o.status === "Entregue");
  const revenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
  
  const pendingOrders = orders.filter(o => o.status === "Pendente");
  const pendingRevenue = pendingOrders.reduce((sum, o) => sum + o.total, 0);

  const averageTicket = paidOrders.length > 0 ? revenue / paidOrders.length : 0;

  // Chart Data Generation: Group sales by Day (last 7 days)
  const getDailySalesData = () => {
    const dailyMap: { [date: string]: number } = {};
    
    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      dailyMap[dateStr] = 0;
    }

    paidOrders.forEach((order) => {
      if (!order.createdAt) return;
      const orderDate = new Date(order.createdAt);
      const dateStr = orderDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      if (dailyMap[dateStr] !== undefined) {
        dailyMap[dateStr] += order.total;
      }
    });

    return Object.keys(dailyMap).map(date => ({
      Data: date,
      Vendas: parseFloat(dailyMap[date].toFixed(2))
    }));
  };

  // Chart Data Generation: Group sales by Month (last 6 months)
  const getMonthlySalesData = () => {
    const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    const monthlyMap: { [month: string]: number } = {};

    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthName = months[d.getMonth()];
      monthlyMap[monthName] = 0;
    }

    paidOrders.forEach((order) => {
      if (!order.createdAt) return;
      const orderDate = new Date(order.createdAt);
      const monthName = months[orderDate.getMonth()];
      if (monthlyMap[monthName] !== undefined) {
        monthlyMap[monthName] += order.total;
      }
    });

    return Object.keys(monthlyMap).map(month => ({
      Mês: month,
      Faturamento: parseFloat(monthlyMap[month].toFixed(2))
    }));
  };

  const dailySalesData = dailySalesDataMemo();
  const monthlySalesData = monthlySalesDataMemo();

  function dailySalesDataMemo() {
    return getDailySalesData();
  }

  function monthlySalesDataMemo() {
    return getMonthlySalesData();
  }

  // Slice recent 5 orders
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8 font-sans">
      
      {/* Welcome Title Banner */}
      <div>
        <h2 className="font-serif text-2xl font-medium text-brand-dark">Resumo do Painel</h2>
        <p className="text-xs text-brand-dark/60 mt-1 font-light">
          Bem-vindo de volta! Aqui está o faturamento de vendas, cupons e caixa da Encantos de Oyá.
        </p>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total revenue */}
        <div className="bg-white border border-brand-gold/25 p-6 relative">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-dark/50 font-sans">Faturamento</span>
              <h3 className="text-xl font-serif font-bold text-brand-dark mt-1">R$ {revenue.toFixed(2)}</h3>
            </div>
            <div className="p-2 border border-brand-gold/30 bg-brand-gold/5 text-brand-gold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-[10px] text-emerald-700 font-semibold mt-4 flex items-center space-x-1 uppercase tracking-wider">
            <TrendingUp className="w-3 h-3" />
            <span>+15.3% esta semana</span>
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-white border border-brand-gold/25 p-6 relative">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-dark/50 font-sans">Vendas Totais</span>
              <h3 className="text-xl font-serif font-bold text-brand-dark mt-1">{totalSales}</h3>
            </div>
            <div className="p-2 border border-brand-red/30 bg-brand-red/5 text-brand-red">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-[10px] text-brand-dark/50 mt-4 uppercase tracking-wider font-light">
            <span className="font-bold text-brand-red">{paidOrders.length} pagos</span> / {pendingOrders.length} aguardando
          </p>
        </div>

        {/* Average Order Value */}
        <div className="bg-white border border-brand-gold/25 p-6 relative">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-dark/50 font-sans">Ticket Médio</span>
              <h3 className="text-xl font-serif font-bold text-brand-dark mt-1">R$ {averageTicket.toFixed(2)}</h3>
            </div>
            <div className="p-2 border border-brand-gold/30 bg-brand-gold/5 text-brand-gold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-[10px] text-brand-dark/50 mt-4 uppercase tracking-wider font-light">
            Média de valor por pedido pago
          </p>
        </div>

        {/* Pending Receivables */}
        <div className="bg-white border border-brand-gold/25 p-6 relative">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-dark/50 font-sans">Pendente</span>
              <h3 className="text-xl font-serif font-bold text-brand-dark mt-1">R$ {pendingRevenue.toFixed(2)}</h3>
            </div>
            <div className="p-2 border border-brand-gold/30 bg-brand-gold/5 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-[10px] text-amber-600 font-semibold mt-4 uppercase tracking-wider">
            {pendingOrders.length} aguardando PIX/boleto
          </p>
        </div>
      </div>

      {/* Grid of Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Graph 1: Weekly Area Chart */}
        <div className="border border-brand-gold/25 p-6 bg-white space-y-4">
          <div>
            <h4 className="font-serif font-medium text-base text-brand-dark">Faturamento Diário</h4>
            <p className="text-[11px] text-brand-dark/60 font-light">Evolução do faturamento dos últimos 7 dias</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailySalesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEAEA" />
                <XAxis dataKey="Data" tickLine={false} axisLine={false} style={{ fontSize: "10px", fill: "#888" }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: "10px", fill: "#888" }} tickFormatter={(val) => `R$${val}`} />
                <Tooltip formatter={(value) => [`R$ ${value}`, 'Faturamento']} />
                <Area type="monotone" dataKey="Vendas" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: Monthly Bar Chart */}
        <div className="border border-brand-gold/25 p-6 bg-white space-y-4">
          <div>
            <h4 className="font-serif font-medium text-base text-brand-dark">Faturamento Mensal</h4>
            <p className="text-[11px] text-brand-dark/60 font-light">Análise de desempenho acumulado mensal</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEAEA" />
                <XAxis dataKey="Mês" tickLine={false} axisLine={false} style={{ fontSize: "10px", fill: "#888" }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: "10px", fill: "#888" }} tickFormatter={(val) => `R$${val}`} />
                <Tooltip formatter={(value) => [`R$ ${value}`, 'Total']} />
                <Bar dataKey="Faturamento" fill="#9B2A2A" radius={[0, 0, 0, 0]} maxBarSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

         {/* Recent Orders List Table */}
      <div className="border border-brand-gold/25 bg-white relative">
        <div className="p-6 border-b border-brand-gold/15 flex justify-between items-center bg-brand-beige/10">
          <div>
            <h4 className="font-serif font-medium text-base text-brand-dark">Pedidos Recentes</h4>
            <p className="text-[11px] text-brand-dark/60 font-light">Acompanhamento em tempo real dos novos pedidos</p>
          </div>
          <button
            onClick={() => onNavigateToTab("orders")}
            className="px-4 py-2 border border-brand-gold/35 hover:border-brand-red bg-white text-[10px] uppercase tracking-wider font-semibold text-brand-dark hover:text-brand-red transition-all cursor-pointer"
          >
            Ver todos os pedidos
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="bg-brand-beige/5 text-brand-dark/60 uppercase tracking-wider text-[9px] font-bold border-b border-brand-gold/10">
                <th className="p-4">Pedido ID</th>
                <th className="p-4">Cliente</th>
                <th className="p-4">Data</th>
                <th className="p-4">Canal</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gold/10">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-brand-dark/50 font-light">
                    Nenhum pedido recebido ainda.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-brand-beige/5 transition-colors">
                    <td className="p-4 font-mono font-semibold text-brand-dark/80 text-[11px]">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="p-4 font-medium text-brand-dark text-[11px]">
                      {order.customerName}
                    </td>
                    <td className="p-4 text-brand-dark/65 text-[11px]">
                      {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                    </td>
                    <td className="p-4">
                      {order.isPDV ? (
                        <span className="inline-flex items-center space-x-1 text-[9px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 border border-purple-150">
                          <span>PDV</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-[9px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 border border-blue-150">
                          <span>Online</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-semibold text-brand-dark text-[11px]">
                      R$ {order.total.toFixed(2)}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider border ${
                        order.status === "Pago" 
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                          : order.status === "Enviado" 
                          ? "bg-blue-50 text-blue-700 border-blue-100" 
                          : order.status === "Entregue" 
                          ? "bg-purple-50 text-purple-700 border-purple-100"
                          : "bg-amber-50 text-amber-700 border-amber-100"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => onViewOrder(order)}
                        className="px-3 py-1.5 bg-brand-beige border border-brand-gold/25 hover:border-brand-red text-brand-dark hover:text-brand-red transition-all text-[10px] uppercase tracking-wider font-semibold cursor-pointer"
                      >
                        Visualizar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
