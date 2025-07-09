//=======================================================
// FILE: (dashboard)/components/sections/faq.tsx
//=======================================================

import Link from 'next/link';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/(landing)/components/ui/accordion';
import { cn } from '@/lib/utils';

const categories = [
  {
    title: 'Getting Started',
    questions: [
      {
        question: 'How do I upload electrical plans for analysis?',
        answer:
          'Simply drag and drop your PDF electrical plans into the upload area, or click "browse" to select files from your computer. We support PDF files up to 50MB in size.',
      },
      {
        question: 'What file formats are supported?',
        answer:
          'Currently, we support PDF files containing electrical plans and schematics. The PDF should include clear electrical drawings with component labels and circuit information for optimal analysis.',
      },
      {
        question: 'How long does the analysis take?',
        answer:
          'Most electrical plan analyses complete within 2-5 minutes, depending on the complexity and size of your drawings. You\'ll see real-time progress updates during the process.',
      },
    ],
  },
  {
    title: 'Understanding Results',
    questions: [
      {
        question: 'What do the compliance statuses mean?',
        answer:
          'PASS means your plans meet NEC requirements. Critical Issues are code violations that must be fixed. Warnings are recommendations for best practices or potential concerns that should be reviewed.',
      },
      {
        question: 'How do I read the analysis report?',
        answer:
          'The report shows an overview with pass/fail status, issue counts, and detailed findings. Each issue includes the specific NEC code reference, location in your plans, and recommended fixes.',
      },
      {
        question: 'Can I download the compliance report?',
        answer:
          'Yes, you can download detailed PDF reports or view them online. Reports include all findings, code references, and recommendations that you can share with contractors or permit authorities.',
      },
    ],
  },
  {
    title: 'Troubleshooting',
    questions: [
      {
        question: 'Why wasn\'t my plan analyzed properly?',
        answer:
          'Ensure your PDF contains clear electrical drawings with readable text and component labels. Scanned images or poorly formatted PDFs may not analyze correctly. Try uploading a higher-quality version.',
      },
      {
        question: 'What if I disagree with a compliance finding?',
        answer:
          'Our AI analyzes based on current NEC standards, but local codes may vary. Review the specific code reference provided and consult with local authorities if needed. You can also contact our support team for clarification.',
      },
      {
        question: 'How do I access my previous analyses?',
        answer:
          'Visit the "History" tab in your dashboard to view all previous analyses, download reports, and track compliance status over time.',
      },
    ],
  },
];

export const DashboardFAQ = ({
  headerTag = 'h2',
  className,
  className2,
}: {
  headerTag?: 'h1' | 'h2';
  className?: string;
  className2?: string;
}) => {
  return (
    <section className={cn('py-28 lg:py-32', className)}>
      <div className="container max-w-5xl">
        <div className={cn('mx-auto grid gap-16 lg:grid-cols-2', className2)}>
          <div className="space-y-4">
            {headerTag === 'h1' ? (
              <h1 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                Need Help?
              </h1>
            ) : (
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                Need Help?
              </h2>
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
            {categories.map((category, categoryIndex) => (
              <div key={category.title} className="">
                <h3 className="text-muted-foreground border-b py-4 font-medium">
                  {category.title}
                </h3>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`${categoryIndex}-${i}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};