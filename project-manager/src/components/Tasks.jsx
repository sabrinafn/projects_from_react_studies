import NewTask from "./NewTask.jsx"
import { UserContext } from "../store/context";
import { useContext } from "react";
import Button from "./Button"

export default function Tasks({ tasks }) {
    const { onDeleteTask } = useContext(UserContext)
    return (
        <section>
            <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
            <NewTask />
            {tasks.length === 0 && (
                <p className="text-stone-800 my-4">
                    This project does not have any tasks yet.
                </p>
            )}
            {tasks.length > 0 && (
                <ul className="p-4 mt-8 rounded-md bg-stone-100">
                    {tasks.map(task => (
                        <li
                            key={task.id}
                            className="flex items-center justify-between mb-2">
                            <span>{task.text}</span>
                            <Button
                                variant="secondary"
                                onClick={() => onDeleteTask(task.id)}>Clear</Button>
                        </li>
                    ))}
                </ul>
            )}

        </section>
    )
}