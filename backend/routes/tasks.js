import express from 'express'
import { Task } from '../models/Task.js';
import { body, param, validationResult } from 'express-validator'

const router = express.Router()

//validation middleware
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        })
    }
    next()
}

router.get('/', async (req, res) => {
    try {
        const { status, priority, sort = '-createdAt' } = req.query;
        const filter = {}

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        const tasks = await Task.find(filter).sort(sort);
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        })
    }
})

router.get('/:id', param('id').isMongoId().withMessage('Invalid task ID'), validate, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            })
        }
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        })
    }
})

router.post('/', [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 3 }).withMessage('Title must be at least 3 characters')
        .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Invalid status value'),
    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Invalid priority value'),
    body('dueDate')
        .optional()
        .isISO8601().withMessage('Invalid date format')
        .toDate()
], validate, async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();
        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}
)

router.put('/:id', [
    param('id').isMongoId().withMessage('Invalid task ID'),
    body('title')
        .optional()
        .trim()
        .isLength({ min: 3 }).withMessage('Title must be at least 3 characters')
        .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Invalid status value'),
    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Invalid priority value'),
    body('dueDate')
        .optional()
        .isISO8601().withMessage('Invalid date format')
        .toDate()
    ], validate, async(req, res) => {
        try {
            const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
            if(!updatedTask){
                return res.status(404).json({
                    success: false,
                    message: 'Task not found'
                })
            }

            res.status(200).json({
                success: true,
                message: 'Task updated successfully',
                data: updatedTask
            })
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }
)

router.delete('/:id', param('id').isMongoId().withMessage('Invalid task ID'), validate, async(req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if(!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        })
    }
})


export default router;