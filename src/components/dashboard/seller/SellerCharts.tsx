"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Panel from "@/components/dashboard/Panel";
import EmptyState from "@/components/shared/EmptyState";

interface SellerChartsProps {
  monthly: { month: string; sales: number; earnings: number }[];
}

const tooltipStyle = {
  background: "#12121f",
  border: "1px solid #2a2a42",
  borderRadius: 12,
  color: "#ececf5",
};

export default function SellerCharts({ monthly }: SellerChartsProps) {
  if (monthly.length === 0) {
    return (
      <EmptyState
        title="No sales data yet"
        message="Monthly sales and earnings charts will appear after your first sale."
      />
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Panel title="Monthly sales">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly}>
              <CartesianGrid stroke="#2a2a42" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(124,92,255,0.1)" }} />
              <Bar dataKey="sales" name="Sales" fill="#7c5cff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Monthly earnings ($)">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthly}>
              <defs>
                <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c8f535" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#c8f535" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#2a2a42" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9494b0" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="earnings"
                name="Earnings"
                stroke="#c8f535"
                strokeWidth={2}
                fill="url(#earningsFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}