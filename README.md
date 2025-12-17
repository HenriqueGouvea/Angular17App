# 🛒 Angular 19 E-Commerce & Admin Dashboard

A modern, high-performance E-commerce application built with **Angular 19**, focusing on the latest reactivity patterns and architectural best practices. This project features a public-facing storefront and a secured administrative dashboard for full product management.

---

## 🎯 Project Purpose
The primary goal of this project was to implement a full-cycle CRUD application using **Angular 19's** newest primitives. It demonstrates a professional transition from traditional state management to a **Signals-driven** architecture, ensuring better performance and developer experience.

## 🛠️ Tech Stack & Versions
* **Framework:** Angular 19 (Standalone Components)
* **Language:** TypeScript
* **State Management:** Angular Signals
* **Routing:** Hierarchical/Nested Routes with Lazy Loading
* **Rendering:** SSR (Server-Side Rendering) with Hydration support
* **Styling:** Modern CSS (Grid & Flexbox)

---

## 🚀 Key Features

### 🌐 Public Storefront
* **Reactive Product Grid:** A clean, e-commerce style grid displaying items stored in the global state.
* **Seamless Navigation:** Instant transitions between the home page and the secure admin area.

### 🔐 Authentication & Security
* **Functional AuthGuard:** Protects the `/admin` routes from unauthorized access.
* **State Persistence:** Maintains login sessions using `localStorage`, optimized for SSR using the `afterNextRender` hook.
* **Read-Only Auth State:** Uses private signals and `asReadonly()` to prevent state tampering from outside the service.

### 🛠️ Administrative Dashboard
* **Full CRUD Workflow:** Create, Read, Update, and Delete products with immediate UI feedback.
* **Hybrid Form Logic:** A single, smart component that handles both **Creation** and **Edition** by detecting route parameters.
* **Nested Layouts:** Utilizes nested `<router-outlet>` to maintain a persistent sidebar/menu while navigating admin features.

---

## 🏗️ Architectural Highlights

### 1. Reative Signals
Instead of relying on heavy RxJS observables for simple state, this app uses **Signals**. This allows for granular change detection—only the specific parts of the DOM that depend on the changed data are re-rendered.



### 2. SSR-Aware Persistence
Handling `localStorage` in Angular 19 requires awareness of the Server-Side Rendering engine. This project implements:
* `PLATFORM_ID` injection to detect the environment.
* `afterNextRender` within the constructor to safely register browser-only logic.

### 3. Clean Code Principles
* **No Magic Strings:** Used constants for storage keys to prevent typos and ease maintenance.
* **Service-Component Separation:** Components handle user interactions, while Services manage business logic and data state.

---

## 📂 Project Structure
```text
src/app/
├── admin/               # Admin-only components (List, Form, Layout)
├── auth/                # Login and authentication logic
├── products-grid/       # Public storefront component
├── services/            # Global Signal-based services (Auth, Product)
└── guards/              # Route protection guards