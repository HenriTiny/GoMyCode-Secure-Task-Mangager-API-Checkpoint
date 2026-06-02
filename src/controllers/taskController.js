import AppError from '../utils/appError.js';
import catchAsync from '../utils/catchAsync.js';
import Task from '../models/taskModel.js';

export const createTask = catchAsync(async (req, res, next) => {
    const { title, description, completed } = req.body;
    if (!title) {
        return next(new AppError('Task title is required.', 400));
    }

    const task = await Task.create({
        title,
        description: description || '',
        completed: completed || false,
        owner: req.user._id
    });

    res.status(201).json({ status: 'success', data: { task } });
});

export const getTasks = catchAsync(async (req, res) => {
    const tasks = await Task.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ status: 'success', results: tasks.length, data: { tasks } });
});

export const deleteTask = catchAsync(async (req, res, next) => {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) {
        return next(new AppError('Task not found or not owned by user.', 404));
    }

    res.status(204).json({ status: 'success', data: null });
});
