//=======================================================
// FILE: (landing)/components/sections/contact.tsx
//=======================================================

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { DashedLine } from '../dashed-line';
import { Button } from '@/app/(landing)/components/ui/button';
import { Input } from '@/app/(landing)/components/ui/input';
import { Label } from '@/app/(landing)/components/ui/label';
import { Textarea } from '@/app/(landing)/components/ui/textarea';

const contactInfo = [
  {
    title: 'Corporate office',
    content: (
      <p className="text-muted-foreground mt-3">
        Brickell District
        <br />
        Miami, FL 33131
      </p>
    ),
  },
  {
    title: 'Email us',
    content: (
      <div className="mt-3">
        <div>
          <p className="">Careers</p>
          <Link
            href="mailto:careers@buildcomply.com"
            className="text-muted-foreground hover:text-foreground"
          >
            careers@buildcomply.com
          </Link>
        </div>
        <div className="mt-1">
          <p className="">Support</p>
          <Link
            href="mailto:support@buildcomply.com"
            className="text-muted-foreground hover:text-foreground"
          >
            support@buildcomply.com
          </Link>
        </div>
      </div>
    ),
  },
  {
    title: 'Follow us',
    content: (
      <div className="mt-3 flex gap-6 lg:gap-10">
        <Link href="#" className="text-muted-foreground hover:text-foreground">
          <Facebook className="size-5" />
        </Link>
        <Link href="#" className="text-muted-foreground hover:text-foreground">
          <Twitter className="size-5" />
        </Link>
        <Link href="#" className="text-muted-foreground hover:text-foreground">
          <Linkedin className="size-5" />
        </Link>
      </div>
    ),
  },
];

interface ContactFormData {
  fullName: string;
  workEmail: string;
  companyName: string;
  description: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    description: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Add document to Firestore
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'unread'
      });

      setSubmitStatus('success');
      // Reset form
      setFormData({
        fullName: '',
        workEmail: '',
        companyName: '',
        description: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-28 lg:py-32 lg:pt-44">
      <div className="container max-w-2xl">
        <h1 className="text-center text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
          Contact BuildComply
        </h1>
        <p className="text-muted-foreground mt-4 text-center leading-snug font-medium lg:mx-auto">
          Get in touch about our permit intelligence platform for POC, electrical, and all permit types.
        </p>

        <div className="mt-10 flex justify-between gap-8 max-sm:flex-col md:mt-14 lg:mt-20 lg:gap-12">
          {contactInfo.map((info, index) => (
            <div key={index}>
              <h2 className="font-medium">{info.title}</h2>
              {info.content}
            </div>
          ))}
        </div>

        <DashedLine className="my-12" />

        {/* Inquiry Form */}
        <div className="mx-auto">
          <h2 className="text-lg font-semibold">Inquiries</h2>
          
          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div className="mt-4">
              <p className="text-green-600">
                Thank you for your message! We'll get back to you soon.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mt-4">
              <p className="text-red-600">
                Something went wrong. Please try again later.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label>Full name</Label>
              <Input 
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="First and last name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Work email address</Label>
              <Input 
                name="workEmail"
                value={formData.workEmail}
                onChange={handleInputChange}
                placeholder="me@company.com" 
                type="email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>
                Company name{' '}
                <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input 
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="Company name"
              />
            </div>
            <div className="space-y-2">
              <Label>
                What best describes you?{' '}
                <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="e.g. Engineer, Contractor, WASD Reviewer, Building Official"
              />
            </div>
            <div className="space-y-2">
              <Label>Your message</Label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us about your permit review challenges or automation needs"
                className="min-h-[120px] resize-none"
                required
              />
            </div>

            <div className="flex justify-end">
              <Button 
                size="lg" 
                type="submit" 
                disabled={isSubmitting}
                className=""
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}