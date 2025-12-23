import React, { useState } from 'react'

const App = () => {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (task.trim() === '') return
    setTasks([...tasks, task])
    setTask('')
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  return (
    <>
      
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Todo App</span>
        </div>
      </nav>

     
      <div className="container d-flex justify-content-center mt-5">
        <div
          className="bg-light p-4 rounded shadow"
          style={{ width: '100%', maxWidth: '500px' }}
        >
         
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTask}>
              Add Task
            </button>
          </div>

          
          <ul className="list-group">
            {tasks.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
