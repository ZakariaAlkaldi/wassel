# Wessel – Delivery Orders Monitoring System

A responsive, read-only delivery orders monitoring application designed to help delivery companies organize, track, and view their orders through a clean and intuitive interface.

<a href="https://wassel-wheat.vercel.app" target="_blank" rel="noopener noreferrer">
  Live Demo
</a>

Demo: https://wassel-wheat.vercel.app

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Project Analysis](#project-analysis)
- [Proposed Solution](#proposed-solution)
- [System Design](#system-design)
- [UI/UX Design Process](#uiux-design-process)
- [Design System](#design-system)
- [Technologies & Tools](#technologies--tools)
- [Project Structure](#project-structure)
- [Core Features](#core-features)
- [Responsive Design](#responsive-design)
- [Data Structure](#data-structure)
- [Getting Started](#getting-started)
- [Project Scope](#project-scope)

---

## Project Overview

**Wessel (وصّل)** is a delivery orders monitoring system developed to provide a centralized and organized way to view and monitor delivery orders.

The application focuses on presenting order information clearly, helping employees identify new orders, orders currently being delivered, and successfully delivered orders.

The project was developed with a focus on simplicity, usability, maintainability, and responsive design.

## Problem Statement

The delivery company was relying on Microsoft Excel spreadsheets to manage and monitor its orders.

This approach created several operational challenges:

- Difficulty identifying and tracking individual orders.
- Difficulty searching for specific customer orders.
- Limited visibility into the current status of orders.
- Difficulty distinguishing between new, in-transit, and delivered orders.
- Poor usability when reviewing large amounts of order information.
- Lack of a dedicated and organized interface for monitoring operations.

The existing approach was not ideal for providing employees with a clear and efficient overview of delivery operations.

## Project Analysis

Before implementation, the problem was analyzed from a system and business perspective to identify the actual requirements and avoid introducing unnecessary functionality.

### Main Objectives

- Centralize the presentation of delivery orders.
- Make order information easy to access and understand.
- Provide efficient order searching and filtering.
- Clearly distinguish order statuses.
- Improve the overall order monitoring experience.
- Provide a consistent experience across desktop and mobile devices.

### Functional Requirements

The application is designed as a read-only monitoring system.

Its main requirements include:

| Requirement          | Description                                       |
| -------------------- | ------------------------------------------------- |
| View Orders          | Display all available delivery orders.            |
| Search               | Find orders using customer information.           |
| Filter               | Filter orders based on supported criteria.        |
| Sorting              | Organize orders by creation date or total amount. |
| Order Status         | Clearly display the current status of each order. |
| Responsive Interface | Support desktop and mobile layouts.               |

### Order Statuses

The application supports three order statuses:

| Status       | Arabic     | Description                       |
| ------------ | ---------- | --------------------------------- |
| `new`        | جديد       | Newly received orders.            |
| `on_the_way` | في الطريق  | Orders currently being delivered. |
| `delivered`  | تم التوصيل | Successfully delivered orders.    |

## Proposed Solution

The proposed solution was to replace the traditional spreadsheet-based viewing experience with a dedicated web application.

Wessel provides an organized interface that allows employees to:

- Review available orders.
- Search for customer orders.
- Filter and sort order records.
- Identify order statuses visually.
- Access order information through a responsive interface.

The solution separates data access, business utilities, application state, and UI components to keep the implementation organized and maintainable.

## System Design

The application follows a simple and modular frontend architecture.

### Architecture Overview

The application uses a local JSON file as its data source.

The data is retrieved through a dedicated service, processed using utility functions, and displayed through reusable React components.

### Data Flow

```text
orders.json
    |
    v
ordersService
    |
    v
OrdersPage
    |
    +------------------+
    |        |         |
    v        v         v
  Search  Filters   Sorting
    |        |         |
    +------------------+
             |
             v
       Processed Orders
             |
             v
          UI Layer
          /      \
         v        v
      Desktop    Mobile
       Table      Cards
```

### Architectural Principles

- Separation of concerns.
- Reusable UI components.
- Centralized data access.
- Independent utility functions.
- Strong TypeScript typing.
- Unidirectional data flow.
- Responsive presentation.

## UI/UX Design Process

The design process started after analyzing the business problem and identifying the application's requirements.

The goal was to create a clean, professional, and intuitive interface suitable for an internal delivery operations system.

### Design Workflow

1. Analyze the business problem and user needs.
2. Identify the required information and application functionality.
3. Define the system's visual direction.
4. Establish a consistent Design System.
5. Create the desktop interface.
6. Create the mobile interface.
7. Review and refine the layouts.
8. Implement the approved designs using React and Tailwind CSS.

### Design References

The following designs were created as part of the project.

#### Desktop Interface

![Wessel Desktop Interface](./ui-design/desktop.png)

#### Mobile Interface

![Wessel Mobile Interface](./ui-design/mobile.png)

#### Design System

![Wessel Design System](./ui-design/design-system.png)

## Design System

A dedicated Design System was established to maintain visual consistency throughout the application.

It defines the visual rules and reusable styling foundations used during implementation.

### Design Principles

- Simplicity and clarity.
- Consistent visual hierarchy.
- Balanced spacing.
- Readable typography.
- Subtle and harmonious colors.
- Consistent component styling.
- Clear visual distinction between order statuses.
- Responsive layouts.

### Design System Components

The Design System defines:

- Color palette.
- Typography.
- Spacing scale.
- Border radius.
- Shadows.
- Borders.
- Buttons and inputs.
- Status indicators.
- Table and card styling.
- Responsive layout guidelines.

The approved Design System documentation was used as the primary styling reference throughout development.

## Technologies & Tools

### Frontend Technologies

| Technology   | Purpose                                       |
| ------------ | --------------------------------------------- |
| React        | Building the user interface.                  |
| TypeScript   | Type safety and maintainable code.            |
| Tailwind CSS | Utility-first styling and responsive layouts. |
| JSON         | Local order data source.                      |

### Development Tools

| Tool                | Purpose                                     |
| ------------------- | ------------------------------------------- |
| Visual Studio Code  | Development environment.                    |
| Git & GitHub        | Version control and source code management. |
| Google Stitch       | UI design and interface prototyping.        |
| OpenCode            | AI-assisted development workflow.           |
| DeepSeek V4.1 Flash | AI coding model used during implementation. |

## Project Structure

The project follows a modular folder structure that separates UI components, data access, utilities, pages, and TypeScript types.

```text
src/
│
├── components/
│   ├── layout/
│   ├── orders/
│   └── ui/
│
├── data/
│   └── orders.json
│
├── services/
│   └── ordersService.ts
│
├── utils/
│   ├── orderFilters.ts
│   ├── orderSorting.ts
│   └── formatters.ts
│
├── pages/
│   └── OrdersPage.tsx
│
├── types/
│   └── order.ts
│
├── App.tsx
└── ...
```

### Folder Responsibilities

| Directory     | Responsibility                                                          |
| ------------- | ----------------------------------------------------------------------- |
| `components/` | Reusable UI components organized by purpose.                            |
| `data/`       | Contains the local JSON data source.                                    |
| `services/`   | Handles retrieving order data.                                          |
| `utils/`      | Contains reusable search, filtering, sorting, and formatting functions. |
| `pages/`      | Contains application pages and page-level state coordination.           |
| `types/`      | Contains TypeScript interfaces and type definitions.                    |

## Core Features

### 1. Orders Overview

Display available orders in an organized layout with the information required for monitoring delivery operations.

### 2. Order Search

Search through orders to find specific customer records quickly.

### 3. Order Filtering

Filter the displayed orders using the supported filtering criteria.

### 4. Order Sorting

Organize orders based on:

- Creation date: newest first.
- Creation date: oldest first.
- Total amount: highest first.
- Total amount: lowest first.

### 5. Order Status Indicators

Use clear visual indicators to distinguish between:

- New orders.
- Orders on the way.
- Delivered orders.

### 6. Responsive Interface

Provide dedicated desktop and mobile presentations while maintaining consistent application behavior.

## Responsive Design

The application supports different screen sizes through responsive Tailwind CSS layouts.

### Desktop

The desktop interface uses a structured table-based layout to display multiple orders and their information efficiently.

### Mobile

The mobile interface uses a card-based layout to present order information in a more readable and accessible format on smaller screens.

Both interfaces share the same data source and application logic.

## Data Structure

The application uses a local JSON file containing the delivery orders.

Each order includes the following information:

| Field          | Description                     |
| -------------- | ------------------------------- |
| `id`           | Unique order identifier.        |
| `customer`     | Customer name.                  |
| `phone`        | Customer phone number.          |
| `total`        | Total order amount.             |
| `currency`     | Order currency.                 |
| `delivery_fee` | Delivery fee.                   |
| `created_at`   | Order creation timestamp.       |
| `status`       | Current order status.           |
| `status_ar`    | Arabic status label.            |
| `address`      | Delivery address.               |
| `items`        | Products included in the order. |
| `timeline`     | Order progress history.         |

The JSON data is accessed through `ordersService`, keeping data retrieval separate from the presentation layer.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-directory>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL provided by Vite in your browser.

### Production Build

To create a production build:

```bash
npm run build
```

## Project Scope

Wessel is intentionally designed as a read-only order monitoring application.

### Included

- Order retrieval from a local JSON file.
- Order listing and presentation.
- Customer-based searching.
- Supported filtering and sorting.
- Order status visualization.
- Responsive desktop and mobile interfaces.

### Not Included

- Creating orders.
- Editing orders.
- Deleting orders.
- Changing order statuses.
- Managing customers.
- Managing delivery representatives.
- Backend API integration.
- Database management.

The project focuses on solving the identified order visibility and monitoring problem without introducing functionality outside the defined requirements.

---

## Conclusion

Wessel demonstrates how a traditional spreadsheet-based order monitoring process can be transformed into a structured and user-friendly web application.

By combining proper requirements analysis, a consistent Design System, modular frontend architecture, and responsive UI implementation, the project provides a more organized way to view and monitor delivery operations.

The application was developed with maintainability, clarity, and simplicity as its main priorities.
