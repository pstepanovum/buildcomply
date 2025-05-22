import { buttonVariants, Checkbox, Label } from 'keep-react'
import { cn } from 'keep-react/utils'
import Image from 'next/image';
import Link from 'next/link';
import { IEnvelope, ILock } from '../Icons/Icons'

import { Input } from '@/src/components/ui/input';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { FcGoogle } from 'react-icons/fc';

const LoginForm = () => {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col items-center space-y-0 pb-4">
        <p className="mb-1 text-xl font-bold">Sign in to your account</p>
        <p className="text-muted-foreground text-sm">
          Welcome back! Please sign in to continue.
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid gap-3">
          <Input type="email" placeholder="Enter your email" required className="h-10" />
          <Input
            type="password"
            placeholder="Enter your password"
            required
            className="h-10"
          />
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                className="border-muted-foreground"
              />
              <label
                htmlFor="remember"
                className="text-xs leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Remember me
              </label>
            </div>
            <a href="/forgot" className="text-primary text-xs font-medium">
              Forgot password?
            </a>
          </div>
          <Button type="submit" className="w-full h-10">
            Sign in
          </Button>
          <Button variant="outline" className="w-full h-10">
            <FcGoogle className="mr-2 size-4" />
            Sign in with Google
          </Button>
        </div>
        <div className="text-muted-foreground mx-auto mt-4 flex justify-center gap-1 text-xs">
          <p>Don&apos;t have an account?</p>
          <Link href="/signup" className="text-primary font-medium">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export default LoginForm