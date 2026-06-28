import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import { FiPlus, FiFilter, FiX } from "react-icons/fi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    sort: "-createdAt",
  });

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks(filters);
      setTasks(response.data.data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const response = await createTask(taskData);

      setTasks((prev) => [response.data.data, ...prev]);

      toast.success("Task Created Successfully 🎉");

      setShowForm(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const response = await updateTask(id, taskData);

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? response.data.data : task
        )
      );

      toast.success("Task Updated Successfully ✅");

      setEditingTask(null);
      setShowForm(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await deleteTask(id);

      setTasks((prev) => prev.filter((task) => task._id !== id));

      toast.success("Task Deleted Successfully 🗑️");
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      status: "",
      priority: "",
      sort: "-createdAt",
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-blue-600 to-purple-600 p-4 md:p-8">
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <header className="text-center text-white mb-10">

          <h1 className="text-5xl font-bold">
            📋 Task Tracker
          </h1>

          <p className="mt-2 text-lg opacity-90">
            Manage your daily tasks
          </p>

        </header>

        <div className="bg-white rounded-3xl shadow-2xl p-6">

          {/* Top Section */}

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              My Tasks ({tasks.length})
            </h2>

            <button
              className="btn-primary flex items-center gap-2"
              onClick={() => {
                setEditingTask(null);
                setShowForm(!showForm);
              }}
            >
              <FiPlus />
              {showForm ? "Close Form" : "Add Task"}
            </button>

          </div>

          {/* Task Form */}

          {showForm && (
            <TaskForm
              initialData={editingTask}
              onSubmit={
                editingTask
                  ? (data) =>
                      handleUpdateTask(editingTask._id, data)
                  : handleCreateTask
              }
              onCancel={() => {
                setEditingTask(null);
                setShowForm(false);
              }}
            />
          )}

          {/* Filters */}

          <div className="bg-gray-100 rounded-xl p-4 my-6">

            <div className="flex flex-wrap items-center gap-3">

              <FiFilter />

              <select
                className="input-field w-auto!"
                value={filters.status}
                onChange={(e) =>
                  handleFilterChange("status", e.target.value)
                }
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <select
                className="input-field w-auto!"
                value={filters.priority}
                onChange={(e) =>
                  handleFilterChange("priority", e.target.value)
                }
              >
                <option value="">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                className="input-field w-auto!"
                value={filters.sort}
                onChange={(e) =>
                  handleFilterChange("sort", e.target.value)
                }
              >
                <option value="-createdAt">Newest</option>
                <option value="createdAt">Oldest</option>
                <option value="priority">Priority</option>
                <option value="dueDate">Due Date</option>
              </select>

              {(filters.status ||
                filters.priority ||
                filters.sort !== "-createdAt") && (
                <button
                  onClick={clearFilters}
                  className="text-red-500"
                >
                  <FiX />
                </button>
              )}
            </div>
          </div>

          {/* Task List */}

          {loading ? (
            <div className="text-center py-20">
              Loading...
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={(task) => {
                setEditingTask(task);
                setShowForm(true);
              }}
              onDelete={handleDeleteTask}
              onStatusChange={(id, status) =>
                handleUpdateTask(id, { status })
              }
            />
          )}
        </div>

        <footer className="text-center text-white mt-8">
          MERN Task Tracker © 2026
        </footer>
      </div>
    </div>
  );
}

export default App;