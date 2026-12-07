# Contact Book

A responsive single-page contact book application developed for MTM6407 – Web Development IV at Algonquin College.

## Project Overview

Contact Book allows users to organize, search, view, add, edit, and delete personal contacts. All contact data is stored in the browser using Local Storage.

## Features

- Display contacts alphabetically by last name.
- Search contacts by first name and last name.
- View detailed contact information.
- Add new contacts with form validation.
- Edit existing contacts.
- Delete contacts with a confirmation prompt.
- Persist contact data using Local Storage.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- Vue 3
- Vue Router 4
- Vite
- JavaScript
- HTML5
- CSS3
- Local Storage

## Design System

The application features a bold minimalist design with a monochromatic colour palette, fluorescent yellow accents, strong typography, and clean layouts.

| Colour | Hex Code |
| --- | --- |
| Primary | #262626 |
| Accent | #E7F56D |
| Background | #F2F2F0 |
| Surface | #FFFFFF |
| Text | #191919 |

## Application Routes

| Route | Description |
| --- | --- |
| / | Contact list and search |
| /contacts/new | Add a new contact |
| /contacts/:id | View contact details |
| /contacts/:id/edit | Edit an existing contact |

The application uses hash-based routing with Vue Router 4.

## Installation

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Storage

All contact information is stored in the browser's Local Storage. No backend server or external database is required.

The application includes five sample contacts with fictional email addresses for demonstration purposes.

## Author

Mo Zhang

Interactive Media Design

Algonquin College

MTM6407 – Web Development IV

Fall 2026

Student ID: 041143908