# AGENT.md

## Project Overview

Build a **Gold Chain Work Management System** for jewelry manufacturers.

Remove all the pages except the dashboard and add a new page for **Work Assignment**.

This is a **Frontend Only Demo Application**.

No backend, database, authentication, APIs, or server-side functionality is required.

All data should be stored using browser localStorage and managed using React state.

---

# Business Context

The software is used by a jewelry manufacturing company to manage:

* Customers
* Workers
* Gold Chain Orders
* Work Assignments
* Delivery Tracking
* Weight Tracking
* Reports

The application should provide a simple workflow for assigning gold chain work to workers and tracking completion.

---

# Technology Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* React Hook Form
* Zod Validation
* Recharts
* Lucide Icons

---

# Design Requirements

Use the existing design system.


## Dashboard

Display:

### Statistics Cards

* Total Customers
* Total Workers
* Total Assignments
* Active Assignments
* Completed Assignments
* Pending Deliveries
* Total Assigned Weight

### Recent Activities

Show latest assignments.

### Quick Actions

Buttons:

* Add Customer
* Add Worker
* Create Assignment

---

# Customer Management

## Customer Fields

```ts
interface Customer {
  id: string;
  name: string;
  phone: string;
  chainVariety: string;
  weight: number;
  length: string;
  hook: string;
  seal: string;
  sampleWeight: number;
  melting: string;
  wastage: number;
  orderDate: string;
  deliveryDate: string;
  remarks: string;
}
```

### Features

* Create Customer
* Edit Customer
* Delete Customer
* View Customer
* Search Customer
* Sort by Name
* Sort by Date
* Ascending/Descending Order
* Filter by Delivery Date

---

# Worker Management

## Worker Fields

```ts
interface Worker {
  id: string;
  name: string;
  phone: string;
  address: string;
  specialization: string;
  experience: string;
  joiningDate: string;
  status: "Active" | "Inactive";
  notes: string;
}
```

### Features

* Create Worker
* Edit Worker
* Delete Worker
* Search Worker
* Worker Detail Page

---

# Work Assignment Module

## Assignment Fields

```ts
interface Assignment {
  id: string;
  customerId: string;
  workerId: string;
  workName: string;
  weight: number;
  melting: string;
  width: string;
  size: string;
  sealName: string;
  fromDate: string;
  toDate: string;
  remarks: string;
  status:
    | "Assigned"
    | "In Progress"
    | "Completed"
    | "Delivered";
}
```

### Features

* Create Assignment
* Edit Assignment
* Delete Assignment
* View Assignment
* Search Assignment

Search by:

* Customer Name
* Worker Name
* Weight
* Seal Name

Filter by:

* Date Range
* Particular Date
* Status

Sort by:

* Ascending Date
* Descending Date

---

# Reports Module

## Status Analytics

Pie Chart

Statuses:

* Assigned
* In Progress
* Completed
* Delivered

---

## Weight Analytics

Bar Chart

Display:

* Worker Name
* Total Weight Assigned

---

## Delivery Report

Table Columns

* Customer Name
* Worker Name
* Delivery Date
* Status

---

# Customer Detail Page

Display printable work card.

Fields:

* Customer Name
* Phone Number
* Chain Variety
* Weight
* Length
* Hook
* Seal
* Sample Weight
* Melting
* Delivery Date

Actions:

* Print
* Edit
* Share on WhatsApp

---

# Navigation Structure

```text
Dashboard
├── Customers
├── Workers
├── Assignments
├── Reports
└── Settings
```

---

# Local Storage Keys

```ts
customers
workers
assignments
settings
```

---

# Demo Data

Generate:

* 15 Customers
* 10 Workers
* 25 Assignments

Use realistic jewelry manufacturing data.

---

# UI Components

Create reusable components:

```text
CustomerTable
CustomerForm
WorkerTable
WorkerForm
AssignmentTable
AssignmentForm
DashboardCards
StatusChart
WeightChart
SearchBar
DateFilter
ImageUploader
PrintCard
```

---

# Notifications

Use Toast Notifications for:

* Create
* Update
* Delete
* Success Messages
* Validation Errors

---

# Empty States

Provide empty states for:

* Customers
* Workers
* Assignments
* Reports

---

# Performance Requirements

* Use reusable components
* Use memoization where necessary
* Avoid unnecessary re-renders
* Lazy load report pages
* Mobile-first responsive design

---

# Deliverable

Generate a complete frontend-only application with:

* Responsive UI
* CRUD Operations
* Search
* Filters
* Sorting
* Charts
* Local Storage Persistence
* Demo Data
* Print Functionality
* WhatsApp Share Button

No backend implementation required.
