'use client'
import Logout from '@/src/components/dashboard/home/Logout'
import { IBell, ICheckCircle, IHouseLine, IPlus, IList, IUser } from '@/src/components/Icons/Icons'
import { Search } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const FooterRoutes = () => {
  const pathname = usePathname()
  const routes = [
    { id: 1, name: 'Account Settings', icon: <IUser size={20} />, path: '/notification' },
    { id: 2, name: 'Notifications', icon: <IBell size={20} />, path: '/notification' },
    { id: 3, name: 'Logout', icon: <IList size={20} />, path: '/notification' },
  ]

  const isActive = (path: string) => {
    if (path === pathname || path.includes('/tasks?tab=')) {
      return true
    } else {
      return false
    }
  }

  return (
    <ul className="flex flex-col gap-y-1.5">
      {routes.map((route) => (
        <Link
          data-active={isActive(route.path)}
          key={route.id}
          href={route.path}
          className="flex h-9 items-center gap-3 rounded-md px-3 py-2 text-body-4 font-medium text-black-600 transition-all duration-300 hover:bg-[#F9F9F9] data-[active=true]:bg-[#F9F9F9] dark:text-black-300 dark:hover:bg-[#D9E9FF12] dark:data-[active=true]:bg-[#D9E9FF12]">
          <span>{route.icon}</span>
          <span>{route.name}</span>
        </Link>
      ))}
      <Search />
    </ul>
  )
}

export default FooterRoutes
