import type { FC } from 'react'

import Link from 'next/link'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/(landing)/components/ui/accordion'
import { cn } from '@/lib/utils'

const categories = [
  {
    id: 'buildcomply-overview',
    title: 'BuildComply Overview',
    questions: [
      {
        id: 'what-is-buildcomply',
        question: 'What is BuildComply?',
        answer:
          'BuildComply is a permit intelligence platform that automates and enhances permit approvals across all plan types. We specialize in reducing permit rejection rates and streamlining plan review workflows for POC (Point of Connection), electrical, and all other permit categories through AI-powered validation and compliance checking.',
      },
      {
        id: 'how-does-buildcomply-work',
        question: 'How does BuildComply work?',
        answer:
          'Our platform provides intelligent pre-review that validates plans before submission. We parse DWG and PDF files, perform geolocation validation using GIS data, run automated checklist compliance against local standards (like WASD requirements and NEC), and generate comprehensive reviewer packets to streamline the approval process.',
      },
      {
        id: 'what-permit-types',
        question: 'What types of permits does BuildComply support?',
        answer:
          'BuildComply supports all permit types, with specialized focus on POC permits for Miami-Dade WASD, electrical plans, and comprehensive multi-plan validation. Our system adapts to various local requirements and standards across different jurisdictions.',
      },
    ],
  },
  {
    id: 'poc-plan-review',
    title: 'POC & Plan Review Process',
    questions: [
      {
        id: 'poc-permit-approvals',
        question: 'How does BuildComply help with POC permit approvals?',
        answer:
          'We guide applicants through POC submission requirements, validate connection placement against GIS and pipe data, ensure proper cleanout spacing and lateral configuration, verify service area boundaries, and check for easement compliance - all before the application reaches WASD reviewers.',
      },
      {
        id: 'rejection-prevention',
        question: 'What common rejection issues does BuildComply prevent?',
        answer:
          'Our system catches missing or inaccurate site plans, incorrect cleanout placement, inconsistent documents, easement violations, outdated or unsealed drawings, improper restoration requirements, and connections outside service areas - filtering 80-90% of typical rejection triggers.',
      },
      {
        id: 'workflow-integration',
        question: 'How does BuildComply integrate with existing workflows?',
        answer:
          "We work collaboratively with permit reviewers to map exact workflows and decision points. Our system doesn't interfere with reviewer decisions but equips applicants with validated information and complete documentation before submission.",
      },
    ],
  },
  {
    id: 'technical-capabilities',
    title: 'Technical Capabilities',
    questions: [
      {
        id: 'file-formats',
        question: 'What file formats does BuildComply support?',
        answer:
          'BuildComply processes DWG and PDF files, extracting plan geometry, component properties, and technical specifications. We integrate with GIS data, parcel information, and pipe databases to provide comprehensive validation.',
      },
      {
        id: 'ai-learning-system',
        question: 'How does the AI learning system work?',
        answer:
          'Our platform analyzes historical permit submissions and rejection patterns to continuously improve. The system learns from past reviews to identify red flags and offer plan recommendations, becoming more accurate over time.',
      },
      {
        id: 'compliance-standards',
        question: 'What compliance standards does BuildComply check?',
        answer:
          'We validate against local standards including WASD POC requirements, National Electrical Code (NEC), municipal building codes, and jurisdiction-specific regulations. Our system adapts to different local requirements and updates as codes change.',
      },
    ],
  },
]

interface FAQProps {
  headerTag?: 'h1' | 'h2'
  className?: string
  className2?: string
}

export const FAQ: FC<FAQProps> = ({ headerTag = 'h2', className, className2 }) => {
  return (
    <section className={cn('py-28 lg:py-32', className)}>
      <div className="container max-w-5xl">
        <div className={cn('mx-auto grid gap-16 lg:grid-cols-2', className2)}>
          <div className="space-y-4">
            {headerTag === 'h1' ? (
              <h1 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Got Questions?</h1>
            ) : (
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Got Questions?</h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug font-medium lg:mx-auto">
              If you can't find what you're looking for,{' '}
              <Link href="/contact" className="underline underline-offset-4">
                get in touch
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 text-start">
            {categories.map((category) => (
              <div key={category.id} className="">
                <h3 className="text-muted-foreground border-b py-4 font-medium">{category.title}</h3>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
