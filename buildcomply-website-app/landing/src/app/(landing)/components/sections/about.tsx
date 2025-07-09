//===========================================================
// FILE: (landing)/components/sections/about.tsx
//===========================================================

import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/app/(landing)/components/ui/button';
import { cn } from '@/lib/utils';

const About = () => {
  return (
    <section className="container mt-10 flex max-w-5xl flex-col-reverse gap-8 md:mt-14 md:gap-14 lg:mt-20 lg:flex-row lg:items-end">
      {/* Images Left - Text Right */}
      <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
        <ImageSection
          images={[
            { src: '/about/1.webp', alt: 'Engineers reviewing permit plans with BuildComply' },
            { src: '/about/2.webp', alt: 'AI-powered permit validation interface' },
          ]}
          className="xl:-translate-x-10"
        />

        <TextSection
          title="Our vision"
          paragraphs={[
            'BuildComply was founded in 2023 with a mission to revolutionize permit approvals through AI-powered intelligence. Based in Miami\'s innovation hub, our platform serves the complex permit landscape of South Florida, starting with POC permits for Miami-Dade WASD and expanding to all permit types.',
            'As a team of engineers, software developers, and permit compliance experts, we maintain a sharp focus on solving real-world permitting challenges. We understand the frustration of rejection cycles and build technology that prevents them before they happen.',
            'If you\'re passionate about transforming construction technology and permit automation, we\'d love to hear from you.'
          ]}
          ctaButton={{
            href: '/signup',
            text: 'Join our team',
          }}
        />
      </div>

      {/* Text Left - Images Right */}
      <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
        <TextSection
          paragraphs={[
            "At BuildComply, we're dedicated to eliminating the bottlenecks in permit approvals. Our permit intelligence platform automatically validates POC, electrical, and all plan types against local standards like WASD requirements and NEC, reducing rejection rates by 80-90%.",
            "We obsess over accuracy and usability - every feature is designed with input from permit professionals. Our technology integrates GIS data with plan validation while delivering comprehensive compliance reports that identify issues and recommend fixes before submission.",
            "Since our launch, we've helped hundreds of projects navigate complex permitting requirements with confidence. Your project's success is our success - we stand behind our technology with industry-leading support and continuous learning from permit patterns."
          ]}
        />
        <ImageSection
          images={[
            { src: '/about/3.webp', alt: 'Multi-plan permit analysis dashboard' },
            { src: '/about/4.webp', alt: 'GIS-integrated compliance validation' },
          ]}
          className="hidden lg:flex xl:translate-x-10"
        />
      </div>
    </section>
  );
};

export default About;

interface ImageSectionProps {
  images: { src: string; alt: string }[];
  className?: string;
}

export function ImageSection({ images, className }: ImageSectionProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {images.map((image, index) => (
        <div
          key={index}
          className="relative aspect-[2/1.5] overflow-hidden rounded-2xl"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

interface TextSectionProps {
  title?: string;
  paragraphs: string[];
  ctaButton?: {
    href: string;
    text: string;
  };
}

export function TextSection({
  title,
  paragraphs,
  ctaButton,
}: TextSectionProps) {
  return (
    <div className="flex-1 space-y-4 text-lg font-medium md:space-y-6">
      {title && <h2 className="text-primary text-4xl font-medium">{title}</h2>}
      <div className="text-muted-foreground max-w-xl space-y-6">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      {ctaButton && (
        <div className="mt-8">
          <Link href={ctaButton.href as any}>
            <Button size="lg">{ctaButton.text}</Button>
          </Link>
        </div>
      )}
    </div>
  );
}