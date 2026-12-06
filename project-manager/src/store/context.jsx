import { createContext } from "react"

export const UserContext = createContext({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
    onStartAddProject: () => {},
    onSelectProject: () => {},
    onAddProject: () => {},
    onDeleteProject: () => {},
    onAddTask: () => {},
    onDeleteTask: () => {},
    onCancelAddProject: () => {}
})