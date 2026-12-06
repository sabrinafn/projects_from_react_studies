import { useState } from "react"
import { UserContext } from "../store/context";
import { useContext } from "react";
import Button from "./Button.jsx"

export default function NewTask() {
    const { onAddTask } = useContext(UserContext)
    const [enteredTask, setEnteredTask] = useState('')

    function handleChange(event) {
        setEnteredTask(event.target.value);
    }

    function handleClick() {
        if (enteredTask.trim() === "") {
            return
        }
        onAddTask(enteredTask)
        setEnteredTask("")
    }
    return (
        <div className="flex items-center gap-4">
            <input 
            type="text" 
            className="w-64 px-2 py-1 rounded-sm bg-stone-200"  
            onChange={handleChange} 
            value={enteredTask} />
            <Button
            variant="primary"
            onClick={handleClick}>
                Add Task
            </Button>
        </div>
    )
}