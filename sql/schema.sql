-- Country Catalog database schema (PostgreSQL)

-- Countries shown on the country-management page.
-- country_id is created by the database; users never enter it.
CREATE TABLE country (
    country_id   INTEGER GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
    country_name VARCHAR(30) NOT NULL,
    popular_site VARCHAR(50) NOT NULL,
    capital      VARCHAR(30) NOT NULL,
    population   INTEGER     NOT NULL CHECK (population >= 0),
    visited      VARCHAR(1)           CHECK (visited IN ('Y', 'N'))
);

-- Accounts that can sign in on the landing page.
CREATE TABLE users (
    id       INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(30) NOT NULL,
    password VARCHAR(30) NOT NULL
);

-- Sample data
INSERT INTO country (country_name, popular_site, capital, population, visited) VALUES
    ('United States', 'Washington Monument', 'Washington D.C.', 350000000, 'Y'),
    ('Ecuador',       'Chincha',             'Quito',           5000000,   'Y'),
    ('Germany',       'Berlin Wall',         'Berlin',          84000000,  'N');

-- Add a login (replace with your own username and password)
-- INSERT INTO users (username, password) VALUES ('your_username', 'your_password');
