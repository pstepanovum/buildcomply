//=========================================================
// FILE: (landing)/(main)/(legal)/privacy/page.tsx
//=========================================================

'use client'

import type { FC } from 'react'

import Privacy from './privacy.mdx'

const Page: FC = () => {
  return (
    <section className="mx-auto max-w-2xl px-4 py-28 lg:pt-44 lg:pb-32">
      <article className="prose prose-lg dark:prose-invert">
        <Privacy />
      </article>
    </section>
  )
}

export default Page
