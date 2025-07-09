import Image from 'next/image';
import Link from 'next/link';

import Marquee from 'react-fast-marquee';

import { cn } from '@/lib/utils';

const Logos = () => {
  const topRowCompanies = [
    {
      name: 'Miami-Dade WASD',
      logo: '/logos/mercury.svg',
      width: 143,
      height: 26,
      href: '#',
    },
    {
      name: 'Florida Power & Light',
      logo: '/logos/watershed.svg',
      width: 154,
      height: 31,
      href: '#',
    },
    {
      name: 'Coastal Engineering',
      logo: '/logos/retool.svg',
      width: 113,
      height: 22,
      href: '#',
    },
    {
      name: 'Brickell Construction',
      logo: '/logos/descript.svg',
      width: 112,
      height: 27,
      href: '#',
    },
  ];

  const bottomRowCompanies = [
    {
      name: 'Metro Electric Co.',
      logo: '/logos/perplexity.svg',
      width: 141,
      height: 32,
      href: '#',
    },
    {
      name: 'Sunshine Contractors',
      logo: '/logos/monzo.svg',
      width: 104,
      height: 18,
      href: '#',
    },
    {
      name: 'South Florida Engineers',
      logo: '/logos/ramp.svg',
      width: 105,
      height: 28,
      href: '#',
    },
    {
      name: 'Prime Development',
      logo: '/logos/raycast.svg',
      width: 128,
      height: 33,
      href: '#',
    },
    {
      name: 'Miami Building Dept.',
      logo: '/logos/arc.svg',
      width: 90,
      height: 28,
      href: '#',
    },
  ];

  return (
    <section className="pb-28 lg:pb-32">
      <div className="container space-y-10 lg:space-y-16">
        <div className="text-center">
          <h2 className="mb-4 text-xl font-bold text-balance md:text-2xl lg:text-3xl">
            Trusted by permit professionals across South Florida.
            <br className="max-md:hidden" />
            <span className="text-muted-foreground">
              From contractors and engineers to municipal reviewers.
            </span>
          </h2>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          {/* Top row - 4 logos */}
          <LogoRow companies={topRowCompanies} gridClassName="grid-cols-4" />

          {/* Bottom row - 5 logos */}
          <LogoRow
            companies={bottomRowCompanies}
            gridClassName="grid-cols-5"
            direction="right"
          />
        </div>
      </div>
    </section>
  );
};

export default Logos;

type Company = {
  name: string;
  logo: string;
  width: number;
  height: number;
  href: string;
};

type LogoRowProps = {
  companies: Company[];
  gridClassName: string;
  direction?: 'left' | 'right';
};
const LogoRow = ({ companies, gridClassName, direction }: LogoRowProps) => {
  return (
    <>
      {/* Desktop static version */}
      <div className="hidden md:block">
        <div
          className={cn(
            'grid items-center justify-items-center gap-x-20 lg:gap-x-28',
            gridClassName,
          )}
        >
          {companies.map((company, index) => (
            <Link href={company.href} target="_blank" key={index}>
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="object-contain transition-opacity hover:opacity-70"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile marquee version */}
      <div className="md:hidden">
        <Marquee direction={direction} pauseOnHover>
          {companies.map((company, index) => (
            <Link
              href={company.href}
              target="_blank"
              key={index}
              className="mx-8 inline-block transition-opacity hover:opacity-70"
            >
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="object-contain"
              />
            </Link>
          ))}
        </Marquee>
      </div>
    </>
  );
};