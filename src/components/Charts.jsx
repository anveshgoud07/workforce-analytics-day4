import "./Charts.css";
import useCharts from "../hooks/useCharts";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

const Charts = ({ employees }) => {

  const {
    workforceGrowth,
    skillAnalytics,
    departmentDistribution,
    recruitmentAnalytics,
    employeeStatus,
  } = useCharts(employees);

  return (

    <section className="charts">

      <div className="chart-card">

        <h3>📈 Workforce Growth</h3>

        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={workforceGrowth}>

            <CartesianGrid strokeDasharray="3 3"/>

            <XAxis dataKey="month"/>

            <YAxis/>

            <Tooltip/>

            <Legend/>

            <Line
              type="monotone"
              dataKey="employees"
              stroke="#2563eb"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h3>📊 Skill Analytics</h3>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={skillAnalytics}>

            <CartesianGrid strokeDasharray="3 3"/>

            <XAxis dataKey="skill"/>

            <YAxis/>

            <Tooltip/>

            <Legend/>

            <Bar
              dataKey="count"
              fill="#16a34a"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h3>🥧 Department Distribution</h3>

        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={departmentDistribution}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >

              {departmentDistribution.map((item,index)=>(

                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />

              ))}

            </Pie>

            <Tooltip/>

            <Legend/>

          </PieChart>

        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h3>📉 Recruitment Analytics</h3>

        <ResponsiveContainer width="100%" height={300}>

          <AreaChart data={recruitmentAnalytics}>

            <CartesianGrid strokeDasharray="3 3"/>

            <XAxis dataKey="month"/>

            <YAxis/>

            <Tooltip/>

            <Legend/>

            <Area
              type="monotone"
              dataKey="hired"
              stroke="#8b5cf6"
              fill="#c4b5fd"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h3>🍩 Employee Status</h3>

        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={employeeStatus}
              dataKey="value"
              innerRadius={60}
              outerRadius={100}
              label
            >

              {employeeStatus.map((item,index)=>(

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

            <Tooltip/>

            <Legend/>

          </PieChart>

        </ResponsiveContainer>

      </div>

    </section>

  );

};

export default Charts;