const express = require('express');

const Tasks = require('./routes/tasks.routes')
const app = express()
const port = 3000;

app.use(express.json())
app.use('/tasks',Tasks)

app.get('/', (req,res)=>{
  res.setHeader('Content-Type', 'text/html');
    res.write(`<p>app is runing.. go to <a href='http://localhost:3000/tasks/'> tasks</a></p>`)
})
app.use((req, res) => {
  res.status(404).json({
    error: 'API route not found'
  });
});
app.listen(port,()=>{
    console.log(`app is running on http://localhost:${port}...`)
});