import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Modal from "../components/Modal";
import { useForm } from "react-hook-form";

const Tasks = () => {
  const { projects, tasks, addTask, updateTask, deleteTask } =
    useContext(AppContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterProjectId, setFilterProjectId] = useState("all");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      projectId: "",
      title: "",
      priority: "Medium",
      assignee: "",
      status: "Pending",
      dueDate: "",
    },
  });

  const handleAddNew = () => {
    setEditingTask(null);
    reset({
      projectId: projects.length ? projects[0].id : "",
      title: "",
      priority: "Medium",
      assignee: "",
      status: "Pending",
      dueDate: "",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setValue("projectId", task.projectId);
    setValue("title", task.title);
    setValue("priority", task.priority);
    setValue("assignee", task.assignee);
    setValue("status", task.status);
    setValue("dueDate", task.dueDate || "");
    setIsModalOpen(true);
  };

  const onSubmit = (data) => {
    if (editingTask) {
      updateTask(editingTask.id, {
        projectId: Number(data.projectId),
        title: data.title,
        priority: data.priority,
        assignee: data.assignee,
        status: data.status,
        dueDate: data.dueDate,
      });
    } else {
      addTask({
        projectId: Number(data.projectId),
        title: data.title,
        priority: data.priority,
        assignee: data.assignee,
        status: data.status,
        dueDate: data.dueDate,
      });
    }
    setIsModalOpen(false);
    reset();
  };

  const confirmDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  const filteredTasks =
    filterProjectId === "all"
      ? tasks
      : tasks.filter((task) => task.projectId === Number(filterProjectId));

  const getProjectName = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    return project ? project.name : "Unknown";
  };

  const priorityColors = {
    High: "bg-red-100 text-red-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-green-100 text-green-800",
  };

  const statusColors = {
    Pending: "bg-gray-100 text-gray-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-stone-800">Tasks</h1>

        <div className="flex flex-wrap gap-3">
          <select
            value={filterProjectId}
            onChange={(e) => setFilterProjectId(e.target.value)}
            className="border border-stone-300 rounded px-3 py-2 bg-white"
          >
            <option value="all">All Projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleAddNew}
            className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors"
          >
            + New Task
          </button>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200 text-center">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-xl font-semibold text-stone-700 mb-2">
            No tasks found
          </h2>
          <p className="text-stone-600 mb-4">
            {filterProjectId === "all"
              ? "Create your first task to get started."
              : "This project has no tasks yet."}
          </p>
          <button
            onClick={handleAddNew}
            className="bg-amber-500 text-white px-6 py-2 rounded hover:bg-amber-600"
          >
            Add Task
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
          <ul className="divide-y divide-stone-200">
            {filteredTasks.map((task) => (
              <li key={task.id} className="p-4 hover:bg-stone-50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-stone-800">{task.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-1 text-sm text-stone-600">
                      <span>Project: {getProjectName(task.projectId)}</span>
                      <span>Assignee: {task.assignee}</span>
                      {task.dueDate && <span>Due: {task.dueDate}</span>}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          priorityColors[task.priority]
                        }`}
                      >
                        {task.priority}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          statusColors[task.status]
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-stone-500 hover:text-amber-600"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => confirmDelete(task.id)}
                      className="text-stone-500 hover:text-red-600"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? "Edit Task" : "New Task"}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Project
            </label>
            <select
              className="w-full border border-stone-300 p-2 rounded"
              {...register("projectId", { required: "Project is required" })}
            >
              <option value="">Select a project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            {errors.projectId && (
              <p className="text-red-600 text-sm mt-1">
                {errors.projectId.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Task Title
            </label>
            <input
              type="text"
              className={`w-full border p-2 rounded ${
                errors.title ? "border-red-500" : "border-stone-300"
              }`}
              {...register("title", {
                required: "Title is required",
                minLength: {
                  value: 3,
                  message: "Title must be at least 3 characters",
                },
              })}
            />
            {errors.title && (
              <p className="text-red-600 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Priority
            </label>
            <select
              className="w-full border border-stone-300 p-2 rounded"
              {...register("priority")}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Assignee
            </label>
            <input
              type="text"
              className="w-full border border-stone-300 p-2 rounded"
              {...register("assignee")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Status
            </label>
            <select
              className="w-full border border-stone-300 p-2 rounded"
              {...register("status")}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              className="w-full border border-stone-300 p-2 rounded"
              {...register("dueDate")}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-stone-300 rounded hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
            >
              {editingTask ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Tasks;
