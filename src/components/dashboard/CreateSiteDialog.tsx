"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { slugify } from "@/lib/slug"
import { useAppStore } from "@/lib/store"

export type CreateSiteDialogValues = {
  name: string
  description?: string
}

export type CreateSiteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialName?: string
  initialDescription?: string
  // What the dialog does on submit. The caller provides this so the same
  // dialog can be used for "Create blank site" and "Clone template".
  onSubmit: (values: CreateSiteDialogValues) => void
  title?: string
  description?: string
  submitLabel?: string
}

export function CreateSiteDialog({
  open,
  onOpenChange,
  initialName = "",
  initialDescription = "",
  onSubmit,
  title = "Create a new site",
  description = "Give your site a name. You can change it later.",
  submitLabel = "Create site",
}: CreateSiteDialogProps) {
  // The parent passes a fresh `key` each time the dialog opens, so component
  // state resets via remount rather than via a useEffect. See the React docs
  // on "Resetting state with a key".
  const [name, setName] = useState(initialName)
  const [siteDescription, setSiteDescription] = useState(initialDescription)
  const [touched, setTouched] = useState(false)

  // Reactive: re-evaluates whenever sites change so the error/preview stays
  // in sync if other tabs or actions modify the store mid-dialog.
  const nameTaken = useAppStore((s) => s.siteNameExists(name.trim()))

  const trimmedName = name.trim()
  const trimmedDescription = siteDescription.trim()
  const slug = slugify(trimmedName)
  const isEmpty = trimmedName.length === 0
  const slugInvalid = !isEmpty && slug.length === 0
  const invalid = isEmpty || nameTaken || slugInvalid

  const showError = touched && !isEmpty && (nameTaken || slugInvalid)
  const showPreview = touched && !isEmpty && !nameTaken && !slugInvalid

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (invalid) return
    onSubmit({
      name: trimmedName,
      description:
        trimmedDescription.length > 0 ? trimmedDescription : undefined,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="site-name">Site name</Label>
              <Input
                id="site-name"
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (!touched) setTouched(true)
                }}
                placeholder="Mario's Cafe"
              />
              {showError ? (
                <p className="text-xs text-destructive">
                  {nameTaken
                    ? "A site with this name already exists."
                    : "Please use at least one letter or number."}
                </p>
              ) : showPreview ? (
                <p className="text-xs text-muted-foreground">
                  URL: /sites/{slug}
                </p>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="site-description">
                Description{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="site-description"
                rows={3}
                value={siteDescription}
                onChange={(e) => setSiteDescription(e.target.value)}
                placeholder="A short description to help you remember what this site is for."
              />
              <p className="text-xs text-muted-foreground">
                A short description to help you remember what this site is for.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={invalid}>
              {submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
