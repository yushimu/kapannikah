-- Migration: 20260806000000_initial_schema.sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS TABLE
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. TEMPLATES TABLE
CREATE TABLE templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    config JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. PROJECTS TABLE
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    template_id UUID REFERENCES templates(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    domain TEXT UNIQUE,
    published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. EVENTS TABLE
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    date TIMESTAMPTZ,
    location_name TEXT,
    location_address TEXT,
    location_map_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. STORIES TABLE
CREATE TABLE stories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT,
    image_url TEXT,
    date DATE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. GALLERY TABLE
CREATE TABLE gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    caption TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. RSVP TABLE
CREATE TABLE rsvp (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    guest_name TEXT NOT NULL,
    email TEXT,
    status TEXT CHECK (status IN ('attending', 'declined', 'pending')) DEFAULT 'pending',
    pax INTEGER DEFAULT 1,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. GIFT TABLE
CREATE TABLE gift (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    type TEXT CHECK (type IN ('bank', 'ewallet', 'physical')),
    bank_name TEXT,
    account_number TEXT,
    account_name TEXT,
    qris_url TEXT,
    address TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. SETTINGS TABLE
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE UNIQUE,
    theme_config JSONB DEFAULT '{}'::jsonb,
    features_config JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. ANALYTICS TABLE
CREATE TABLE analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE UNIQUE,
    views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Attach triggers to all tables
CREATE TRIGGER update_users_modtime BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_templates_modtime BEFORE UPDATE ON templates FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_projects_modtime BEFORE UPDATE ON projects FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_events_modtime BEFORE UPDATE ON events FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_stories_modtime BEFORE UPDATE ON stories FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_gallery_modtime BEFORE UPDATE ON gallery FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_rsvp_modtime BEFORE UPDATE ON rsvp FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_gift_modtime BEFORE UPDATE ON gift FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_settings_modtime BEFORE UPDATE ON settings FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
CREATE TRIGGER update_analytics_modtime BEFORE UPDATE ON analytics FOR EACH ROW EXECUTE PROCEDURE update_modified_column();

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, owner_id, full_name)
  VALUES (new.id, new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvp ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete own profile" ON users FOR DELETE USING (auth.uid() = owner_id);

-- Templates
CREATE POLICY "Templates are viewable by everyone" ON templates FOR SELECT USING (true);
CREATE POLICY "Users can insert templates" ON templates FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update own templates" ON templates FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete own templates" ON templates FOR DELETE USING (auth.uid() = owner_id);

-- Projects
CREATE POLICY "Users can manage own projects" ON projects USING (auth.uid() = owner_id);
CREATE POLICY "Public can view published projects" ON projects FOR SELECT USING (published = true);

-- Events
CREATE POLICY "Users can manage own events" ON events USING (auth.uid() = owner_id);
CREATE POLICY "Public can view events of published projects" ON events FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = events.project_id AND projects.published = true)
);

-- Stories
CREATE POLICY "Users can manage own stories" ON stories USING (auth.uid() = owner_id);
CREATE POLICY "Public can view stories of published projects" ON stories FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = stories.project_id AND projects.published = true)
);

-- Gallery
CREATE POLICY "Users can manage own gallery" ON gallery USING (auth.uid() = owner_id);
CREATE POLICY "Public can view gallery of published projects" ON gallery FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = gallery.project_id AND projects.published = true)
);

-- RSVP
CREATE POLICY "Users can manage own rsvp" ON rsvp USING (auth.uid() = owner_id);
CREATE POLICY "Public can insert rsvp for published projects" ON rsvp FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = rsvp.project_id AND projects.published = true)
);

-- Gift
CREATE POLICY "Users can manage own gifts" ON gift USING (auth.uid() = owner_id);
CREATE POLICY "Public can view gifts of published projects" ON gift FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = gift.project_id AND projects.published = true)
);

-- Settings
CREATE POLICY "Users can manage own settings" ON settings USING (auth.uid() = owner_id);
CREATE POLICY "Public can view settings of published projects" ON settings FOR SELECT USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = settings.project_id AND projects.published = true)
);

-- Analytics
CREATE POLICY "Users can manage own analytics" ON analytics USING (auth.uid() = owner_id);
