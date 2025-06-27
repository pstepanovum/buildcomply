import MyProgressChart from '@/src/components/charts/MyProgressChart'
import DayFilterDropdown from '@/src/components/shared/DayFilterDropdown'

const MyProgress = () => {
  return (
    <div className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-body-4 font-medium text-black-600 lg:text-body-3 dark:text-black-300">My progress</p>
          <div className="relative z-50">
            <DayFilterDropdown filterTitle="This week" />
          </div>
        </div>
        <div className="mx-auto">
          <MyProgressChart />
        </div>
      </div>
      <div className="mt-auto space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-[#E9C46A]"></div>
            <p className="text-body-5 font-medium text-black-600 dark:text-black-300">Total task</p>
          </div>
          <p className="text-body-5 font-medium text-black-600 dark:text-black-300">23</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-[#F4A261]"></div>
            <p className="text-body-5 font-medium text-black-600 dark:text-black-300">Running</p>
          </div>
          <p className="text-body-5 font-medium text-black-600 dark:text-black-300">16</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-[#2A9D8F]"></div>
            <p className="text-body-5 font-medium text-black-600 dark:text-black-300">Completed</p>
          </div>
          <p className="text-body-5 font-medium text-black-600 dark:text-black-300">7</p>
        </div>
      </div>
    </div>
  )
}

export default MyProgress
