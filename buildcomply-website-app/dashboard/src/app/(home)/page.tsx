import MyProgress from '@/src/components/dashboard/home/MyProgress'
import MyTask from '@/src/components/dashboard/home/MyTask'
import Notes from '@/src/components/dashboard/home/Notes'
import ProjectOverview from '@/src/components/dashboard/home/ProjectOverview'
import TeamProgress from '@/src/components/dashboard/home/TeamProgress'
import PageHeader from '@/src/components/shared/PageHeader'

const page = () => {
  return (
    <div className="mx-auto overflow-hidden rounded-none bg-white xl:rounded-2xl dark:bg-black">
      <PageHeader>
        <p className="text-body-3 font-medium text-black-900 lg:text-body-1 dark:text-white">Home</p>
      </PageHeader>
      <div className="space-y-6 p-5">
        <div className="space-y-1">
          <p className="text-body-4 font-normal text-black-600 lg:text-body-3 dark:text-black-300">Tuesday, June 4</p>
          <p className="text-body-1 font-normal text-black-600 lg:text-heading-6 dark:text-black-300">
            Good afternoon, <span className="text-black-900 dark:text-white">William Jack</span>
          </p>
        </div>
        <div className="grid grid-cols-12 gap-3 xl:gap-6">
          <div className="order-1 col-span-12 rounded-2xl border border-black-100 bg-white dark:bg-black p-4 xl:p-6 laptop:col-span-8 2xl:p-6">
            <ProjectOverview />
          </div>
          <div className="order-2 col-span-12 rounded-2xl border border-black-100 bg-white dark:bg-black p-4 lg:col-span-12 xl:col-span-12 xl:p-6 laptop:col-span-4 2xl:p-6 dark:border-black-900 dark:bg-black-900">
            <MyTask />
          </div>
          <div className="order-3 col-span-12 rounded-2xl border border-black-100 bg-white dark:bg-black p-4 xl:p-6 laptop:col-span-6 2xl:p-6 dark:border-black-900 dark:bg-black-900">
            <TeamProgress />
          </div>
          <div className="order-4 col-span-12 rounded-2xl border border-black-100 bg-white dark:bg-black p-4 lg:col-span-6 xl:col-span-6 xl:p-6 laptop:col-span-3 2xl:p-6 dark:border-black-900 dark:bg-black-900">
            <MyProgress />
          </div>
          <div className="order-5 col-span-12 rounded-2xl border border-black-100 bg-white dark:bg-black p-4 lg:col-span-6 xl:col-span-6 xl:p-6 laptop:col-span-3 2xl:p-6 dark:border-black-900 dark:bg-black-900">
            <Notes />
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
