# Supabase Database Schema Documentation

This document outlines the schema for the application's Supabase PostgreSQL database. 

## Overview

The database is designed to handle user accounts, project configurations, wedding data (events, stories, gallery, gifts, settings), and RSVPs. 

All tables implement Row Level Security (RLS) policies where `owner_id` is matched against the logged-in user (`auth.uid()`) to restrict data modification. Some public data can be read if a project is marked as `published = true`.

### Core Requirements
Every table includes:
- `id` (UUID, Primary Key)
- `owner_id` (UUID, Foreign Key to auth.users, for RLS)
- `created_at` (TIMESTAMPTZ, auto-generated)
- `updated_at` (TIMESTAMPTZ, updated via trigger)

---

## Tables

### 1. `users`
Extends the default `auth.users` with application-specific profile data. An initial profile is automatically created when a new user signs up via an insert trigger.
- `id` (UUID) - Primary Key (References `auth.users.id`)
- `owner_id` (UUID)
- `full_name` (TEXT)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 2. `templates`
Stores available landing page templates.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `name` (TEXT)
- `description` (TEXT)
- `thumbnail_url` (TEXT)
- `config` (JSONB)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 3. `projects`
Represents a wedding website project created by a user.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `template_id` (UUID) - References `templates.id`
- `title` (TEXT)
- `slug` (TEXT) - Unique URL slug
- `domain` (TEXT) - Optional custom domain
- `published` (BOOLEAN)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 4. `events`
Stores wedding events (e.g., Akad, Resepsi).
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id`
- `name` (TEXT)
- `date` (TIMESTAMPTZ)
- `location_name` (TEXT)
- `location_address` (TEXT)
- `location_map_url` (TEXT)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 5. `stories`
Love story timeline entries.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id`
- `title` (TEXT)
- `content` (TEXT)
- `image_url` (TEXT)
- `date` (DATE)
- `order_index` (INTEGER)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 6. `gallery`
Photo gallery images.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id`
- `image_url` (TEXT)
- `caption` (TEXT)
- `order_index` (INTEGER)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 7. `rsvp`
Guest RSVP responses.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id`
- `guest_name` (TEXT)
- `email` (TEXT)
- `status` (TEXT) - 'attending', 'declined', or 'pending'
- `pax` (INTEGER)
- `notes` (TEXT)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 8. `gift`
Digital gifts and registry options.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id`
- `type` (TEXT) - 'bank', 'ewallet', 'physical'
- `bank_name` (TEXT)
- `account_number` (TEXT)
- `account_name` (TEXT)
- `qris_url` (TEXT)
- `address` (TEXT)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 9. `settings`
Project-specific configuration (theme, toggles).
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id` (UNIQUE)
- `theme_config` (JSONB)
- `features_config` (JSONB)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### 10. `analytics`
Traffic and pageview analytics per project.
- `id` (UUID) - Primary Key
- `owner_id` (UUID)
- `project_id` (UUID) - References `projects.id` (UNIQUE)
- `views` (INTEGER)
- `unique_visitors` (INTEGER)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

---

## Security (Row Level Security)

All tables have Row Level Security enabled.
- **Owners** can perform standard CRUD operations on rows where `owner_id = auth.uid()`.
- **Public Viewers** can access `projects` where `published = true`, and by extension, their associated `events`, `stories`, `gallery`, `gift`, and `settings` data. They can also `INSERT` into `rsvp` if the linked project is published.
