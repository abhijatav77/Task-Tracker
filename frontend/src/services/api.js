import axios from "axios";

const api = axios.create({
    baseURL: "https://task-tracker-e6jw.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
})

//get all tasks
export const getTasks = (filters = {}) => {
    return api.get("/tasks", {
        params: filters
    })
}

//get single task
export const getTask = (id) => {
    return api.get(`/tasks/${id}`);
}

//create task
export const createTask = (taskData) => {
    return api.post('/tasks', taskData);
}

//update task
export const updateTask = (id, taskData) => {
    return api.put(`/tasks/${id}`, taskData)
}

//delete task
export const deleteTask = (id) => {
    return api.delete(`/tasks/${id}`);
}

export default api;