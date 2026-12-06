export const initialProjectState = {
    selectedProjectId: undefined,
    projects: [],
    tasks: []
}

export default function projectReducer(state, action) {
    if (action.type === 'ADD_TASK') {
        const newTask = {
            ...action.payload,
            projectId: state.selectedProjectId
        }
        return {
            ...state,
            tasks: [...state.tasks, newTask]
        }
    }
    if (action.type === 'DELETE_TASK') {
        return {
            ...state,
            tasks: state.tasks.filter((task) => task.id !== action.payload)
        }
    }
    if (action.type === 'SELECT_PROJECT') {
        return {
            ...state,
            selectedProjectId: action.payload
        }
    }
    if (action.type === 'START_NEW_PROJECT') {
        return {
            ...state,
            selectedProjectId: null
        }
    }
    if (action.type === 'CANCEL_NEW_PROJECT') {
        return {
            ...state,
            selectedProjectId: undefined
        }
    }
    if (action.type === 'ADD_PROJECT') {
        return {
            ...state,
            selectedProjectId: undefined,
            projects: [...state.projects, action.payload]
        }
    }
    if (action.type === 'DELETE_PROJECT') {
        return {
            ...state,
            selectedProjectId: undefined,
            projects: state.projects.filter(
                project => project.id !== state.selectedProjectId
            )
        }
    }
    return state
}