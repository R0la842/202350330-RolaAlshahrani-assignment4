# My Portfolio — Assignment 4

## Table of Contents

1. [Project Description](#1-project-description)
2. [Features](#2-features)
3. [Technologies Used](#3-technologies-used)
4. [Prerequisites](#4-prerequisites)
5. [Project Structure](#5-project-structure)
6. [How to Run Locally](#6-how-to-run-locally)
7. [Testing and Error Handling](#7-testing-and-error-handling)
8. [User Experience](#8-user-experience)
9. [Technical Documentation](#9-technical-documentation)
10. [AI Usage](#10-ai-usage)

---

## 1. Project Description

This is an interactive personal portfolio website developed using HTML, CSS, and JavaScript. It showcases my background as a Computer Science student, highlights my academic projects, and provides interactive features that improve usability and visitor experience.

The website consists of three main sections: About Me, Projects, and Contact.

In Assignment 4, the portfolio was enhanced with customizable color themes, persistent user preferences, improved code quality, and performance optimizations. The website was also deployed using GitHub Pages.

## 2. Features

- **About Me:** Introduces the developer and includes a personal introduction.
- **Section Navigation:** Allows visitors to switch between About Me, Projects, and Contact without reloading the page.
- **API Integration:** Fetches inspirational quotes from an external Quotes API and displays the quote and author.
- **Project Search:** Allows visitors to search for projects by name.
- **Project Sorting:** Sorts projects alphabetically in ascending or descending order.
- **Contact Form:** Collects visitor information and provides client-side validation without backend integration.
- **Form Validation:** Checks required fields and validates email format before displaying feedback.
- **User Feedback:** Displays error messages or confirmation messages based on form validation.
- **Interactive Greeting:** Displays a greeting based on the current time of day.
- **Visit Timer:** Tracks how long a visitor has spent on the website.
- **Coding Level Selector:** Displays personalized messages for Beginner and Advanced visitors.
- **Dark Mode:** Allows visitors to switch between light and dark themes.
- **Visitor Name:** Saves and displays a personalized welcome message.
- **Customizable Color Themes:** Allows visitors to personalize the website by selecting one of four available colors.
- **State Management:** Uses localStorage to remember the visitor's name, selected color, and light or dark mode preference.
- **Hover Effects and Transitions:** Provides visual feedback when interacting with buttons and project cards.
- **Responsive Layout:** Adjusts the website layout for different screen sizes.

## 3. Technologies Used

- **HTML:** Defines the website structure, content, navigation, forms, and interactive elements.
- **CSS:** Controls styling, responsive design, CSS variables, customizable color themes, dark mode, hover effects, and transitions.
- **JavaScript:** Implements navigation, API requests, search, sorting, validation, timers, theme customization, and state management.
- **Quotes API:** Provides inspirational quotes dynamically.
- **localStorage:** Stores visitor names, selected colors, and light or dark mode preferences.
- **Google Lighthouse:** Evaluates performance, accessibility, best practices, and SEO.
- **GitHub Pages:** Hosts and deploys the portfolio website online.

## 4. Prerequisites

- A modern web browser such as Google Chrome, Microsoft Edge, Firefox, or Safari.
- Visual Studio Code (recommended).
- The project files downloaded or cloned from GitHub.
- The Live Server extension for Visual Studio Code (recommended).
- An internet connection for fetching inspirational quotes.

## 5. Project Structure

| File or Folder | Description |
|---|---|
| `index.html` | Contains the website structure, portfolio sections, navigation, and contact form. |
| `css/styles.css` | Contains styling, responsive layouts, CSS variables, customizable colors, hover effects, and dark mode. |
| `js/script.js` | Implements interactive features, API integration, validation, sorting, theme customization, and state management. |
| `assets/` | Stores the project images. |
| `assets/Daleel.jpg` | Image representing the Daleel KFUPM project. |
| `assets/FileSystem.jpg` | Image representing the File System Simulation project. |
| `docs/technical-documentation.md` | Provides detailed technical information about the implementation. |
| `docs/ai-usage-report.md` | Documents AI assistance, benefits, challenges, learning outcomes, and usage logs. |
| `README.md` | Provides the project overview, features, setup instructions, deployment link, and testing information. |

## 6. How to Run Locally

1. Download or clone the repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Make sure `index.html`, `css/styles.css`, `js/script.js`, and the `assets` and `docs` folders are in their correct locations.
4. Right-click `index.html` and select **Open with Live Server**.
5. The portfolio website will open in your browser.
6. Explore the website and test its interactive features.

No additional packages or dependencies are required because the website uses HTML, CSS, and JavaScript.

### User Guide

Follow these steps to explore and use the portfolio website:

1. **Navigation:** Switch between About Me, Projects, and Contact using the navigation buttons.
2. **Inspirational Quotes:** Click the quote button to display a new inspirational quote.
3. **Project Search:** Enter a project name to find matching projects.
4. **Project Sorting:** Sort projects alphabetically using the sorting option.
5. **Coding Level:** Select Beginner or Advanced to receive a personalized message.
6. **Theme Customization:** Choose from four available colors and switch between light and dark modes.
7. **Personalization:** Enter your name and click Save Name to receive a personalized welcome message.
8. **Visit Timer:** View the time spent on the website.
9. **Contact Form:** Enter your name, email, and message to test form validation. Actual message delivery is not currently supported.

Your name, selected color, and theme preferences are automatically saved in your browser.

### Live Deployment

The portfolio is publicly available through GitHub Pages.

[View Live Website](https://r0la842.github.io/202350330-RolaAlshahrani-assignment4/)

## 7. Testing and Error Handling

The following features can be tested manually:

- **Section Navigation:** Click each navigation button and verify that the corresponding section appears.
- **Quotes API:** Verify that an inspirational quote and author are displayed.
- **API Error Handling:** Check that a user-friendly error message appears if the API request fails.
- **Project Search:** Search for an existing project and verify that the matching result appears.
- **Empty Search Results:** Enter a keyword that does not match any project and verify that the no-results message appears.
- **Project Sorting:** Select A to Z or Z to A and verify that project order changes.
- **Empty Form Fields:** Submit the contact form with missing fields and verify that an error message appears.
- **Invalid Email:** Enter an invalid email address and verify that validation prevents submission.
- **Successful Form Validation:** Enter valid information and verify that a validation confirmation message appears. The form does not send actual messages.
- **Visit Timer:** Verify that the timer updates every second.
- **Coding Level Selector:** Select Beginner or Advanced and verify that the appropriate message appears.
- **Dark Mode:** Switch between light and dark themes and verify that the appearance changes.
- **Theme Persistence:** Refresh the page and verify that the selected theme is restored.
- **Visitor Name:** Save a name, refresh the page, and verify that the welcome message is restored.
- **Hover Effects:** Move the pointer over buttons and project cards to verify the transitions.
- **Responsive Layout:** Resize the browser window and check that the layout adjusts.
- **Color Customization:** Select each of the four available colors and verify that the website appearance updates correctly.
- **Color Persistence:** Refresh the page and verify that the selected color is restored.
- **Theme Compatibility:** Switch between light and dark modes while using different selected colors.
- **Regression Testing:** Verify that existing features continue to work correctly after code refactoring.
- **Cross-Device Testing:** Check the website layout across desktop, tablet, and mobile screen sizes.
- **Cross-Browser Testing:** Check website functionality using different modern web browsers.
- **Deployment Testing:** Open the published GitHub Pages link and verify that the website loads correctly.

### Error Handling

The website includes error-handling mechanisms to improve reliability and user experience.

- Handles failed API requests and invalid API responses.
- Provides feedback when project search returns no results.
- Validates required contact form fields and email format.
- Handles localStorage errors to prevent unexpected interruptions.
- Prevents repeated quote requests while a request is being processed.

### Performance Optimization

The following improvements were implemented to enhance website performance and code quality:

- Lazy loading for project images.
- Asynchronous image decoding.
- Deferred JavaScript execution.
- Removal of unnecessary and repetitive code.
- Efficient DOM manipulation.
- Reusable CSS variables.
- Improved JavaScript organization and event handling.
- Elapsed-time calculation for the visit timer.

These improvements help maintain website responsiveness, reliability, and maintainability.

Google Lighthouse can be used to evaluate performance, accessibility, best practices, and SEO.

## 8. User Experience

The portfolio was designed to provide a simple, professional, and user-friendly experience.

- Clear navigation between the About Me, Projects, and Contact sections.
- Project search and sorting to help visitors find projects easily.
- Light and Dark Mode for different viewing preferences.
- Four customizable color themes for a personalized experience.
- Personalized welcome messages using saved visitor names.
- Persistent user preferences across page refreshes.
- Helpful feedback messages for form validation and API errors.
- Responsive layout for different screen sizes.
- Hover effects and transitions to improve visual interaction.
- Consistent styling across light and dark modes.
- Improved visual consistency and usability.

## 9. Technical Documentation

Detailed technical information about the website is available in [Technical Documentation](docs/technical-documentation.md).

This document explains the project structure, HTML sections, CSS styling, JavaScript functionality, API integration, state management, customizable color themes, code refactoring, performance optimization, deployment, and testing.

## 10. AI Usage

ChatGPT was used during Assignment 4 to support website improvement, innovation, code review, performance optimization, deployment, documentation, and presentation preparation.

AI assistance included implementing customizable color themes, integrating persistent user preferences, reviewing HTML, CSS, and JavaScript, and improving the professional quality of the portfolio.

AI was also used to support presentation planning, technical architecture diagrams, visual aids, and presentation evaluation.

AI-generated suggestions were reviewed, modified, and tested to ensure they matched the project requirements.

Detailed information about AI usage, benefits, challenges, learning outcomes, responsible modifications, and usage logs is available in [AI Usage Report](docs/ai-usage-report.md).