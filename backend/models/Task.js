import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title must required'],
        trim: true,
        minLength: [3, 'Title must be at least 3 characters'],
        maxLength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxLength: [500, 'Description cannot exceed 500 characters']
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    dueDate: {
        type: Date,
        validate: {
            validator: function(value) {
                return value >= new Date().setHours(0, 0, 0, 0)
            },
            message: 'Due date cannot be in the past'
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {timestamps: true})

taskSchema.index({status: 1, priority: 1});

export const Task = mongoose.model("Task", taskSchema)