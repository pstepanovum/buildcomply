import type { FC } from 'react'

import Image from 'next/image'

import { DashedLine } from '../dashed-line'

import { cn } from '@/lib/utils'

const topItems = [
  {
    id: 'smart-templates',
    title: 'Smart permit templates.',
    description: 'Pre-configured validation rules for POC, electrical, and custom permit types.',
    images: [
      {
        id: 'template-interface',
        src: '/resource-allocation/templates.webp',
        alt: 'Permit template interface',
        width: 495,
        height: 186,
      },
    ],
    className:
      'flex-1 [&>.title-container]:mb-5 md:[&>.title-container]:mb-8 xl:[&>.image-container]:translate-x-6 [&>.image-container]:translate-x-2',
    fade: [''],
  },
  {
    id: 'replace-stack',
    title: 'Replace your permit stack.',
    description: 'No more manual reviews, paper forms, or disconnected systems.',
    images: [
      { id: 'jira-1', src: '/logos/jira.svg', alt: 'Manual processes', width: 48, height: 48 },
      { id: 'excel', src: '/logos/excel.svg', alt: 'Spreadsheets', width: 48, height: 48 },
      {
        id: 'notion',
        src: '/logos/notion.svg',
        alt: 'Document management',
        width: 48,
        height: 48,
      },
      { id: 'word', src: '/logos/word.svg', alt: 'Paper forms', width: 48, height: 48 },
      {
        id: 'monday',
        src: '/logos/monday.svg',
        alt: 'Project tracking',
        width: 48,
        height: 48,
      },
      {
        id: 'drive',
        src: '/logos/drive.svg',
        alt: 'File storage',
        width: 48,
        height: 48,
      },
      {
        id: 'jira-2',
        src: '/logos/jira.svg',
        alt: 'Review workflows',
        width: 48,
        height: 48,
      },
      { id: 'asana', src: '/logos/asana.svg', alt: 'Task management', width: 48, height: 48 },
    ],
    className:
      'flex-1 [&>.title-container]:mb-5 md:[&>.title-container]:mb-8 md:[&>.title-container]:translate-x-2 xl:[&>.title-container]:translate-x-4 [&>.title-container]:translate-x-0',
    fade: [],
  },
]

const bottomItems = [
  {
    id: 'rejection-analytics',
    title: 'Rejection analytics.',
    description: 'Learn from historical patterns to prevent common permit rejection issues.',
    images: [
      {
        id: 'analytics-interface',
        src: '/resource-allocation/graveyard.webp',
        alt: 'Rejection analytics interface',
        width: 305,
        height: 280,
      },
    ],
    className:
      '[&>.title-container]:mb-5 md:[&>.title-container]:mb-8 xl:[&>.image-container]:translate-x-6 [&>.image-container]:translate-x-2',
    fade: ['bottom'],
  },
  {
    id: 'reviewer-collaboration',
    title: 'Reviewer collaboration.',
    description: 'Streamlined communication between applicants and permit reviewers.',
    images: [
      {
        id: 'collaboration-interface',
        src: '/resource-allocation/discussions.webp',
        alt: 'Reviewer collaboration interface',
        width: 320,
        height: 103,
      },
    ],
    className:
      'justify-normal [&>.title-container]:mb-5 md:[&>.title-container]:mb-0 [&>.image-container]:flex-1 md:[&>.image-container]:place-items-center md:[&>.image-container]:-translate-y-3',
    fade: [''],
  },
  {
    id: 'realtime-validation',
    title: 'Real-time validation.',
    description: 'Instant feedback on plan compliance before submission to authorities.',
    images: [
      {
        id: 'validation-interface',
        src: '/resource-allocation/notifications.webp',
        alt: 'Real-time validation interface',
        width: 305,
        height: 280,
      },
    ],
    className:
      '[&>.title-container]:mb-5 md:[&>.title-container]:mb-8 xl:[&>.image-container]:translate-x-6 [&>.image-container]:translate-x-2',
    fade: ['bottom'],
  },
]

export const ResourceAllocation: FC = () => {
  return (
    <section id="multi-plan-support" className="pb-28 lg:pb-32">
      <div className="">
        <h2 className="container text-center text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          Streamline your permit workflows and approvals
        </h2>

        <div className="mt-8 md:mt-12 lg:mt-20">
          <DashedLine orientation="horizontal" className="container scale-x-105" />

          {/* Top Features Grid - 2 items */}
          <div className="relative container flex max-md:flex-col">
            {topItems.map((item, i) => (
              <Item key={item.id} item={item} isLast={i === topItems.length - 1} />
            ))}
          </div>
          <DashedLine orientation="horizontal" className="container max-w-7xl scale-x-110" />

          {/* Bottom Features Grid - 3 items */}
          <div className="relative container grid max-w-7xl md:grid-cols-3">
            {bottomItems.map((item, i) => (
              <Item key={item.id} item={item} isLast={i === bottomItems.length - 1} className="md:pb-0" />
            ))}
          </div>
        </div>
        <DashedLine orientation="horizontal" className="container max-w-7xl scale-x-110" />
      </div>
    </section>
  )
}

interface ItemProps {
  item: (typeof topItems)[number] | (typeof bottomItems)[number]
  isLast?: boolean
  className?: string
}

const Item: FC<ItemProps> = ({ item, isLast, className }) => {
  return (
    <div className={cn('relative flex flex-col justify-between px-0 py-6 md:px-6 md:py-8', className, item.className)}>
      <div className="title-container text-balance">
        <h3 className="inline font-semibold">{item.title} </h3>
        <span className="text-muted-foreground font-medium"> {item.description}</span>
      </div>

      {item.fade.includes('bottom') && (
        <div className="from-muted/80 absolute inset-0 z-10 bg-linear-to-t via-transparent to-transparent md:hidden" />
      )}
      {item.images.length > 4 ? (
        <div className="relative overflow-hidden">
          <div className="flex flex-col gap-5">
            {/* First row - right aligned */}
            <div className="flex translate-x-4 justify-end gap-5">
              {item.images.slice(0, 4).map((image) => (
                <div
                  key={image.id}
                  className="bg-background grid aspect-square size-16 place-items-center rounded-2xl p-2 lg:size-20">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="object-contain object-left-top"
                  />
                  <div className="from-muted/80 absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l to-transparent" />
                </div>
              ))}
            </div>
            {/* Second row - left aligned */}
            <div className="flex -translate-x-4 gap-5">
              {item.images.slice(4).map((image) => (
                <div
                  key={image.id}
                  className="bg-background grid aspect-square size-16 place-items-center rounded-2xl lg:size-20">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="object-contain object-left-top"
                  />
                  <div className="from-muted absolute inset-y-0 bottom-0 left-0 z-10 w-14 bg-linear-to-r to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="image-container grid grid-cols-1 gap-4">
          {item.images.map((image) => (
            <Image
              key={image.id}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="object-contain object-left-top"
            />
          ))}
        </div>
      )}

      {!isLast && (
        <>
          <DashedLine orientation="vertical" className="absolute top-0 right-0 max-md:hidden" />
          <DashedLine orientation="horizontal" className="absolute inset-x-0 bottom-0 md:hidden" />
        </>
      )}
    </div>
  )
}
