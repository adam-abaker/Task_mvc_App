const express = require('express')
const taskcontroller =  require('../controllers/tasks.controller')
const Tasks =  express.Router();
    Tasks.get('/',taskcontroller.getAllTasks)
    Tasks.get('/:taskId',taskcontroller.getSingleTask)
    Tasks.post('/',taskcontroller.postTask)
    Tasks.delete('/:taskId',taskcontroller.deleteSingleTask)
    Tasks.put('/:taskId',taskcontroller.UpdatedTask)
    module.exports = Tasks;

