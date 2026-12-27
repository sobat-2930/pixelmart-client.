"use client";

import type { ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Panel from "@/components/dashboard/Panel";
import type { AdminOverview } from "@/types";

const tooltipStyle = {
  background: "#12121f",
  border: "1px solid #2a2a42",
  borderRadius: 12,
  color: "#ececf5",
};

const COLORS = ["#7c5cff", "#c8f535", "#f472b6", "#38bdf8", "#fbbf24", "#34d399", "#fb923c"];

function ChartPanel({ title, empty, children }: { title: string; empty: boolean; children: ReactNode }) {
  return (
    <Panel title={title}>
      {empty ? (
        <p className="grid h-72 place-items-center text-sm text-soft">No data available yet.</p>
      ) : (
        <div className="h-72">{children}</div>
      )}
    </Panel>
  );
}

export default function AdminCharts({
  monthly,
  registrations,
  categories,
}: Pick<AdminOverview, "monthly" | "registrations" | "categories">) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <ChartPanel title="Monthly sales" empty={monthly.length === 0}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthly}>
            <CartesianGrid stroke="#2a2a42" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(124,92,255,0.1)" }} />
            <Bar dataKey="sales" name="Orders" fill="#7c5cff" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Monthly revenue ($)" empty={monthly.length === 0}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthly}>
            <defs>
              <linearGradient id="adminRevenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c8f535" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#c8f535" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2a2a42" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#c8f535" strokeWidth={2} fill="url(#adminRevenueFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="User registrations" empty={registrations.length === 0}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={registrations}>
            <CartesianGrid stroke="#2a2a42" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(200,245,53,0.08)" }} />
            <Bar dataKey="users" name="New users" fill="#c8f535" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Product category distribution" empty={categories.length === 0}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={categories} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>
              {categories.map((c, i) => (
                <Cell key={c.name} fill={COLORS[i % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: "#9494b0", fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}