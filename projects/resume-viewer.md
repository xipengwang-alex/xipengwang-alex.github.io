---
layout: project
type: project
image: img/resume-viewer/cover.svg
title: "Purdue Resume Viewer"
date: "Oct 2023 – Sep 2025"
sort_date: "2025-09-07"
published: true
repo_url: "https://github.com/xipengwang-alex/Resume-Viewer"
live_url: "https://resumes.the-examples-book.com"
labels:
  - React
  - Node.js
  - Express.js
  - MongoDB
  - JavaScript
summary: "A full-stack multi-organization resume book web application for Purdue Data Mine and Purdue Actuarial Science, enabling students to manage profiles and recruiters to filter, inspect, and export candidate data."
---

<figure class="my-4 text-center">
  <img class="img-fluid mx-auto d-block rounded shadow-sm" src="/img/resume-viewer/cover.svg" alt="Purdue Resume Viewer full-stack recruiter directory architecture illustration" loading="lazy">
</figure>

**Purdue Resume Viewer** is a full-stack web application built for Purdue University's Data Mine Program and Actuarial Science Program. It gives corporate recruiters an intuitive portal to browse, filter, and inspect student resumes while giving students a guided workflow to publish and maintain their profiles.

### Key Features

- **Multi-Organization Support**: Serves both Purdue Data Mine (`/data_mine`) and Purdue Actuarial Science (`/actuarial_science`) with organization-scoped MongoDB databases and program-specific profile schemas.
- **Role-Based Authentication**: Separates student and recruiter workflows using JSON Web Tokens (JWT) and `bcryptjs` password hashing.
- **Guided Student Onboarding & Profile Management**: Includes a multi-step setup wizard, full profile editing, PDF resume uploads via Multer, and a profile visibility toggle (`isHidden`).
  - *Data Mine profiles* capture major, technical skills, project entries (title, description, technologies), LinkedIn URL, contact details, and resume PDFs.
  - *Actuarial Science profiles* track passed actuarial exams (P, FM, IFM, SRM, FAM, FAM-S, FAM-L, ALTAM, ASTAM, PA, MAS-I, MAS-II, CAS Exam 5, and CAS Exam 6), GPA, graduation term, class standing, work authorization/sponsorship, opportunity type, and resume PDFs.
- **Recruiter Search, Sorting & Export**: Provides multi-criteria filtering (name, major, class year, passed exams, GPA, opportunity type, work authorization), sorting (graduation term, GPA, last name, upload date, exam count), filter/scroll state persistence, individual student profile pages, and `.xlsx` spreadsheet export powered by ExcelJS.

### Tech Stack

- **Frontend**: React 18, React Router 6, Axios, `jwt-decode`, CSS
- **Backend**: Node.js, Express, MongoDB / Mongoose, JWT, `bcryptjs`, Multer, ExcelJS

<p class="mt-4 d-flex flex-wrap gap-3">
  <a href="https://resumes.the-examples-book.com" target="_blank" rel="noopener noreferrer" class="d-inline-flex align-items-center gap-1">
    <svg class="tf-social tf-icon-inline" aria-hidden="true" focusable="false">
      <use xlink:href="{{ '/img/bootstrap-icons.svg' | prepend: site.baseurl }}#box-arrow-up-right"/>
    </svg>
    <span>resumes.the-examples-book.com</span>
  </a>
  <a href="https://github.com/xipengwang-alex/Resume-Viewer" target="_blank" rel="noopener noreferrer" class="d-inline-flex align-items-center gap-1">
    <svg class="tf-social tf-icon-inline" aria-hidden="true" focusable="false">
      <use xlink:href="{{ '/img/bootstrap-icons.svg' | prepend: site.baseurl }}#github"/>
    </svg>
    <span>xipengwang-alex/Resume-Viewer</span>
  </a>
</p>
