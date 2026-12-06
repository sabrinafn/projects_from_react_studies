import Sidebar from "./components/Sidebar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import { useReducer } from "react";
import SelectedProject from "./components/SelectedProject";
import { UserContext } from "./store/context";

function projectReducer(state, action) {
  if (action.type === 'ADD_TASK') {
    const taskId = Math.random()
    const newTask = {
      id: taskId,
      text: action.payload,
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

function App() {

  const [projectsState, dispatch] = useReducer(projectReducer, {
    selectedProjectId: undefined,
    projects: [],
    tasks: []
  })

  const projectCtx = {
    projects: projectsState.projects,
    selectedProjectId: projectsState.selectedProjectId,
    tasks: projectsState.tasks,
    onOpenNewProjectForm: handleOpenNewProjectForm,
    onCancelNewProjectForm: handleCancelNewProjectForm,
    onSelectProject: handleSelectProject,
    onCreateProject: handleCreateProject,
    onDeleteProject: handleDeleteProject,
    onAddTask: handleAddTask,
    onDeleteTask: handleDeleteTask
  }

  function handleAddTask(text) {
    dispatch({ type: 'ADD_TASK', payload: text })
  }

  function handleDeleteTask(taskId) {
    dispatch({ type: 'DELETE_TASK', payload: taskId })
  }

  function handleSelectProject(id) {
    dispatch({ type: 'SELECT_PROJECT', payload: id })
  }

  function handleOpenNewProjectForm() {
    dispatch({ type: 'START_NEW_PROJECT' })
  }

  function handleCancelNewProjectForm() {
    dispatch({ type: 'CANCEL_NEW_PROJECT' })
  }

  function handleCreateProject(projectData) {
    dispatch({
      type: 'ADD_PROJECT',
      payload: { ...projectData, id: Math.random() }
    })
  }

  function handleDeleteProject() {
    dispatch({ type: 'DELETE_PROJECT' })
  }

  const selectedProject = projectsState.projects.find(project => project.id === projectsState.selectedProjectId)
  const selectedProjectTasks = projectsState.tasks.filter(task => task.projectId === projectsState.selectedProjectId)
  let content = (
    <SelectedProject
      project={selectedProject}
      tasks={selectedProjectTasks} />
  )

  if (projectsState.selectedProjectId === null) {
    content = <NewProject />
  } else if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected />
  }

  return (
    <UserContext value={projectCtx}>
      <main className="h-screen my-8 flex gap-8">
        <Sidebar />
        {content}
      </main>
    </UserContext>
  )
}

export default App;
