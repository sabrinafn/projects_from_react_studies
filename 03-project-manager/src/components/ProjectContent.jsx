import NewProject from './NewProject'
import NoProjectSelected from './NoProjectSelected'
import SelectedProject from './SelectedProject'

export default function ProjectContent({ selectedProjectId, projects, tasks }) {
  if (selectedProjectId === null) {
    return <NewProject />
  }
  if (selectedProjectId === undefined) {
    return <NoProjectSelected />
  }

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  )
  const selectedProjectTasks = tasks.filter(
    (task) => task.projectId === selectedProjectId
  )

  return (
    <SelectedProject project={selectedProject} tasks={selectedProjectTasks} />
  )
}
