import Task from "./components/Task.jsx";
import AddTasks from "./components/AddTask.jsx";
import {useEffect, useState} from "react";
import {v4} from "uuid";
import Titule from "./components/Titule.jsx";

function App() {
    const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || [])
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks]);
    function onAddTaskSubmit(title, description) {
        const newTask = {
            id: v4(),
            title,
            description,
            isCompleted: false
        }
        setTasks([...tasks, newTask])
    }

    function onDeleteTaskClick(taskId) {
        const newTasks = tasks.filter((task) => task.id !== taskId)
        setTasks(newTasks)
    }
    
    function onTaskClick(taskId) {
        const newTasks = tasks.map(task => {
            if(taskId === task.id){
                return {...task, isCompleted: !task.isCompleted}
            }
            return task
        })
        setTasks(newTasks)
    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">
                <Titule>Gerenciador de tarefas</Titule>
                <AddTasks onAddTaskSubmit={onAddTaskSubmit}/>

                <Task tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick}/>

            </div>
        </div>
    )
}

export default App