'use client'

import { LogoContext } from '@/src/context/LogoContext'
import { ReactNode, useState } from 'react'

const LogoProvider = ({ children }: { children: ReactNode }) => {
  const [project, setProject] = useState({
    logo: 'logo.svg',
    projectName: '',
  })

  return <LogoContext.Provider value={{ project, setProject }}>{children}</LogoContext.Provider>
}

export default LogoProvider
