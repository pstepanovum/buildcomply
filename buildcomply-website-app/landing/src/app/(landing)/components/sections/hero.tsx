import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { ArrowRight, Blend, ChartNoAxesColumn, CircleDot, Diamond } from 'lucide-react'

import { DashedLine } from '../dashed-line'

import { Button } from '@/app/(landing)/components/ui/button'

const features = [
  {
    title: 'Plan Validation',
    description: 'AI-powered pre-review validates POC, electrical, and all permit types before submission.',
    icon: CircleDot,
  },
  {
    title: 'GIS Integration',
    description: 'Location-aware compliance checking with parcel and infrastructure data.',
    icon: Blend,
  },
  {
    title: 'Smart Compliance',
    description: 'Automated checklist verification against WASD, NEC, and local standards.',
    icon: Diamond,
  },
  {
    title: 'Approval Analytics',
    description: 'Comprehensive reports identifying issues and streamlining approvals.',
    icon: ChartNoAxesColumn,
  },
]

const Hero: FC = () => {
  return (
    <section className="py-28 lg:py-32 lg:pt-44">
      <div className="container flex flex-col justify-between gap-8 md:gap-14 lg:flex-row lg:gap-20">
        {/* Left side - Main content */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl md:whitespace-nowrap lg:text-6xl">
            Streamline permit approvals.
          </h1>

          <p className="text-muted-foreground mt-5 font-sans text-2xl font-medium md:text-3xl lg:text-4xl">
            BuildComply reduces rejection rates by 80-90% with AI-powered permit intelligence for all plan types.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/signup">
              <Button>Get started</Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                className="from-background h-auto gap-2 bg-linear-to-r to-transparent shadow-md">
                <span className="max-w-56 truncate text-start md:max-w-none">From POC to electrical and beyond</span>
                <ArrowRight className="stroke-3" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Right side - Features */}
        <div className="relative flex flex-1 flex-col justify-center space-y-5 max-lg:pt-10 lg:ps-10">
          <DashedLine orientation="vertical" className="absolute top-0 left-0 max-lg:hidden" />
          <DashedLine orientation="horizontal" className="absolute top-0 lg:hidden" />
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="flex gap-2.5 lg:gap-5">
                <Icon className="mt-1 size-4 shrink-0 lg:size-5" />
                <div>
                  <h2 className="font-inter font-semibold">{feature.title}</h2>
                  <p className="text-muted-foreground max-w-76 text-sm">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="container mt-12 md:mt-20 lg:mt-24">
        <div className="relative mx-auto aspect-video w-full max-w-6xl">
          <Link href="/signup" className="cursor-pointer">
            <Image
              src="/hero.png"
              alt="BuildComply permit intelligence platform dashboard"
              fill
              className="rounded-3xl object-cover shadow-lg"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
