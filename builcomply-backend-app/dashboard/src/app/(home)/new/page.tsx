"use client"

import PageHeader from '@/src/components/shared/PageHeader'
import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'

const NewApplication = () => {
  const [selectedOption, setSelectedOption] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Selected option:', selectedOption)
    // Handle survey submission here
  }

  const applicationTypes = [
    { value: 'web', label: 'Web Application' },
    { value: 'mobile', label: 'Mobile Application' },
    { value: 'desktop', label: 'Desktop Application' },
    { value: 'api', label: 'API Service' },
    { value: 'other', label: 'Other' }
  ]

  return (
    <div className="mx-auto overflow-hidden rounded-none bg-white xl:rounded-2xl dark:bg-black">
      <PageHeader>
        <p className="text-body-3 font-medium text-black-900 lg:text-body-1 dark:text-white">New Application</p>
      </PageHeader>
      
      {/* Survey Section */}
      <div className="flex items-center justify-center min-h-[60vh] p-8">
        <Card className="w-full max-w-md">
          <CardHeader className="flex flex-col items-center space-y-0 pb-4">
            <p className="mb-1 text-xl font-bold">Create New Application</p>
            <p className="text-muted-foreground text-sm">
              What type of application would you like to create?
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <form onSubmit={handleSubmit}>
              <div className="grid gap-3">
                {applicationTypes.map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center p-3 border rounded-md cursor-pointer transition-colors hover:bg-muted/50 ${
                      selectedOption === option.value 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border'
                    }`}
                  >
                    <input
                      type="radio"
                      name="applicationType"
                      value={option.value}
                      checked={selectedOption === option.value}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3 h-4 w-4 text-primary"
                    />
                    <span className="font-medium text-sm">
                      {option.label}
                    </span>
                  </label>
                ))}
                
                <Button 
                  type="submit" 
                  disabled={!selectedOption}
                  className="w-full h-10 mt-2"
                >
                  Continue
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default NewApplication