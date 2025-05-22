import Notify from '@/src/components/dashboard/notification/Notify'
import PageHeader from '@/src/components/shared/PageHeader'

const page = () => {
  return (
    <div className="mx-auto h-screen overflow-hidden rounded-none bg-black-25 xl:h-[calc(100vh-32px)] xl:rounded-2xl dark:bg-black-900">
      <PageHeader>
        <p className="text-body-3 font-medium text-black-900 lg:text-body-1 dark:text-white">Notification</p>
      </PageHeader>
      <Notify />
    </div>
  )
}

export default page
