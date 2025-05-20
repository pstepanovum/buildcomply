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
    title: 'BuildComply Overview',
    questions: [
      {
        question: 'What is BuildComply?',
        answer:
          'BuildComply is an innovative software company specializing in automated electrical permit verification through an AI-powered platform that integrates with DWG files. We streamline the electrical permitting process for contractors, building owners, and permit authorities, reducing verification time and costs while ensuring regulatory compliance.',
      },
      {
        question: 'How does BuildComply work?',
        answer:
          'Our platform leverages the AEC3PO ontology and advanced Large Language Models (LLMs) to extract data from electrical plans, check compliance with standards like the National Electrical Code (NEC), and generate actionable reports identifying issues and recommending fixes.',
      },
      {
        question: 'What are BuildComply\'s goals?',
        answer:
          'We aim to become a leader in automated compliance checking by 2027, targeting the growing demand for efficient permitting solutions in the AEC industry.',
      },
    ],
  },
  {
    title: 'Technical Process',
    questions: [
      {
        question: 'How does BuildComply extract data from DWG files?',
        answer:
          'We use AutoCAD APIs (e.g., AutoLISP, .NET) or tools like Autodesk Forge to extract data (e.g., component properties, wiring connections) from DWG files into JSON/CSV formats.',
      },
      {
        question: 'How does BuildComply handle compliance checking?',
        answer:
          'We transform extracted data into RDF/Turtle or IFC formats compatible with AEC3PO, map DWG data to the ontology, encode electrical codes like NEC as rules, and then execute compliance checks using SPARQL queries or BCRL tools.',
      },
      {
        question: 'What tools does BuildComply use?',
        answer:
          'Our technology stack includes AutoCAD, Autodesk Forge, Python (with libraries like rdflib and pandas), and Protégé for ontology management.',
      },
    ],
  },
  {
    title: 'Implementation',
    questions: [
      {
        question: 'How are electrical codes implemented in BuildComply?',
        answer:
          'We model electrical codes (e.g., NEC, local standards) in AEC3PO, defining rules like "minimum conductor size" using aec3po:NumericalCheckStatement and other ontology structures.',
      },
      {
        question: 'What type of reports does BuildComply generate?',
        answer:
          'We generate comprehensive compliance reports using aec3po:ComplianceVerificationReport structure, which are converted to PDF/HTML formats for easy access by stakeholders. These reports identify compliance issues and recommend fixes.',
      },
    ],
  },
];

export const FAQ = ({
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
                Got Questions?
              </h1>
            ) : (
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                Got Questions?
              </h2>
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