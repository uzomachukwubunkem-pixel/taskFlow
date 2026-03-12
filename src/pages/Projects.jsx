// ============================================
// PROJECTS PAGE
// ============================================
// Displays all projects, allows add/edit/delete.

import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Modal from "../components/Modal";
import { useForm } from "react-hook-form";

const Projects = () => {
  const { projects, addProject, updateProject, deleteProject } =
    useContext(AppContext);

  // Local state for modal and editing
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // React Hook Form for add/edit
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      team: "",
      progress: 0,
    },
  });

  // Open modal for adding a new project
  const handleAddNew = () => {
    setEditingProject(null);
    reset({ name: "", team: "", progress: 0 });
    setIsModalOpen(true);
  };

  // Open modal for editing an existing project
  const handleEdit = (project) => {
    setEditingProject(project);
    setValue("name", project.name);
    setValue("team", project.team);
    setValue("progress", project.progress);
    setIsModalOpen(true);
  };

  // Submit form (add or update)
  const onSubmit = (data) => {
    if (editingProject) {
      // Update existing project
      updateProject(editingProject.id, {
        name: data.name,
        team: data.team,
        progress: Number(data.progress),
      });
    } else {
      // Add new project
      addProject({
        name: data.name,
        team: data.team,
        progress: Number(data.progress),
      });
    }
    setIsModalOpen(false);
    reset();
  };

  // Confirm delete
  const confirmDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
    }
    setDeleteConfirmId(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-stone-800">Projects</h1>
        <button
          onClick={handleAddNew}
          className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors"
        >
          + New Project
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200 text-center">
          <div className="text-6xl mb-4">📁</div>
          <h2 className="text-xl font-semibold text-stone-700 mb-2">
            No projects yet
          </h2>
          <p className="text-stone-600 mb-4">
            Create your first project to start organizing tasks.
          </p>
          <button
            onClick={handleAddNew}
            className="bg-amber-500 text-white px-6 py-2 rounded hover:bg-amber-600"
          >
            Create Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white p-4 rounded-lg shadow-sm border border-stone-200 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-stone-800">{project.name}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="text-stone-500 hover:text-amber-600"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => confirmDelete(project.id)}
                    className="text-stone-500 hover:text-red-600"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p className="text-sm text-stone-600 mt-1">
                Team: {project.team}
              </p>
              <p className="text-sm text-stone-600">
                Status: <span className="capitalize">{project.status}</span>
              </p>
              <div className="mt-2">
                <div className="flex justify-between text-xs text-stone-600 mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-stone-200 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? "Edit Project" : "New Project"}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Project Name
            </label>
            <input
              type="text"
              className={`w-full border p-2 rounded ${
                errors.name ? "border-red-500" : "border-stone-300"
              }`}
              {...register("name", {
                required: "Project name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Team
            </label>
            <input
              type="text"
              className="w-full border border-stone-300 p-2 rounded"
              {...register("team")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Progress (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              className="w-full border border-stone-300 p-2 rounded"
              {...register("progress", {
                valueAsNumber: true,
                min: { value: 0, message: "Progress cannot be negative" },
                max: { value: 100, message: "Progress cannot exceed 100" },
              })}
            />
            {errors.progress && (
              <p className="text-red-600 text-sm mt-1">
                {errors.progress.message}
              </p>
            )}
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
              {editingProject ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Projects;
