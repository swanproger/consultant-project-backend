const TaskModel = require('../Models/TaskModels');

const TaskController = {
  
    getTasks: async (req, res) => {
        try {
            const tasks = await TaskModel.getAll();
            res.json({
                success: true,
                data: tasks,
                count: tasks.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    createTask: async (req, res) => {
        try {
            const { text } = req.body;
            
            if (!text || text.trim() === '') {
                return res.status(400).json({
                    success: false,
                    error: 'Текст задачи обязателен'
                });
            }

            const newTask = await TaskModel.create({
                text: text.trim(),
                done: false
            });

            res.status(201).json({
                success: true,
                data: newTask
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

     updateTask: async (req, res) => {
        try {
            const { text, done } = req.body;
            const taskId = req.params.id;

            if (!text && done === undefined) {
                return res.status(400).json({
                    success: false,
                    error: 'Необходимо указать text или done для обновления'
                });
            }

            const result = await TaskModel.update(taskId, {
                text: text,
                done: done
            });

            if (result.changes === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Задача не найдена'
                });
            }

            res.json({
                success: true,
                data: { 
                    message: 'Задача обновлена', 
                    changes: result.changes 
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    deleteTask: async (req, res) => {
        try {
            const result = await TaskModel.delete(req.params.id);
            
            if (result.changes === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Задача не найдена'
                });
            }

            res.json({
                success: true,
                data: { message: 'Задача удалена', changes: result.changes }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },
   
};

module.exports = TaskController;