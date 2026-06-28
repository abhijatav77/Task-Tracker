import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";

      case "in-progress":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700";

      case "medium":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-green-100 text-green-700";
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString();
  };

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "completed";

  return (
    <div
      className={`bg-white border rounded-xl shadow-md p-5 transition hover:shadow-lg ${
        task.status === "completed" ? "opacity-70" : ""
      }`}
    >
      <div className="flex gap-4">

        {/* Checkbox */}

        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={(e) =>
            onStatusChange(
              task._id,
              e.target.checked
                ? "completed"
                : "pending"
            )
          }
        />

        <div className="flex-1">

          <div className="flex justify-between flex-wrap">

            <h2
              className={`font-bold text-lg ${
                task.status === "completed"
                  ? "line-through text-gray-400"
                  : ""
              }`}
            >
              {task.title}
            </h2>

            <div className="flex gap-2">

              <span
                className={`px-3 py-1 rounded-full text-xs ${getStatusColor(
                  task.status
                )}`}
              >
                {task.status}
              </span>

              <span
                className={`px-3 py-1 rounded-full text-xs ${getPriorityColor(
                  task.priority
                )}`}
              >
                {task.priority}
              </span>

            </div>

          </div>

          {task.description && (
            <p className="text-gray-600 mt-2">
              {task.description}
            </p>
          )}

          <div className="flex gap-6 mt-3 text-sm text-gray-500">

            <span>
              Created : {formatDate(task.createdAt)}
            </span>

            {task.dueDate && (
              <span
                className={
                  isOverdue
                    ? "text-red-500 font-semibold"
                    : ""
                }
              >
                Due : {formatDate(task.dueDate)}
                {isOverdue && " (Overdue)"}
              </span>
            )}

          </div>

        </div>

        <div className="flex gap-2">

          <button
            onClick={() => onEdit(task)}
            className="text-blue-500 hover:text-blue-700"
          >
            <FiEdit2 size={20} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="text-red-500 hover:text-red-700"
          >
            <FiTrash2 size={20} />
          </button>

        </div>

      </div>
    </div>
  );
};

export default TaskItem;