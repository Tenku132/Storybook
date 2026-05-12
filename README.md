# Storybook Components

A clean React + TypeScript component documentation project using Storybook, Tailwind CSS, shadcn/ui, and Radix UI.

This project documents 10 reusable UI components as part of a Frontend Developer Intern task.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Radix UI
- Storybook

## Documented Components

1. Button
2. Input
3. Card
4. Badge
5. Alert
6. Dialog
7. Dropdown Menu
8. Select
9. Tabs
10. Checkbox

## Project Purpose

The purpose of this project is to build and document reusable UI components using Storybook. Each component includes a practical use case, clean preview layout, and accessibility-friendly structure.

## Features

- React + TypeScript component examples
- Storybook documentation for 10 UI components
- Tailwind CSS styling
- shadcn/ui components powered by Radix UI
- Reusable Storybook preview layout
- Accessibility addon support
- Clean component use case examples

## Getting Started

Install dependencies:

```bash
npm install
```

Run the React app:

```bash
npm run dev
```

Run Storybook:

```bash
npm run storybook
```

Storybook will usually open at:

```txt
http://localhost:6006
```

## Folder Structure

```txt
src/
  components/
    ui/
      button.tsx
      input.tsx
      card.tsx
      badge.tsx
      alert.tsx
      dialog.tsx
      dropdown-menu.tsx
      select.tsx
      tabs.tsx
      checkbox.tsx

  stories/
    ui-components.stories.tsx
```

## Component Documentation

The main Storybook documentation file is located at:

```txt
src/stories/ui-components.stories.tsx
```

Each story demonstrates a practical use case for the component, such as forms, alerts, cards, menus, and layout navigation.

## Notes

- Storybook is used to preview and document UI components in isolation.
- Tailwind CSS is used for styling and layout.
- shadcn/ui provides reusable UI components.
- Radix UI provides accessible component primitives.
- Accessibility checks are available through the Storybook Accessibility addon.
