import ProjectBoardList from '@/src/components/dashboard/project/ProjectBoardList'
import ProjectCalendar from '@/src/components/dashboard/project/ProjectCalendar'
import ProjectFiles from '@/src/components/dashboard/project/ProjectFiles'
import ProjectMessage from '@/src/components/dashboard/project/ProjectMessage'
import ProjectOverview from '@/src/components/dashboard/project/ProjectOverview'
import ProjectSettings from '@/src/components/dashboard/project/ProjectSettings'
import ProjectTabs from '@/src/components/dashboard/project/ProjectTabs'
import ProjectTabsSidebar from '@/src/components/dashboard/project/ProjectTabsSidebar'
import ProjectTaskList from '@/src/components/dashboard/project/ProjectTaskList'
import FilterDropdown from '@/src/components/shared/FilterDropdown'
import GroupByDropdown from '@/src/components/shared/GroupByDropdown'
import PageHeader from '@/src/components/shared/PageHeader'
import SortDropdown from '@/src/components/shared/SortDropdown'
import Image from 'next/image'

const page = ({ params }: { params: { projectId: string[] } }) => {
  const projectId = params.projectId[0]
  const contentRef = params.projectId[1]
  return (
    <div className="overflow-hidden bg-white xl:rounded-2xl dark:bg-black-900">
      <PageHeader>
        <div className="flex items-center gap-2">
          <Image src="/images/logo/figma-design.svg" height={32} width={32} alt="figma-design" />
          <p className="text-body-3 font-medium text-black-900 lg:text-body-1 dark:text-white">Figma Design System</p>
        </div>
      </PageHeader>
      <div className="flex items-center justify-between border-b border-b-black-100 px-4 py-3 md:px-6 dark:border-b-black-700">
        <ProjectTabs projectId={projectId} contentRef={contentRef} />
        <div className="block lg:hidden">
          <ProjectTabsSidebar projectId={projectId} contentRef={contentRef} />
        </div>
        <div className="flex items-center">
          <FilterDropdown />
          <SortDropdown />
          <GroupByDropdown />
          <ProjectSettings />
        </div>
      </div>
      <ProjectOverview activeTab={contentRef} />
      <ProjectBoardList activeTab={contentRef} />
      <ProjectTaskList activeTab={contentRef} />
      <ProjectCalendar activeTab={contentRef} />
      <ProjectMessage activeTab={contentRef} />
      <ProjectFiles activeTab={contentRef} />
    </div>
  )
}

export default page
