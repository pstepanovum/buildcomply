import TaskListView from '@/app/dashboard/shared/components/shared/TaskListView'
import { TabActiveProps } from '@/app/dashboard/shared/interfaces'
import { FC } from 'react'

const ProjectTaskList: FC<TabActiveProps> = ({ activeTab }) => {
  return (
    <div data-content={activeTab} className="hidden data-[content=lists]:block">
      <TaskListView />
    </div>
  )
}

export default ProjectTaskList
