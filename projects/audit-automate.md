---
layout: project
type: project
image: img/audit-automate/cover.svg
title: "Audit Automate"
date: "Apr, 2025"
sort_date: "2025-04-25"
published: true
repo_url: "https://github.com/xipengwang-alex/audit-automate"
labels:
  - Python
  - Selenium
  - Google Gemini API
  - Automation
  - Data Processing
summary: "An automated Python CLI pipeline combining Selenium browser capture and the Google Gemini API to audit Home Depot and Lowe's product listings into structured CSV reports."
---

<figure class="my-4 text-center">
  <img class="img-fluid mx-auto d-block rounded shadow-sm" src="/img/audit-automate/cover.svg" alt="Audit Automate three-stage pipeline diagram: Selenium Capture, Gemini API Audit, and Structured CSV Reporting" loading="lazy">
</figure>

**Audit Automate** is an end-to-end Python command-line pipeline designed to automate quality assurance audits of e-commerce product listings across **Home Depot** and **Lowe's**. Given a list of product URLs, the tool captures visual and textual listing data, evaluates compliance using multimodal AI, and outputs structured CSV reports.

### Pipeline Architecture

1. **Automated Browser Capture (`Selenium` + `undetected-chromedriver`)**:
   - Automatically detects the target retailer (`Home Depot` or `Lowe's`) from each product URL.
   - Dismisses storefront popups, expands collapsed product details and media galleries, extracts visible page text, and stitches/crops full-page product screenshots using Pillow (`PIL`).
   - Supports selective batch processing (`--select`) and configurable retry and delay policies (`--retries`, `--delay`).
2. **Multimodal AI Evaluation (`Google Gemini API`)**:
   - Submits encoded product screenshots alongside extracted listing text and retailer-specific audit prompts to the Google Gemini API.
   - Evaluates structured listing attributes including Category, SKU, Retailer, Image Count and visible issues, Video Count and visible issues, A+ Content type and accuracy, Product Title, up to 9 Bullet Points, and Product Description accuracy.
3. **Structured CSV Consolidation & Reporting**:
   - Merges AI evaluation results into a consolidated CSV report, maps source product URLs, normalizes analysis outputs, and produces run-level pass/fail execution summaries.

### Tech Stack

- **Language & CLI**: Python, `argparse`, `python-dotenv`, `csv`
- **Browser Automation**: Selenium, `undetected-chromedriver`
- **Multimodal AI & Imaging**: Google Gemini API, Pillow

<p class="mt-4">
  <strong>Source:</strong>
  <a href="https://github.com/xipengwang-alex/audit-automate" target="_blank" rel="noopener noreferrer" class="d-inline-flex align-items-center gap-1">
    <svg class="tf-social tf-icon-inline" aria-hidden="true" focusable="false">
      <use xlink:href="{{ '/img/bootstrap-icons.svg' | prepend: site.baseurl }}#github"/>
    </svg>
    <span>xipengwang-alex/audit-automate</span>
  </a>
</p>
