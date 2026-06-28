import React, { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";

const initialFormState = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: "",
};

const TaskForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status || "pending",
        priority: initialData.priority || "medium",
        dueDate: initialData.dueDate
          ? new Date(initialData.dueDate).toISOString().split("T")[0]
          : "",
      });
    } else {
      setFormData(initialFormState);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (formData.description.length > 500) {
      newErrors.description = "Description cannot exceed 500 characters";
    }

    if (formData.dueDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const due = new Date(formData.dueDate);
      due.setHours(0, 0, 0, 0);

      if (due < today) {
        newErrors.dueDate = "Due date cannot be in the past";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await onSubmit({
        ...formData,
        dueDate: formData.dueDate
          ? new Date(formData.dueDate)
          : undefined,
      });

      if (!initialData) {
        setFormData(initialFormState);
        setErrors({});
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg border p-6"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">
          {initialData ? "Edit Task" : "Create Task"}
        </h2>

        {onCancel && (
          <button type="button" onClick={onCancel}>
            <FiX size={22} />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label>Title</label>

          <input
            type="text"
            name="title"
            className="input-field"
            value={formData.title}
            onChange={handleChange}
          />

          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title}</p>
          )}
        </div>

        <div>
          <label>Description</label>

          <textarea
            rows={3}
            name="description"
            className="input-field"
            value={formData.description}
            onChange={handleChange}
          />

          {errors.description && (
            <p className="text-red-500 text-sm">
              {errors.description}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label>Status</label>

            <select
              name="status"
              className="input-field"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label>Priority</label>

            <select
              name="priority"
              className="input-field"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div>
          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            className="input-field"
            value={formData.dueDate}
            onChange={handleChange}
          />

          {errors.dueDate && (
            <p className="text-red-500 text-sm">
              {errors.dueDate}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Saving..."
            : initialData
            ? "Update Task"
            : "Create Task"}
        </button>
      </div>
    </form>
  );
};

export default TaskForm