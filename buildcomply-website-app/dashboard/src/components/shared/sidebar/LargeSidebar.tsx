import LogoProvider from '@/src/provider/LogoProvider'
import { Divider } from 'keep-react'
import Link from 'next/link'
import { IInfo, ISparkle, IUserCirclePlus } from '../../Icons/Icons'
import Logo from './Logo'
import PageRoutes from './PageRoutes'
import ProjectRoutes from './ProjectRoutes'
import UserRoutes from './UserRoutes'
import FooterRoutes from './FooterRoutes'

const LargeSidebar = () => {
  return (
    <aside className="fixed z-50 hidden h-full w-[250px] space-y-6 bg-white px-4 pb-8 pt-6 xl:block dark:bg-black">
      <LogoProvider>
        <Logo />
      </LogoProvider>
      <div id="scroll-bar" className="h-full space-y-6 overflow-y-auto">
        <PageRoutes />
        <Divider className="border-t-black-900/5 dark:border-t-black-700" />
        <ProjectRoutes />
        <Divider className="border-t-black-900/5 dark:border-t-black-700" />
      </div>
    </aside>
  )
}

export default LargeSidebar
