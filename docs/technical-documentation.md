# Technical Documentation

## 1. Project Overview

My Portfolio is an interactive personal website developed using HTML, CSS, and JavaScript.

The website introduces the developer, showcases academic projects, and provides interactive features for visitors.

In Assignment 4, the website was enhanced with customizable color themes, persistent user preferences, improved code quality, and performance optimizations. It was also deployed using GitHub Pages.

## 2. Technologies Used

- **HTML:** Defines the website structure and content.
- **CSS:** Handles styling, layout, responsiveness, CSS variables, and theme customization.
- **JavaScript:** Implements interactive features and application logic.
- **Quotes API:** Retrieves inspirational quotes.
- **localStorage:** Stores visitor names, selected colors, and theme preferences.
- **GitHub Pages:** Provides website hosting and deployment.
- **Google Lighthouse:** Evaluates website performance, accessibility, best practices, and SEO.

## 3. Project Structure

```text
project/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   ├── Daleel.jpg
│   └── FileSystem.jpg
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
└── .gitignore
```

## 4. Functional Implementation

### 4.1 Navigation

JavaScript controls navigation between the About Me, Projects, and Contact sections.

The `showSection()` function updates the active section without reloading the page.

### 4.2 API Integration

The website uses an external Quotes API to retrieve inspirational quotes.

The `fetchQuote()` function:

1. Sends a request using `fetch()`.
2. Checks whether the response is successful.
3. Converts the response into JSON.
4. Validates the received data.
5. Displays the quote and its author.
6. Shows a user-friendly error message if the request fails.

The quote button is temporarily disabled while a request is being processed to prevent repeated requests.

### 4.3 Project Search and Sorting

Visitors can search for projects by name and sort them alphabetically.

- Search uses `includes()` to match project names.
- Sorting uses `sort()` and `localeCompare()`.
- A message appears when no matching projects are found.
- Project names are cached to reduce repeated DOM operations.
- DocumentFragment is used to improve DOM updates during sorting.

### 4.4 Contact Form Validation

The contact form collects a visitor's name, email, and message.

JavaScript validates:

- Required fields are not empty.
- The email follows a valid format.
- Appropriate feedback is displayed after validation.

The form demonstrates client-side validation and does not send messages to a backend server.

### 4.5 Visit Timer

The website uses `setInterval()` to update a timer every second.

Elapsed time is calculated using `Date.now()` to improve timer accuracy and is displayed in minutes and seconds.

### 4.6 Coding Level Selector

Visitors can select Beginner or Advanced.

JavaScript displays a different personalized message based on the selected level.

### 4.7 Dark Mode

Visitors can switch between light and dark themes.

JavaScript adds or removes the `dark-mode` class from the page.

CSS variables maintain consistent styling across both modes.

The selected theme is stored using `localStorage` and restored when the page reloads.

### 4.8 Visitor Name

Visitors can enter and save their names.

The name is stored using `localStorage` and displayed in a personalized welcome message.

### 4.9 Customizable Color Themes

Visitors can personalize the website by selecting one of four available colors.

| Color | HEX Code |
|---|---|
| Slate | `#4a4e69` |
| Purple | `#a17bb8` |
| Blue | `#547e98` |
| Green | `#648b79` |

JavaScript updates the selected color using CSS variables.

The selected color is saved using `localStorage` and restored when the website reloads.

Color customization is compatible with both light and dark modes.

### 4.10 Responsive Design

The website uses CSS media queries and flexible layouts to adapt to different screen sizes.

Navigation, project cards, forms, and interactive elements adjust according to the available screen space.

## 5. State Management

The website uses browser localStorage to maintain persistent information.

| Stored Preference | Purpose |
|---|---|
| Theme | Stores the selected light or dark mode. |
| Visitor Name | Stores the visitor's name. |
| Selected Color | Stores the selected website color. |

These values are retrieved when the website loads.

Error handling is implemented to manage localStorage failures and prevent unexpected interruptions.

## 6. Performance Optimization

The website includes several performance improvements:

- Lazy loading for project images.
- Asynchronous image decoding.
- Deferred JavaScript execution.
- Organized CSS and JavaScript.
- Removal of unused and repeated code.
- Efficient DOM manipulation.
- Cached project names.
- Reusable CSS variables.

### 6.1 Code Quality Improvements

The source code was reviewed and refactored to improve readability and maintainability.

The improvements include:

- Consistent formatting and indentation.
- Separation of HTML, CSS, and JavaScript.
- Removal of unnecessary inline styles.
- Replacement of inline event handlers with JavaScript event listeners.
- Improved function organization.
- Removal of redundant code.
- Improved error handling.

### 6.2 Lighthouse Evaluation

Google Lighthouse is used to evaluate the following categories:

- Performance.
- Accessibility.
- Best Practices.
- SEO.

## 7. Testing

The following features were tested manually:

- Navigation between portfolio sections.
- Fetching and refreshing inspirational quotes.
- Searching and sorting projects.
- Contact form validation.
- Visit timer updates.
- Beginner and Advanced messages.
- Switching between light and dark themes.
- Restoring saved theme and visitor name.
- Displaying project images.
- Switching between the four available colors.
- Restoring saved color preferences.
- Combining color customization with light and dark modes.
- Responsive layouts on different screen sizes.
- Existing website functionality after code refactoring.

### 7.1 Error Handling

The website provides error-handling mechanisms for:

- Failed API requests.
- Invalid API responses.
- Empty project search results.
- Missing contact form fields.
- Invalid email addresses.
- localStorage failures.

### 7.2 Compatibility Testing

The website can be tested across desktop, tablet, and mobile devices using modern web browsers, including:

- Google Chrome.
- Microsoft Edge.
- Firefox.
- Safari.

## 8. Limitations

- The contact form does not connect to a backend service.
- Inspirational quotes require an internet connection.
- Visitor preferences are stored locally in the browser.
- Saved preferences are not synchronized across different devices.

## 9. Website Deployment

The portfolio is deployed using GitHub Pages.

GitHub Pages provides static website hosting and allows visitors to access the portfolio online without installing additional software.

[View Live Website](YOUR_GITHUB_PAGES_URL)

## 10. Future Improvements

- Backend and database integration.
- Actual contact form message delivery.
- Additional projects and interactive features.
- Enhanced accessibility.

## 11. AI Assistance

ChatGPT was used for theme customization, code review, performance optimization, deployment guidance, documentation, and presentation preparation.

Detailed AI usage records are available in [AI Usage Report](ai-usage-report.md).