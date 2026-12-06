import { createContext } from "react"

export const UserContext = createContext({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
    onOpenNewProjectForm: () => {},
    onCancelNewProjectForm: () => {},
    onSelectProject: () => {},
    onCreateProject: () => {},
    onDeleteProject: () => {},
    onAddTask: () => {},
    onDeleteTask: () => {}
})