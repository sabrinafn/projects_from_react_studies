import NewTask from "./NewTask.jsx"
import { UserContext } from "../store/context";
import { useContext } from "react";

export default function Tasks() {
    const { tasks, onAddTask, onDeleteTask } = useContext(UserContext)
    return (
        <section>
            <h2
                className="text-2xl font-bold text-stone-700 mb-4"
            >
                Tasks
            </h2>
            <NewTask/>
            {tasks.length === 0 && (
                <p className="text-stone-800 my-4">
                    This project does not have any tasks yet.
                </p>
            )}
            {tasks.length > 0 && (
                <ul className="pb-4 mt-8 rounded-md bg-stone-100">
                    {tasks.map(task => (
                        <li
                            key={task.id}
                            className="flex items-center justify-between mb-2">
                            <span>{task.text}</span>
                            <button
                                className="text-stone-700 hover:text-red-500"
                                onClick={() => onDeleteTask(task.id)}>Clear</button>
                        </li>
                    ))}
                </ul>
            )}

        </section>
    )
}