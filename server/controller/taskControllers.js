const db = require('../db');

const getTask = (req,res) => {
    db.query('SELECT * FROM tasks', (err, results) => {
        if (err) return res.status(500).json({error: err});
        res.json({results})
    })
}

const createTask = (req, res) => {
    const {title, status} = req.body;
    db.query('INSERT INTO tasks (title) VALUES (?)', [title], (err) => {
        if (err) return res.status(500).json({error: err});
        res.json({message: "Task Created."});
    });
};

const updateTask = (req, res) => {
    const {id} = req.params;
    const {status} = req.body;
    db.query('UPDATE tasks SET status = ? WHERE id = ? ', [status, id ], (err) => {
        if (err) return res.status(500).json({error: err});
        res.json({message: "Task Updated."})
    })
};

const deleteTask = (req, res) => {
    const {id} = req.params;
    db.query('DELETE FROM tasks WHERE id = ? ', [id], (err) => {
        if (err) return res.status(500).json({error: err});
        res.json({message: "Task Deleted."});
    });
};

module.exports = {getTask, createTask, updateTask, deleteTask};


