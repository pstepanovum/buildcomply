import { buttonVariants, Checkbox, Label } from 'keep-react'
import { cn } from 'keep-react/utils'
import Image from 'next/image';
import Link from 'next/link';
import { IEnvelope, ILock } from '../Icons/Icons'

import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';

const ForgotPasswordForm = () => {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col items-center space-y-0 pb-4">
        <p className="mb-1 text-xl font-bold">Reset your password</p>
        <p className="text-muted-foreground text-sm">
          Enter your email to receive a password reset link.
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid gap-3">
          <Input 
            type="email" 
            placeholder="Enter your email" 
            required 
            className="h-10" 
          />
          <Button type="submit" className="w-full h-10">
            Send reset link
          </Button>
        </div>
        <div className="text-muted-foreground mx-auto mt-4 flex justify-center gap-1 text-xs">
          <p>Remember your password?</p>
          <Link href="/login" className="text-primary font-medium">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export default ForgotPasswordForm