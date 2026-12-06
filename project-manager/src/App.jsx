import { useReducer } from "react";
import { UserContext } from "./store/context";
import { initialProjectState } from "./store/project-reducer";
import projectReducer from "./store/project-reducer";
import Sidebar from "./components/Sidebar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [projectsState, dispatch] = useReducer(projectReducer, initialProjectState)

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
    dispatch({
      type: 'ADD_TASK',
      payload: { id: Math.random(), text }
    })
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
