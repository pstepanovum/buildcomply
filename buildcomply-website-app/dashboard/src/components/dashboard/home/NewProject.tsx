'use client'
import { IconX, IPlus } from '@/src/components/Icons/Icons'
import { Modal, ModalAction, ModalContent, ModalTitle } from 'keep-react'
import { useState } from 'react'
import NewProjectContent from './NewProjectContent'
import { Button } from '@/src/components/ui/button'

const NewProject = () => {
  const [open, setOpen] = useState(false)
  return (
    <Modal showCloseIcon={false} open={open} onOpenChange={setOpen}>
      <ModalAction asChild>
        <Button className="hidden gap-1 pr-6 lg:flex" size="sm">
          <IPlus className="size-5 text-white" />
          New Project
        </Button>
      </ModalAction>
      <ModalAction asChild>
        <Button className="flex gap-1 pr-5 lg:hidden" size="sm">
          <IPlus className="size-4 text-white" />
          New Project
        </Button>
      </ModalAction>
      <ModalContent className="flex w-full max-w-[809px] flex-col items-start justify-between overflow-auto rounded-2xl p-0">
        <div className="flex w-full items-center justify-between border-b border-b-black-100 px-6 py-4 dark:border-b-black-800">
          <ModalTitle className="text-body-1 font-medium text-black-900">New Project</ModalTitle>
          <button onClick={() => setOpen(false)} className="rounded-full bg-black-50 p-2 dark:bg-black-800">
            <IconX className="size-4 text-black-600 dark:text-black-300" />
          </button>
        </div>
        <NewProjectContent />
        <div className="flex w-full items-center justify-between border-t border-t-black-100 px-6 py-3 dark:border-t-black-800">
          <Button onClick={() => setOpen(false)} color="secondary">
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Update</Button>
        </div>
      </ModalContent>
    </Modal>
  )
}

export default NewProject
