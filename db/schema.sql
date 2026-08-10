-- Karma Ayurveda blog tables (MySQL / MariaDB)
-- Run this script against your database to create all required tables.

-- ── Admins (login) ──
CREATE TABLE IF NOT EXISTS admins (
  id            CHAR(36)     NOT NULL,
  email         VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(150) NULL,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY admins_email_uq (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Categories ──
CREATE TABLE IF NOT EXISTS categories (
  id         CHAR(36)     NOT NULL,
  name       VARCHAR(100) NOT NULL,
  slug       VARCHAR(120) NOT NULL,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY categories_slug_uq (slug),
  UNIQUE KEY categories_name_uq (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Tags ──
CREATE TABLE IF NOT EXISTS tags (
  id         CHAR(36)     NOT NULL,
  name       VARCHAR(100) NOT NULL,
  slug       VARCHAR(120) NOT NULL,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY tags_slug_uq (slug),
  UNIQUE KEY tags_name_uq (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Blogs ──
CREATE TABLE IF NOT EXISTS blogs (
  id            CHAR(36)     NOT NULL,
  slug          VARCHAR(255) NOT NULL,
  title         VARCHAR(255) NOT NULL,
  subtitle      VARCHAR(500) NULL,
  category      VARCHAR(100) NULL,
  image_url     TEXT NULL,
  author        VARCHAR(150) NOT NULL DEFAULT 'Dr. Puneet Dhawan',
  read_time     INT NULL DEFAULT 5,
  content       LONGTEXT NOT NULL,
  excerpt       TEXT NULL,
  tags          JSON NULL,
  published_at  DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY blogs_slug_uq (slug),
  KEY blogs_category_idx (category),
  KEY blogs_published_at_idx (published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- If the blogs table already exists and just needs the tags column added:
-- ALTER TABLE blogs ADD COLUMN tags JSON NULL AFTER excerpt;

-- ── Seed default categories ──
INSERT IGNORE INTO categories (id, name, slug) VALUES
  (UUID(), 'Kidney Health', 'kidney-health'),
  (UUID(), 'Diabetes', 'diabetes'),
  (UUID(), 'Joint Health', 'joint-health'),
  (UUID(), 'Liver Health', 'liver-health'),
  (UUID(), 'About Karma Ayurveda', 'about-karma-ayurveda');
