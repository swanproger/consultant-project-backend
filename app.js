const express = require('express');
require('./config/database'); 
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.json({ 
        message: "API задач работает!",
        endpoints: {
            "GET /api/tasks": "Получить все задачи",
            "POST /api/tasks": "Создать новую задачу",
            "PUT /api/tasks/:id": "Обновить задачу",
            "DELETE /api/tasks/:id": "Удалить задачу",
        }
    });
});


app.use('/api/tasks', taskRoutes);

app.use(/.*/, (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Маршрут не найден',
        available_endpoints: [
            'GET /',
            'GET /tasks',
            'POST /tasks',
            'PUT /tasks/:id',
            'DELETE /tasks/:id',
            'DELETE /tasks'
        ]
    });
});


app.use((err, req, res, next) => {
    console.error(' Ошибка сервера:', err);
    res.status(500).json({
        success: false,
        error: 'Внутренняя ошибка сервера'
    });
});

app.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`);
    console.log(`База данных: ./database/tasks.db`);
    console.log(`API доступно по: http://localhost:${port}`);
});