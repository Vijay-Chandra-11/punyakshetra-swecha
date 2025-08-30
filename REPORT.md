# Project Report: Punyaksetra Samacharamu - A Temple Information & Corpus Collection App
**Date:** August 30, 2025

---

## 1. Team Information
**Team Name:** Virus

**Project Title:** Punyaksetra Samacharamu - A Temple Information & Corpus Collection App  

**Team Members:**
- Nuka Sumith Chandra — GitLab: @Sumith15  
- Edupuganti Dheeraj Chandra — GitLab: @dheerajchandra28  
- Soumya Murthy — GitLab: @Soumya_murthy  
- Sri Venkat Reddy Gongalreddy — GitLab: @sri_venkat_22
- V Vijay Chandra — GitLab: @vijay1108  

---

## 2. Abstract
This project, **"Punyaksetra Samacharamu,"** aims to create a comprehensive digital resource for Hindu temples by developing a specialized corpus collection application. The primary objective is to build a high-quality, structured database and a parallel English-Telugu corpus containing information about temples, including their history, architecture, deities, and rituals. This specialized dataset will serve as a foundational resource for cultural preservation and domain-specific Natural Language Processing (NLP) research. The system will feature an automated pipeline for data collection and a user-friendly web interface for devotees, tourists, and researchers to access this curated information.

---

## 3. Introduction
While the internet provides vast amounts of information, knowledge about specific cultural and religious domains, such as Hindu temples, remains scattered, inconsistent, and often unavailable in regional languages like Telugu. This project addresses the challenge of digitally preserving and disseminating this valuable cultural heritage. By building a dedicated application to collect, structure, and present information about temples, we aim to create a centralized, reliable repository. This will not only serve as an informational portal but also generate a unique English-Telugu corpus, enabling more accurate and context-aware NLP applications for this specific domain.

---

## 4. Problem Statement
- **Scattered Information:** Information regarding temple history, timings, significance, and architecture is spread across numerous websites, blogs, and documents, with no single source of truth.  
- **Lack of a Specialized Corpus:** There is no publicly available, high-quality corpus for the Hindu religious domain, making it difficult to train accurate NLP models (e.g., Q&A, translation) for temple-related queries.  
- **Language Barrier:** Much of the detailed information is available only in English or is poorly translated into Telugu, limiting accessibility for a large demographic.  

---

## 5. Objectives
- To design and implement a web scraping pipeline to automatically collect textual and metadata about temples from identified online sources.  
- To build a structured database to store curated temple information, including location, history, deities, festivals, and architectural details.  
- To create a high-quality, parallel English-Telugu corpus focused on terminology and narratives related to Hindu temples.  
- To develop a clean, intuitive web application for users to easily search, browse, and learn about various temples.  
- To provide the collected corpus as a public resource to encourage further research in cultural NLP.  

---

## 6. Technology Stack
- **Backend:** Python (FastAPI)  
- **Data Processing & NLP:** NLTK, Spacy, Hugging Face Transformers  
- **Web Scraping:** Scrapy, BeautifulSoup, Selenium  
- **Frontend:** Next.js / React, TypeScript, Tailwind CSS  
- **Database:** PostgreSQL (for structured data), MongoDB (for unstructured text)  
- **Deployment:** Docker, GitLab CI/CD, Cloud Provider (AWS/GCP)  

---

## 7. Proposed Solution & Methodology
Our approach is divided into two primary workflows:  

### A. Data Collection & Corpus Curation
1. **Source Identification:** Compile a list of authoritative sources, including official temple websites, archaeological surveys, historical archives, and reputable religious blogs.  
2. **Targeted Scraping:** Develop scrapers to extract specific data points (e.g., history, pooja timings, location, deity information) and general descriptive text.  
3. **Data Structuring:** Clean the raw data and populate a structured database.  
4. **Corpus Creation:** Process and align the collected English and Telugu texts to create a parallel corpus.  
5. **Validation:** Implement a data validation workflow to ensure the accuracy and consistency of the information.  

### B. Web Application Development
1. **Backend API:** Develop a REST API to provide efficient access to the structured temple data stored in the database.  
2. **Frontend Interface:** Design a user-friendly interface that allows users to search for temples by name or location, view detailed information, and browse the corpus.  
3. **Search & Discovery:** Implement a robust search functionality, potentially enhanced with NLP features to understand natural language queries.  
4. **User Contributions:** Optionally, include a feature for users to suggest corrections or add information, which can be reviewed and integrated.  

---

## 8. Conclusion
The **"Punyaksetra Samacharamu"** project addresses a significant need for a centralized and high-quality digital resource on Hindu temples. By systematically collecting and structuring this information, we are not only preserving cultural heritage but also creating a unique and valuable dataset for the NLP community. We are confident that this application will serve as an invaluable tool for devotees, researchers, and anyone interested in exploring the rich history of these sacred sites.  