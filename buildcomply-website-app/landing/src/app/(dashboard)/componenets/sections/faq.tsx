//=======================================================
// FILE: (dashboard)/components/sections/faq.tsx
//=======================================================

import type { FC } from 'react'

import Link from 'next/link'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/(landing)/components/ui/accordion'
import { cn } from '@/lib/utils'

const categories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    questions: [
      {
        id: 'upload-plans',
        question: 'How do I upload electrical plans for analysis?',
        answer:
          'Simply drag and drop your PDF electrical plans into the upload area, or click "browse" to select files from your computer. We support PDF files up to 50MB in size.',
      },
      {
        id: 'file-formats',
        question: 'What file formats are supported?',
        answer:
          'Currently, we support PDF files containing electrical plans and schematics. The PDF should include clear electrical drawings with component labels and circuit information for optimal analysis.',
      },
      {
        id: 'analysis-time',
        question: 'How long does the analysis take?',
        answer:
          "Most electrical plan analyses complete within 2-5 minutes, depending on the complexity and size of your drawings. You'll see real-time progress updates during the process.",
      },
    ],
  },
  {
    id: 'understanding-results',
    title: 'Understanding Results',
    questions: [
      {
        id: 'compliance-statuses',
        question: 'What do the compliance statuses mean?',
        answer:
          'PASS means your plans meet NEC requirements. Critical Issues are code violations that must be fixed. Warnings are recommendations for best practices or potential concerns that should be reviewed.',
      },
      {
        id: 'read-report',
        question: 'How do I read the analysis report?',
        answer:
          'The report shows an overview with pass/fail status, issue counts, and detailed findings. Each issue includes the specific NEC code reference, location in your plans, and recommended fixes.',
      },
      {
        id: 'download-report',
        question: 'Can I download the compliance report?',
        answer:
          'Yes, you can download detailed PDF reports or view them online. Reports include all findings, code references, and recommendations that you can share with contractors or permit authorities.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    questions: [
      {
        id: 'plan-not-analyzed',
        question: "Why wasn't my plan analyzed properly?",
        answer:
          'Ensure your PDF contains clear electrical drawings with readable text and component labels. Scanned images or poorly formatted PDFs may not analyze correctly. Try uploading a higher-quality version.',
      },
      {
        id: 'disagree-finding',
        question: 'What if I disagree with a compliance finding?',
        answer:
          'Our AI analyzes based on current NEC standards, but local codes may vary. Review the specific code reference provided and consult with local authorities if needed. You can also contact our support team for clarification.',
      },
      {
        id: 'access-previous',
        question: 'How do I access my previous analyses?',
        answer:
          'Visit the "History" tab in your dashboard to view all previous analyses, download reports, and track compliance status over time.',
      },
    ],
  },
]

interface DashboardFAQProps {
  headerTag?: 'h1' | 'h2'
  className?: string
  className2?: string
}

export const DashboardFAQ: FC<DashboardFAQProps> = ({ headerTag = 'h2', className, className2 }) => {
  return (
    <section className={cn('py-28 lg:py-32', className)}>
      <div className="container max-w-5xl">
        <div className={cn('mx-auto grid gap-16 lg:grid-cols-2', className2)}>
          <div className="space-y-4">
            {headerTag === 'h1' ? (
              <h1 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Need Help?</h1>
            ) : (
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Need Help?</h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug font-medium lg:mx-auto">
              Learn how to use the dashboard effectively.{' '}
              <Link href="/contact" className="underline underline-offset-4">
                Contact support
              </Link>{' '}
              if you need additional assistance.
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
