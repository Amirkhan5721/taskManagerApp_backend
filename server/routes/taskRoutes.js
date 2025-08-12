const express = require('express');
const taskController = require('../controller/taskControllers')

const router = express.Router();


router.get('/tasks', taskController.getTask);
router.post('/tasks', taskController.createTask);
router.put('/tasks/:id', taskController.updateTask);
router.delete('/tasks/:id', taskController.deleteTask);


module.exports = router;