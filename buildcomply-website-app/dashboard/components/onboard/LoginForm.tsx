import { buttonVariants, Checkbox, Label } from 'keep-react'
import { cn } from 'keep-react/utils'
import Image from 'next/image';
import Link from 'next/link';
import { IEnvelope, ILock } from '../Icons/Icons'

import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { FcGoogle } from 'react-icons/fc';

const LoginForm = () => {
  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader className="flex flex-col items-center space-y-0">
        <p className="mb-2 text-2xl font-bold">Welcome back</p>
        <p className="text-muted-foreground">
          Please enter your details.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <Input type="email" placeholder="Enter your email" required />
          <div>
            <Input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="flex justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                className="border-muted-foreground"
              />
              <label
                htmlFor="remember"
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Remember me
              </label>
            </div>
            <a href="#" className="text-primary text-sm font-medium">
              Forgot password
            </a>
          </div>
          <Button type="submit" className="mt-2 w-full">
            Create an account
          </Button>
          <Button variant="outline" className="w-full">
            <FcGoogle className="mr-2 size-5" />
            Sign up with Google
          </Button>
        </div>
        <div className="text-muted-foreground mx-auto mt-8 flex justify-center gap-1 text-sm">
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