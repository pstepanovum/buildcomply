import Image from 'next/image';

import { ArrowRight } from 'lucide-react';

import { DashedLine } from '../dashed-line';

import { Button } from '@/app/(landing)/components/ui/button';
import { Card, CardContent } from '@/app/(landing)/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/app/(landing)/components/ui/carousel';
import { cn } from '@/lib/utils';

const items = [
  {
    quote: "BuildComply reduced our permit approval time by 40% on the first project.",
    author: 'Amy Chase',
    role: 'Project Manager',
    company: 'Atlas Electric',
    image: '/testimonials/amy-chase.webp',
  },
  {
    quote: 'The automated NEC compliance checks caught issues we would have missed.',
    author: 'Jonas Kotara',
    role: 'Lead Electrical Engineer',
    company: 'Volt Systems',
    image: '/testimonials/jonas-kotara.webp',
  },
  {
    quote: 'Getting permits approved used to be our biggest bottleneck. Not anymore.',
    author: 'Kevin Yam',
    role: 'Founder',
    company: 'Power Design Co.',
    image: '/testimonials/kevin-yam.webp',
  },
  {
    quote: 'The DWG integration saved us countless hours of manual verification.',
    author: 'Kundo Marta',
    role: 'Building Inspector',
    company: 'Metro Code Authority',
    image: '/testimonials/kundo-marta.webp',
  },
  {
    quote: "BuildComply reduced our permit approval time by 40% on the first project.",
    author: 'Amy Chase',
    role: 'Project Manager',
    company: 'Atlas Electric',
    image: '/testimonials/amy-chase.webp',
  },
  {
    quote: 'The automated NEC compliance checks caught issues we would have missed.',
    author: 'Jonas Kotara',
    role: 'Lead Electrical Engineer',
    company: 'Volt Systems',
    image: '/testimonials/jonas-kotara.webp',
  },
  {
    quote: 'Getting permits approved used to be our biggest bottleneck. Not anymore.',
    author: 'Kevin Yam',
    role: 'Founder',
    company: 'Power Design Co.',
    image: '/testimonials/kevin-yam.webp',
  },
  {
    quote: 'The DWG integration saved us countless hours of manual verification.',
    author: 'Kundo Marta',
    role: 'Building Inspector',
    company: 'Metro Code Authority',
    image: '/testimonials/kundo-marta.webp',
  },
];

export const Testimonials = ({
  className,
  dashedLineClassName,
}: {
  className?: string;
  dashedLineClassName?: string;
}) => {
  return (
    <>
      <section className={cn('py-28 lg:py-32', className)}>
        <div className="container">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
              Trusted by electrical professionals
            </h2>
            <p className="text-muted-foreground max-w-md leading-snug font-medium">
              BuildComply accelerates the permitting process for contractors,
              engineers, and building officials by automating compliance verification
              and identifying issues before submission.
            </p>
            <Button variant="outline" className="shadow-md">
              Read our Success Stories <ArrowRight className="size-4" />
            </Button>
          </div>

          <div className="relative mt-8 -mr-[max(3rem,calc((100vw-80rem)/2+3rem))] md:mt-12 lg:mt-20">
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="">
                {items.map((testimonial, index) => (
                  <CarouselItem
                    key={index}
                    className="xl:basis-1/3.5 grow basis-4/5 sm:basis-3/5 md:basis-2/5 lg:basis-[28%] 2xl:basis-[24%]"
                  >
                    <Card className="bg-muted h-full overflow-hidden border-none">
                      <CardContent className="flex h-full flex-col p-0">
                        <div className="relative h-[288px] lg:h-[328px]">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.author}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between gap-10 p-6">
                          <blockquote className="text-primary font-sans text-lg leading-none! font-medium md:text-xl lg:text-2xl">
                            {testimonial.quote}
                          </blockquote>
                          <div className="space-y-0.5">
                            <div className="font-semibold">
                              {testimonial.author}, {testimonial.role}
                            </div>
                            <div className="text-muted-foreground text-sm">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-8 flex gap-3">
                <CarouselPrevious className="bg-muted hover:bg-muted/80 static size-14.5 translate-x-0 translate-y-0 transition-colors [&>svg]:size-6 lg:[&>svg]:size-8" />
                <CarouselNext className="bg-muted hover:bg-muted/80 static size-14.5 translate-x-0 translate-y-0 transition-colors [&>svg]:size-6 lg:[&>svg]:size-8" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>
      <DashedLine
        orientation="horizontal"
        className={cn('mx-auto max-w-[80%]', dashedLineClassName)}
      />
    </>
  );
};