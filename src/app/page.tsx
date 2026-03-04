"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  FileText,
  Coins,
  MessageCircle,
  MessageSquare,
  Mail,
  Bell
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { time: "00:00", whatsapp: 4000, email: 2400, sms: 2400, push: 1200 },
  { time: "04:00", whatsapp: 3000, email: 1398, sms: 2210, push: 1100 },
  { time: "08:00", whatsapp: 2000, email: 9800, sms: 2290, push: 3400 },
  { time: "12:00", whatsapp: 2780, email: 3908, sms: 2000, push: 2800 },
  { time: "16:00", whatsapp: 1890, email: 4800, sms: 2181, push: 1900 },
  { time: "20:00", whatsapp: 2390, email: 3800, sms: 2500, push: 2100 },
  { time: "23:59", whatsapp: 3490, email: 4300, sms: 2100, push: 1500 },
];

// Helper to generate a realistic looking heatmap
function generateHeatmapData() {
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const days = ['Tue', 'Thu', 'Sat'];
  const columns = 52; // Weeks

  const grid = [];
  for (let r = 0; r < 7; r++) { // 7 days a week
    const row = [];
    for (let c = 0; c < columns; c++) {
      // Skew towards recent activity (right side of grid)
      const recencyModifier = c / columns;
      const hasActivity = Math.random() > 0.7;
      const intensity = hasActivity ? Math.floor(Math.random() * 4) + 1 : 0; // 0-4

      // Artificial boost for recent weeks
      const finalIntensity = c > 48 && hasActivity ? Math.min(4, intensity + 1) : intensity;

      row.push(finalIntensity);
    }
    grid.push(row);
  }
  return { months, days, grid, columns };
}

const heatmapData = generateHeatmapData();

export default function DashboardOverview() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col gap-6 pb-12 w-full max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Overview</h1>
        <p className="text-foreground/60 font-sans text-sm">
          Sends overview by channel. Filter by WhatsApp, SMS, Email, and Push.
        </p>
      </div>

      {/* Top Row Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 border border-tech/20 rounded-2xl bg-[#0A0A0A] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-tech/10">
        <MetricCard
          icon={<Smartphone />}
          title="Instances"
          value="1"
          total=" / 3"
          progress={33}
          color="bg-primary"
        />
        <MetricCard
          icon={<Globe />}
          title="Domains"
          value="0"
          total=" / 8"
          progress={0}
          color="bg-tech/30"
        />
        <MetricCard
          icon={<FileText />}
          title="Templates"
          value="1"
          total=" / 80"
          progress={1}
          color="bg-tech/30"
        />
        <MetricCard
          icon={<Coins />}
          title="Credits"
          value="895"
          total=" / 133.000"
          progress={10}
          color="bg-tech/30"
        />
      </div>

      {/* Channels Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 rounded-2xl overflow-hidden shadow-sm h-24">
        <ChannelCard
          icon={<MessageCircle size={18} />}
          title="WhatsApp"
          metric="27"
          sub="81.5% delivered"
          bg="bg-[#052E16]" // Deep Forest Green
          textColor="text-white"
          iconBg="bg-white/10"
        />
        <ChannelCard
          icon={<MessageSquare size={18} />}
          title="SMS"
          metric="23"
          sub="91.3% delivered"
          bg="bg-[#4A261D]" // Darker Terracotta mix
          textColor="text-white"
          iconBg="bg-white/10"
        />
        <ChannelCard
          icon={<Mail size={18} />}
          title="Email"
          metric="0"
          sub="—"
          bg="bg-[#1A2332]" // Dark Blue/Grey
          textColor="text-white"
          iconBg="bg-white/10"
        />
        <ChannelCard
          icon={<Bell size={18} />}
          title="Push"
          metric="28"
          sub="25.0% delivered"
          bg="bg-[#2A184A]" // Dark Purple
          textColor="text-white"
          iconBg="bg-white/10"
        />
      </div>

      {/* Send Activity Heatmap */}
      <div className="mt-4">
        <h2 className="text-lg font-display font-semibold mb-1">Send activity</h2>
        <p className="text-sm text-foreground/50 mb-6">78 sends in the last 12 months</p>

        <div className="relative overflow-x-auto pb-4">
          <div className="min-w-[800px]">
            {/* Months Header */}
            <div className="flex pl-8 mb-2">
              {heatmapData.months.map((m, i) => (
                <div key={i} className="flex-1 text-[10px] text-foreground/40 font-medium tracking-wider">{m}</div>
              ))}
            </div>

            {/* Grid */}
            <div className="flex gap-2">
              {/* Days labels */}
              <div className="flex flex-col justify-between text-[10px] text-foreground/40 font-medium py-1.5 w-6">
                <span>Tue</span>
                <span>Thu</span>
                <span>Sat</span>
              </div>

              {/* Heatmap Dots */}
              <div className="flex flex-col gap-1.5 flex-1 w-full justify-between">
                {heatmapData.grid.map((row, rIdx) => (
                  <div key={rIdx} className="flex gap-1.5 justify-between w-full">
                    {row.map((val, cIdx) => (
                      <HeatmapDot key={`${rIdx}-${cIdx}`} value={val} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2 mt-4 pl-8 text-[10px] text-foreground/40">
              <span>Less</span>
              <div className="flex gap-1.5">
                <HeatmapDot value={0} />
                <HeatmapDot value={1} />
                <HeatmapDot value={2} />
                <HeatmapDot value={3} />
                <HeatmapDot value={4} />
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Deliverability Section */}
      <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl p-6 shadow-sm mt-4">
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-12">
            <div>
              <h3 className="text-[10px] font-semibold text-foreground/40 uppercase tracking-wider mb-2">TOTAL SENDS</h3>
              <p className="text-3xl font-display font-bold">78</p>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold text-foreground/40 uppercase tracking-wider mb-2">DELIVERABILITY RATE</h3>
              <p className="text-3xl font-display font-bold">64.10%</p>
            </div>
          </div>
          <div className="text-[10px] font-semibold text-foreground/40 uppercase tracking-wider">
            LAST 30 DAYS
          </div>
        </div>

        {/* Deliverability Line Chart */}
        <div className="h-[200px] w-full mt-4">
          {/* Note: In Next 13+ App router with Recharts, wrapping in a div with a fixed/min h/w aids SSR sizing issues, along with 99% width */}
          <div className="w-full h-full min-w-0">
            <ResponsiveContainer width="99%" height="100%">
              <AreaChart data={data.slice(-3)}> {/* Only showing a slice to mimic reference 'spike' */}
                <defs>
                  <linearGradient id="colorDeliver" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} /> {/* Indigo spike */}
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(203, 213, 225, 0.1)" />
                <XAxis dataKey="time" hide={true} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: 'var(--color-foreground)', opacity: 0.3 }}
                  domain={[0, 'auto']}
                  width={30}
                />
                <Area
                  type="linear"
                  dataKey="whatsapp" // Re-using data point for visual
                  stroke="#6366f1"
                  fill="url(#colorDeliver)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// Subcomponents

function HeatmapDot({ value }: { value: number }) {
  // Map intensity to specific brand colors based on the reference
  const colors = {
    0: 'bg-white/5',           // Empty
    1: 'bg-[#064e3b]',         // Very light green
    2: 'bg-[#059669]',         // Mid green
    3: 'bg-[#34d399]',         // Bright green
    4: 'bg-[#6ee7b7]'          // Brightest green
  };

  return (
    <div className={`w-3 h-3 rounded-full ${colors[value as keyof typeof colors]} flex-shrink-0 transition-colors duration-300`}></div>
  );
}

function MetricCard({ icon, title, value, total, progress, color }: any) {
  return (
    <div className="p-5 flex flex-col justify-between min-h-[120px]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-foreground/60 border border-white/5">
          {icon}
        </div>
        <div>
          <dt className="text-xs font-medium text-foreground/50">{title}</dt>
          <dd className="text-lg font-semibold mt-0.5">
            {value}<span className="text-sm font-normal text-foreground/40">{total}</span>
          </dd>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-auto">
        <div className={`h-full ${color}`} style={{ width: `${Math.max(progress, 2)}%` }}></div>
      </div>
    </div>
  );
}

function ChannelCard({ icon, title, metric, sub, bg, textColor, iconBg }: any) {
  return (
    <div className={`${bg} ${textColor} p-6 flex flex-col justify-center relative overflow-hidden transition-transform hover:scale-[1.02] cursor-pointer`}>
      <div className="flex justify-between items-start z-10">
        <div className="flex gap-3">
          <div className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center shrink-0`}>
            {icon}
          </div>
          <div>
            <h4 className="font-medium text-sm mb-0.5">{title}</h4>
            <p className="text-xs opacity-70 font-sans tracking-wide">{sub}</p>
          </div>
        </div>
        <div className="text-2xl font-bold font-display">{metric}</div>
      </div>
      {/* Subtle background glow/noise could go here */}
    </div>
  );
}
