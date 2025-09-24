const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

const TaskModel = {
    getAll: () => {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM tasks ORDER BY created_at DESC", (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    },

    create: (taskData) => {
        return new Promise((resolve, reject) => {
            const id = uuidv4();
            const { text, done = false } = taskData;
            
            db.run(
                "INSERT INTO tasks (id, text, done) VALUES (?, ?, ?)",
                [id, text, done],
                function(err) {
                    if (err) reject(err);
                    else resolve({ id, text, done });
                }
            );
        });
    },

    update: (id, taskData) => {
        return new Promise((resolve, reject) => {
            const { text, done } = taskData;
            
            db.run(
                "UPDATE tasks SET text = ?, done = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [text, done, id],
                function(err) {
                    if (err) reject(err);
                    else resolve({ changes: this.changes });
                }
            );
        });
    },


    delete: (id) => {
        return new Promise((resolve, reject) => {
            db.run("DELETE FROM tasks WHERE id = ?", [id], function(err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            });
        });
    },


   
};

module.exports = TaskModel;