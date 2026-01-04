const fs = require('fs').promises;
const { error } = require('console');
const path = require('path')
const filePath = path.join(__dirname, '../models/adam.json');
 async function loadTasks(){
    let theTasks;
    try{
        const tasks = await  fs.readFile(filePath, {encoding:'utf-8'});
       theTasks =  JSON.parse(tasks);
       if(!theTasks){
        return [];
    }
      return theTasks
    }
 
    catch(error){
        console.error(error)
    }
         
   
}
async function getTask(taskId){
    let id = taskId - 1;
    let tasks =  await loadTasks();
      if(!tasks[taskId]){
        return false;
    }
    return tasks[id];
}


async function deletTask(taskId){
   
    let tasks = await loadTasks();
    if(!tasks[taskId]){
        return false;
    }
    tasks.splice(taskId,1);
   await  fs.writeFile(filePath,JSON.stringify(tasks, null, 2));
    loadTasks()
    
}
async function getAllTasks(req,res){
    let tasks = await loadTasks()
    let data = tasks.map((ele,index,arr)=>{
        return {id : `${index + 1}`,task : `${ele}`}
    });
     res.json(data)
};
async function getSingleTask(req,res){
    const taskId = req.params.taskId;
       let  theId = Number(taskId)
    if(!taskId || !Number.isInteger(theId)){
       return  res.status(400).json({"error":"the Id not found or not valid"})
    }
        let theData = await getTask( theId )
    if(theData === false){
        return res.status(400).json({"error":"sorry task not found"})
    }
    let data = {id: theId , theTask : theData }
    res.json(data)
}
async function addTask(task){
    let tasks = await loadTasks();
    tasks.push(task)
    await fs.writeFile(filePath,JSON.stringify(tasks, null, 2));

}
async function postTask(req,res){
    let task = req.body.task
     addTask(task)
    res.send('task added successfully')
}
async function deleteSingleTask(req,res){
    const taskId = req.params.taskId;
    let  theId = Number(taskId)

         if(!taskId || !Number.isInteger(theId)){
         return res.status(400).json({"error":"the Id not found or not valid"})
         }
            let id = theId - 1;
            let success = await deletTask(id)
            if(success === false){
                return res.status(400).json({"error":"task not found to delete"})
            }
      res.send('task deleted successfully')
}


async function updateTask(newTask,taskId){
    try{
      let id = taskId - 1;
      let  tasks =  await loadTasks();

         if(!tasks[id]){
            return false;
            }

  tasks[id] = newTask;
    await fs.writeFile(filePath,JSON.stringify(tasks, null, 2));

}
catch(error){
    console.log(error)
}
return true
}
async function UpdatedTask(req,res){
     const taskId = req.params.taskId;
        let  theId = Number(taskId);

        let task = req.body.task;
        let theData =  updateTask(task,theId);

            if(theData === false){
                  return res.status(400).json({"error":"sorry task not found"})
                 }
        res.send("task updated successfully!")

}
module.exports = {
    deleteSingleTask,
   postTask,
     getSingleTask,
     getAllTasks,
     UpdatedTask
}