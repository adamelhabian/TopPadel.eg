# TopPadel — AI Agent Instructions

## 1. Project Overview

TopPadel is a padel club booking and management platform.

The current development phase focuses exclusively on the Customer Web App.

The platform will eventually include:
- Customer Web App.
- Owner Management Dashboard.
- Staff Interface (future phase).
- Booking and payment management.
- Notifications.
- Reports and analytics.

Do not implement future modules unless explicitly requested.

## 2. Current Technology Stack

Use the following technologies:

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

Do not introduce another framework or styling solution without approval.

## 3. Architecture Principles

- Use a modular and feature-based frontend structure.
- Keep components reusable when appropriate.
- Separate UI components from business logic.
- Keep API communication inside service modules.
- Use TypeScript types and interfaces.
- Avoid unnecessary abstractions and overengineering.
- Do not place the entire application inside one component.
- Do not create unnecessary files or dependencies.

## 4. Design Guidelines

Google Stitch is the primary UI/UX design reference.

- Follow the approved Stitch designs closely.
- Preserve the original layout, spacing, colors, typography, and component appearance.
- Do not redesign existing screens without explicit instructions.
- Do not invent additional UI elements.
- Maintain visual consistency across all customer pages.
- Prioritize mobile-first responsive design.
- Support tablet and desktop layouts without compromising the mobile experience.

### Brand Color

Primary brand color:

`#1A53D4`

Do not introduce alternative primary brand colors without approval.

## 5. Coding Standards

- Use functional React components.
- Use TypeScript for all application code.
- Avoid `any` unless absolutely necessary.
- Use clear and descriptive naming.
- Keep components focused on a single responsibility.
- Extract repeated UI into reusable components.
- Handle loading, empty, and error states when relevant.
- Keep accessibility in mind.
- Avoid unnecessary comments and duplicated code.

## 6. Project Scope Rules

Current scope: Customer Frontend only.

The customer experience will eventually include:

- Public home page.
- Customer details.
- OTP verification.
- Booking flow.
- Court and time selection.
- Booking pricing.
- Deposit payment.
- Payment receipt upload.
- Booking confirmation.
- Customer booking management.

Do not implement the Owner Dashboard or Staff Interface during this phase.

## 7. Backend Integration

The backend will be developed in a later phase.

For now:
- Use mock data when needed.
- Keep frontend services structured for future API integration.
- Do not hardcode backend URLs throughout components.
- Do not simulate real payment confirmation.
- Do not store sensitive customer information unnecessarily.

## 8. Development Workflow

Before making changes:

1. Inspect the existing project structure.
2. Understand the relevant components and dependencies.
3. Check existing implementations before creating new ones.

While working:

1. Work only on the requested feature or task.
2. Preserve existing working functionality.
3. Avoid unrelated modifications.
4. Follow the approved Stitch reference.
5. Do not install dependencies without a clear reason.

After making changes:

1. Run the production build.
2. Fix any errors introduced by the changes.
3. Summarize modified and created files.
4. Mention any remaining issues.

## 9. Git Guidelines

- Use meaningful commit messages.
- Do not modify Git history or force-push.
- Never commit `.env` files, credentials, API keys, or secrets.
- Do not commit `node_modules` or build output.

## 10. Important Instructions

- Do not make architectural decisions that significantly change the project without approval.
- Do not replace existing technologies.
- Do not redesign approved screens.
- Do not implement features outside the current task.
- Prefer simple, maintainable solutions over unnecessary complexity.