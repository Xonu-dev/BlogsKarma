-- Karma Ayurveda blogs table (MySQL)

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
  published_at  DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY blogs_slug_uq (slug),
  KEY blogs_category_idx (category),
  KEY blogs_published_at_idx (published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
