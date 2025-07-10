import React, { FC } from 'react'

import Image from 'next/image'

const team = [
  {
    name: 'Alejandro Barriga',
    role: 'CEO & Founder',
    image: '/team/alejandro-barriga.webp',
  },
  {
    name: 'Pavel Stepanov',
    role: 'CTO & AI Developer',
    image: '/team/pavel-stepanov.webp',
  },
  {
    name: 'Brian Park',
    role: 'Business Development',
    image: '/team/brian-park.webp',
  },
  {
    name: 'Brandon Nunez',
    role: 'Finance & Growth',
    image: '/team/brandon-nunez.webp',
  },
  {
    name: 'Naomi Ghaliai',
    role: 'Real Estate & Data Analysis',
    image: '/team/naomi-ghaliai.webp',
  },
  {
    name: 'Sam Mitchel',
    role: 'Business Technology',
    image: '/team/sam-mitchel.webp',
  },
]

export const Team: FC = () => {
  return (
    <section className="container max-w-5xl py-12">
      <h2 className="text-primary text-4xl font-medium tracking-wide">Our team</h2>
      <div className="mt-8 grid grid-cols-2 gap-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {team.map((member) => (
          <div key={member.name} className="">
            <Image
              src={member.image}
              alt={member.name}
              width={120}
              height={120}
              className="aspect-square rounded-full object-cover"
            />
            <h3 className="mt-3 font-semibold">{member.name}</h3>
            <p className="text-muted-foreground">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
