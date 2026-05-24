"use client";
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useGame } from "@/lib/game/store";

export function ProductivityChart() {
  const data = useGame((s) => s.productivityHistory);
  return (
    <div className="panel-pad">
      <div className="flex items-center justify-between mb-2">
        <span className="label">Productivity (real vs perceived)</span>
        <span className="text-[10px] text-muted font-mono">/jira</span>
      </div>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: -8 }}>
            <defs>
              <linearGradient id="pp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(150 70% 55%)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="hsl(150 70% 55%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="pr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(18 100% 68%)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(18 100% 68%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="t" hide />
            <YAxis domain={[0, 100]} hide />
            <Tooltip
              contentStyle={{
                background: "hsl(240 14% 9%)",
                border: "1px solid hsl(240 10% 22%)",
                borderRadius: 8,
                fontSize: 11,
              }}
              labelStyle={{ color: "hsl(240 6% 60%)" }}
            />
            <Area
              type="monotone"
              dataKey="perceived"
              stroke="hsl(18 100% 68%)"
              strokeWidth={1.5}
              fill="url(#pr)"
            />
            <Area
              type="monotone"
              dataKey="productivity"
              stroke="hsl(150 70% 55%)"
              strokeWidth={1.5}
              fill="url(#pp)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted font-mono">
        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded bg-[hsl(150,70%,55%)]" /> actual</span>
        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded bg-[hsl(18,100%,68%)]" /> perceived</span>
      </div>
    </div>
  );
}

export function SalaryHappinessChart() {
  const data = useGame((s) => s.salaryHistory);
  return (
    <div className="panel-pad">
      <div className="flex items-center justify-between mb-2">
        <span className="label">Salary vs. Happiness</span>
        <span className="text-[10px] text-muted font-mono">spoiler: they diverge</span>
      </div>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: -8 }}>
            <XAxis dataKey="day" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: "hsl(240 14% 9%)",
                border: "1px solid hsl(240 10% 22%)",
                borderRadius: 8,
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="salary"
              stroke="hsl(150 70% 55%)"
              strokeWidth={1.5}
              dot={false}
              yAxisId={0}
            />
            <Line
              type="monotone"
              dataKey="happiness"
              stroke="hsl(340 90% 72%)"
              strokeWidth={1.5}
              dot={false}
              yAxisId={0}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted font-mono">
        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded bg-[hsl(150,70%,55%)]" /> $</span>
        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded bg-[hsl(340,90%,72%)]" /> joy</span>
      </div>
    </div>
  );
}
