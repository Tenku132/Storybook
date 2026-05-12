import type { Meta, StoryObj } from "@storybook/react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = {
  title: "UI Components/shadcn Components",
  parameters: {
    layout: "centered",
  },
} satisfies Meta

export default meta

type Story = StoryObj

type StoryShellProps = {
  title: string
  description: string
  children: React.ReactNode
}

function StoryShell({ title, description, children }: StoryShellProps) {
  return (
    <section className="storybook-shell" aria-labelledby="storybook-title">
      <div className="storybook-shell-header">
        <p className="storybook-shell-label">Component Preview</p>
        <h2 id="storybook-title" className="storybook-shell-title">
          {title}
        </h2>
        <p className="storybook-shell-description">{description}</p>
      </div>

      <div className="storybook-shell-preview">{children}</div>
    </section>
  )
}

export const ButtonComponent: Story = {
  name: "1. Button",
  render: () => (
    <StoryShell
      title="Button"
      description="Buttons are used to trigger important user actions such as saving, submitting, deleting, or opening another interface."
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>Save changes</Button>
        <Button variant="secondary">Preview</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </div>
    </StoryShell>
  ),
}

export const InputComponent: Story = {
  name: "2. Input",
  render: () => (
    <StoryShell
      title="Input"
      description="Inputs collect short text values from users, such as names, email addresses, search queries, or form details."
    >
      <div className="storybook-form-group">
        <label htmlFor="email-input" className="storybook-form-label">
          Email address
        </label>
        <Input
          id="email-input"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
        />
        <p className="storybook-helper-text">
          Used for login, registration, profile, and contact forms.
        </p>
      </div>
    </StoryShell>
  ),
}

export const CardComponent: Story = {
  name: "3. Card",
  render: () => (
    <StoryShell
      title="Card"
      description="Cards group related information and actions inside a clear visual container."
    >
      <Card className="storybook-demo-card">
        <CardHeader>
          <CardTitle>Frontend Task</CardTitle>
          <CardDescription>
            Document reusable UI components using Storybook.
          </CardDescription>
          <CardAction>
            <Badge>Active</Badge>
          </CardAction>
        </CardHeader>

        <CardContent>
          <div className="storybook-card-panel">
            <p className="text-sm font-medium text-slate-700">Progress</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">
              10 Components
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Button className="w-full">View documentation</Button>
        </CardFooter>
      </Card>
    </StoryShell>
  ),
}

export const BadgeComponent: Story = {
  name: "4. Badge",
  render: () => (
    <StoryShell
      title="Badge"
      description="Badges communicate short status, category, role, or metadata information."
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Badge>Default</Badge>
        <Badge variant="secondary">In review</Badge>
        <Badge variant="outline">Frontend</Badge>
        <Badge variant="destructive">Urgent</Badge>
      </div>
    </StoryShell>
  ),
}

export const AlertComponent: Story = {
  name: "5. Alert",
  render: () => (
    <StoryShell
      title="Alert"
      description="Alerts communicate important messages, reminders, warnings, or system feedback."
    >
      <Alert className="storybook-alert">
        <AlertTitle>Documentation reminder</AlertTitle>
        <AlertDescription>
          Each component should have a clear preview, practical use case, and
          accessible labels where needed.
        </AlertDescription>
      </Alert>
    </StoryShell>
  ),
}

export const DialogComponent: Story = {
  name: "6. Dialog",
  parameters: {
    a11y: {
      disable: true,
    },
  },
  render: () => (
    <StoryShell
      title="Dialog"
      description="Dialogs are used for confirmations, forms, and focused user decisions without leaving the current page."
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button>Review submission</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit component documentation?</DialogTitle>
            <DialogDescription>
              This action marks the Storybook UI component documentation as
              ready for review.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Submit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </StoryShell>
  ),
}

export const DropdownMenuComponent: Story = {
  name: "7. Dropdown Menu",
  render: () => (
    <StoryShell
      title="Dropdown Menu"
      description="Dropdown menus reveal a small group of related actions from a single trigger."
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="storybook-menu-button">
            Component actions
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="center" className="w-52">
          <DropdownMenuLabel>Component Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View story</DropdownMenuItem>
          <DropdownMenuItem>Edit component</DropdownMenuItem>
          <DropdownMenuItem>Copy import path</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </StoryShell>
  ),
}

export const SelectComponent: Story = {
  name: "8. Select",
  render: () => (
    <StoryShell
      title="Select"
      description="Select components allow users to choose one option from a list of available values."
    >
      <div className="storybook-form-group">
        <label htmlFor="component-category" className="storybook-form-label">
          Component category
        </label>

        <Select>
          <SelectTrigger
            id="component-category"
            aria-label="Select component category"
          >
            <SelectValue placeholder="Select category" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="forms">Forms</SelectItem>
            <SelectItem value="feedback">Feedback</SelectItem>
            <SelectItem value="navigation">Navigation</SelectItem>
            <SelectItem value="layout">Layout</SelectItem>
          </SelectContent>
        </Select>

        <p className="storybook-helper-text">
          Useful for filters, settings, categories, and role selection.
        </p>
      </div>
    </StoryShell>
  ),
}

export const TabsComponent: Story = {
  name: "9. Tabs",
  render: () => (
    <StoryShell
      title="Tabs"
      description="Tabs organize related content into separate panels while keeping the user on the same page."
    >
      <Tabs defaultValue="overview" className="storybook-tabs">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="props">Props</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 rounded-xl border p-4">
          <p className="text-sm leading-6 text-slate-700">
            Tabs help organize component documentation into clean sections.
          </p>
        </TabsContent>

        <TabsContent value="usage" className="mt-4 rounded-xl border p-4">
          <p className="text-sm leading-6 text-slate-700">
            Use tabs when multiple sections belong to the same component.
          </p>
        </TabsContent>

        <TabsContent value="props" className="mt-4 rounded-xl border p-4">
          <p className="text-sm leading-6 text-slate-700">
            Props explain the available options and expected component behavior.
          </p>
        </TabsContent>
      </Tabs>
    </StoryShell>
  ),
}

export const CheckboxComponent: Story = {
  name: "10. Checkbox",
  render: () => (
    <StoryShell
      title="Checkbox"
      description="Checkboxes let users select one or more options, preferences, or confirmations."
    >
      <div className="storybook-checkbox-card">
        <div className="flex items-start gap-3">
          <Checkbox
            id="documentation-guidelines"
            aria-label="Accept documentation guidelines"
            className="mt-1"
          />

          <div>
            <label
              htmlFor="documentation-guidelines"
              className="font-semibold text-slate-950"
            >
              Accept documentation guidelines
            </label>

            <p className="mt-1 text-sm leading-6 text-slate-700">
              I confirm that each component has a clear preview, purpose, and
              accessible interaction.
            </p>
          </div>
        </div>
      </div>
    </StoryShell>
  ),
}