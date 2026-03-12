// ============================================
// MOCK DATA for TaskFlow Dashboard
// ============================================
// This file simulates a database. In a real app, this data would come from an API.
// We use arrays of objects. Each object represents one item.

// --- Projects array ---
// Each project has:
// - id: unique number (like a database primary key)
// - name: display name of the project
// - status: current stage (Active, On Hold, Completed)
// - team: which team is responsible
// - progress: percentage complete (0-100)
export const projects = [
  // {
  //   id: 1,
  //   name: "Website Redesign",
  //   status: "Active",
  //   team: "Design Team",
  //   progress: 75
  // },
  // {
  //   id: 2,
  //   name: "Mobile App Development",
  //   status: "On Hold",
  //   team: "Engineering",
  //   progress: 30
  // },
  // {
  //   id: 3,
  //   name: "Marketing Campaign",
  //   status: "Completed",
  //   team: "Marketing",
  //   progress: 100
  // },
  // {
  //   id: 4,
  //   name: "Customer Survey",
  //   status: "Active",
  //   team: "Research",
  //   progress: 45
  // },
];

// --- Tasks array ---
// Each task has:
// - id: unique number
// - projectId: links to which project this task belongs to (foreign key)
// - title: short description
// - status: In Progress, Pending, Completed
// - priority: High, Medium, Low
// - assignee: person responsible
export const tasks = [
  // {
  //   id: 101,
  //   projectId: 1,
  //   title: "Create homepage mockup",
  //   status: "In Progress",
  //   priority: "High",
  //   assignee: "Alex"
  // },
  // {
  //   id: 102,
  //   projectId: 1,
  //   title: "Review color scheme",
  //   status: "Pending",
  //   priority: "Medium",
  //   assignee: "Jamie"
  // },
  // {
  //   id: 103,
  //   projectId: 2,
  //   title: "Fix login bug",
  //   status: "In Progress",
  //   priority: "High",
  //   assignee: "Taylor"
  // },
  // {
  //   id: 104,
  //   projectId: 3,
  //   title: "Write social media posts",
  //   status: "Completed",
  //   priority: "Low",
  //   assignee: "Morgan"
  // },
];

// ============================================
// HOW TO USE THIS DATA:
// 1. Import into any component: 
//    import { projects, tasks } from '../data/mockData';
// 2. In a real app, you would fetch this from an API.
//    Here we simulate loading with setTimeout in context.
// ============================================