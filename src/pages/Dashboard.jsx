// ============================================
// DASHBOARD PAGE (with Empty States)
// ============================================

import { useContext } from "react";
import { Link } from "react-router-dom"; // 👈 import Link for calls‑to‑action
import { AppContext } from "../context/AppContext";
import Card from "../components/Card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { projects, tasks, loading, error } = useContext(AppContext);

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-stone-600 text-lg">Loading dashboard...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-600 text-lg">Error: {error}</p>
      </div>
    );
  }

  // Check if there is any data at all
  const hasProjects = projects.length > 0;
  const hasTasks = tasks.length > 0;

  // Calculate statistics (will be zero if no data)
  const totalProjects = projects.length;
  const activeTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  // Prepare chart data (empty array if no tasks)
  const priorityCounts = tasks.reduce((acc, task) => {
    const priority = task.priority;
    acc[priority] = (acc[priority] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.keys(priorityCounts).map((priority) => ({
    name: priority,
    count: priorityCounts[priority],
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-stone-800">Dashboard</h1>

      {/* Stats Cards – always visible, even if zero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card
          title="Total Projects"
          value={totalProjects}
          icon="📊"
          bgColor="bg-blue-50"
        />
        <Card
          title="Active Tasks"
          value={activeTasks}
          icon="⚙️"
          bgColor="bg-amber-50"
        />
        <Card
          title="Completed Tasks"
          value={completedTasks}
          icon="✅"
          bgColor="bg-emerald-50"
        />
      </div>

      {/* Conditional Empty State */}
      {!hasProjects && !hasTasks ? (
        // Completely empty: no projects and no tasks
        <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200 text-center">
          <div className="text-6xl mb-4">📋✨</div>
          <h2 className="text-2xl font-semibold text-stone-700 mb-2">
            Welcome to TaskFlow!
          </h2>
          <p className="text-stone-600 mb-6">
            Get started by creating your first project. Projects help you
            organise tasks and track progress.
          </p>
          <Link
            to="/projects"
            className="inline-block bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors"
          >
            Create a Project
          </Link>
        </div>
      ) : (
        // We have at least some data – show the chart and maybe a task prompt
        <>
          {/* Chart Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-stone-700">
              Tasks by Priority
            </h2>
            {!hasTasks ? (
              <div className="text-center py-8">
                <p className="text-stone-500 mb-3">
                  No tasks yet. Once you add tasks, their priorities will appear
                  here.
                </p>
                <Link to="/tasks" className="text-amber-600 hover:underline">
                  Add your first task →
                </Link>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                  <XAxis dataKey="name" stroke="#78716C" />
                  <YAxis stroke="#78716C" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FAFAF9",
                      borderColor: "#E7E5E4",
                      borderRadius: "0.375rem",
                    }}
                  />
                  <Bar dataKey="count" fill="#F59E0B" barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Optional: If there are projects but no tasks, also show a quick link */}
          {hasProjects && !hasTasks && (
            <div className="bg-amber-50 p-4 rounded-lg text-center text-stone-700">
              <p>
                Your projects are ready.{" "}
                <Link
                  to="/tasks"
                  className="text-amber-700 font-medium underline"
                >
                  Add some tasks
                </Link>{" "}
                to get things moving.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
