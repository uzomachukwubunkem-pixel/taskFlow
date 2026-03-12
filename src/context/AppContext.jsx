// ============================================
// APP CONTEXT - Global State Management
// ============================================
import { createContext, useState, useEffect } from "react";
import { projects as mockProjects, tasks as mockTasks } from "../data/mockData";

// Create context
export const AppContext = createContext(null);

const AppProvider = ({ children }) => {
  // State declarations
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // use null, not []

  // Load mock data on mount
  useEffect(() => {
    const loadData = setTimeout(() => {
      setProjects(mockProjects);
      setTasks(mockTasks);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(loadData);
  }, []);

  // ========== Project functions ==========
  const addProject = (projectData) => {
    if (!projectData.name || projectData.name.trim().length < 3) {
      console.error("Project name must be at least 3 characters");
      return;
    }
    const newProject = {
      id: Date.now(),
      name: projectData.name.trim(),
      team: projectData.team || "Unassigned",
      status: "Active",
      progress: projectData.progress || 0,
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const updateProject = (id, updates) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id ? { ...project, ...updates } : project
      )
    );
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  // ========== Task functions ==========
  const addTask = (taskData) => {
    if (!taskData.title || taskData.title.trim().length < 3) {
      console.error("Task title must be at least 3 characters");
      return;
    }
    if (!taskData.projectId) {
      console.error("Task must belong to a project");
      return;
    }
    const newTask = {
      id: Date.now() + Math.random(),
      projectId: taskData.projectId,
      title: taskData.title.trim(),
      priority: taskData.priority || "Medium",
      assignee: taskData.assignee || "Unassigned",
      status: "Pending",
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const getTasksByProject = (projectId) => {
    return tasks.filter((task) => task.projectId === projectId);
  };

  // Value object to be provided
  const contextValue = {
    projects,
    tasks,
    loading,
    error,
    addProject,
    updateProject,
    deleteProject,
    addTask,
    updateTask,
    deleteTask,
    getTasksByProject,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;