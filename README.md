# VDart Candidate Sync

A full-stack candidate synchronization dashboard built for the VDart
Full Stack Developer Internship assessment.

## Tech Stack

-   **Frontend:** React.js + Vite
-   **Backend:** PHP
-   **Database:** MySQL
-   **Integration:** Google Sheets API

## Project Structure

``` text
VDart-Candidate-Sync/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── add_candidate.php
│   ├── candidates.php
│   ├── delete_candidate.php
│   ├── update_candidate.php
│   ├── sync.php
│   ├── db.php
│   ├── google_sheets.php
│   ├── credentials.json
│   ├── composer.json
│   ├── composer.lock
│   └── vendor/
│
└── README.md
```

## Features

-   Display candidates fetched from MySQL
-   Add a new candidate
-   Edit an existing candidate
-   Delete a candidate
-   Search candidates by name or email
-   Filter candidates by skills
-   Sync candidate data from Google Sheets
-   Detect Google Sheet changes and synchronize them with MySQL
-   Basic validation and success/error messages
-   Responsive frontend layout

## Prerequisites

Install the following before running the project:

1.  PHP 8.x or compatible PHP version
2.  MySQL
3.  Node.js and npm
4.  Composer
5.  A Google Cloud project with Google Sheets API enabled
6.  A Google service-account credentials JSON file

## 1. Database Setup

Open MySQL:

``` sql
mysql -u root -p
```

Create the database:

``` sql
CREATE DATABASE vdart_candidate_sync;
USE vdart_candidate_sync;
```

Create the candidates table:

``` sql
CREATE TABLE candidates (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    skills VARCHAR(255) NOT NULL
);
```

If the table already exists in the submitted project, do not recreate
it.

### Configure database connection

Open:

``` text
backend/db.php
```

Update the MySQL username/password if required.

Example:

``` php
$conn = new mysqli("localhost", "root", "YOUR_MYSQL_PASSWORD", "vdart_candidate_sync");
```

## 2. Google Sheets Setup

Create a Google Sheet with the following columns in the first row:

  ID   Name    Email             Phone        Skills
  ---- ------- ----------------- ------------ --------
  1    Arun    arun@gmail.com    9876543210   Python
  2    Priya   priya@gmail.com   9876543211   SQL

The application reads the range:

``` text
Sheet1!A:E
```

### Google Cloud configuration

1.  Create/open a Google Cloud project.
2.  Enable the **Google Sheets API**.
3.  Create a **Service Account**.
4.  Create/download a JSON key for the service account.
5.  Save the JSON file as:

``` text
backend/credentials.json
```

6.  Share the Google Sheet with the service-account email from
    `credentials.json`.
7.  Give the service account access to the sheet.

> For security, do not commit `credentials.json` to a public GitHub
> repository. Replace it with a sample credentials file or keep it
> private when sharing the source code.

## 3. Backend Setup

Open Command Prompt and go to the backend folder:

``` bat
cd C:\Users\vidhy\OneDrive\Desktop\VDart-Candidate-Sync\backend
```

Google API dependencies are already installed if the `vendor` folder is
present.

If dependencies need to be installed again:

``` bat
composer install
```

Start the PHP backend server:

``` bat
php -S localhost:8000
```

The backend will be available at:

``` text
http://localhost:8000
```

Keep this Command Prompt window running.

## 4. Frontend Setup

Open another Command Prompt:

``` bat
cd C:\Users\vidhy\OneDrive\Desktop\VDart-Candidate-Sync\frontend
```

Install dependencies:

``` bat
npm install
```

Start the React development server:

``` bat
npm run dev
```

Vite will normally start the frontend at:

``` text
http://localhost:5173
```

Open that address in the browser.

## 5. How Synchronization Works

The application uses Google Sheets as the source for synchronization.

### Google Sheet → MySQL

When the user clicks **Sync Candidates**:

1.  React sends a request to `sync.php`.
2.  PHP authenticates with Google Sheets API using the service-account
    credentials.
3.  PHP reads candidate data from `Sheet1!A:E`.
4.  The header row is skipped.
5.  Each candidate is inserted into MySQL.
6.  If the candidate ID already exists, the existing record is updated.
7.  The latest records are returned to the React frontend.

The backend uses an SQL `ON DUPLICATE KEY UPDATE` operation to handle
insert/update synchronization.

### MySQL → Frontend

The React frontend calls:

``` text
GET http://localhost:8000/candidates.php
```

The returned MySQL records are displayed in the dashboard.

### Important

Changes made directly in Google Sheets are synchronized to MySQL when
the **Sync Candidates** button is clicked.

The current frontend **Add / Edit / Delete** buttons operate on the
MySQL database directly. They do not automatically write those changes
back to Google Sheets.

## 6. API Endpoints

  Method   Endpoint                  Purpose
  -------- ------------------------- ------------------------------------------
  GET      `/candidates.php`         Fetch candidates from MySQL
  POST     `/add_candidate.php`      Add a candidate
  PUT      `/update_candidate.php`   Update a candidate
  DELETE   `/delete_candidate.php`   Delete a candidate
  GET      `/sync.php`               Synchronize Google Sheet data with MySQL

## 7. Running the Complete Application

Use two Command Prompt windows.

### Terminal 1 --- Backend

``` bat
cd C:\Users\vidhy\OneDrive\Desktop\VDart-Candidate-Sync\backend
php -S localhost:8000
```

### Terminal 2 --- Frontend

``` bat
cd C:\Users\vidhy\OneDrive\Desktop\VDart-Candidate-Sync\frontend
npm run dev
```

Then open:

``` text
http://localhost:5173
```

## 8. Testing

### Test Google Sheet synchronization

1.  Add a candidate to the Google Sheet.
2.  Save the sheet.
3.  Open the application.
4.  Click **Sync Candidates**.
5.  Verify that the candidate appears in the dashboard.
6.  Verify the record in MySQL.

### Test update synchronization

1.  Change a candidate's name, email, phone, or skills in Google Sheets.
2.  Click **Sync Candidates**.
3.  Verify that the corresponding MySQL record is updated.
4.  Refresh the dashboard if required.

### Test frontend CRUD

-   Click **+ Add Candidate** to add a candidate.
-   Click **Edit** to update a candidate.
-   Click **Delete** to remove a candidate.
-   Use the search box to search by name/email.
-   Use the skill dropdown to filter records.

## 9. Expected Result

The dashboard displays the latest candidate records stored in MySQL and
provides a **Sync Candidates** button for synchronizing Google Sheet
changes.

Example:

``` text
VDart Candidate Sync
Candidate synchronization dashboard

+ Add Candidate     Sync Candidates

Total Candidates
5

Candidate List

ID   Name           Email                  Phone       Skills
1    Arun Kumar     arun@gmail.com        9876543210  Python, SQL
2    Priya          priya@gmail.com       9876543211  SQL
...
```

## 10. Troubleshooting

### Backend does not start

Check PHP:

``` bat
php -v
```

### Composer dependency issue

Run:

``` bat
composer install
```

from the `backend` folder.

### MySQL connection error

Check:

-   MySQL server is running
-   Database name is `vdart_candidate_sync`
-   Username/password in `db.php` are correct

### Google Sheets sync error

Check:

-   `credentials.json` exists inside `backend`
-   Google Sheets API is enabled
-   The Google Sheet is shared with the service-account email
-   The spreadsheet ID in `sync.php` is correct
-   Sheet name is `Sheet1`

### Frontend cannot connect to backend

Make sure both servers are running:

``` text
Frontend: http://localhost:5173
Backend:  http://localhost:8000
```

## Assessment Submission

Submit:

1.  Source code
2.  Google Sheet
3.  This setup instruction file

Before sharing publicly, remove or protect `credentials.json` because it
contains Google service-account credentials.
