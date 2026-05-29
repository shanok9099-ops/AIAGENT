# Playwright Automation Project

A modern test automation framework built with Playwright for end-to-end testing of web applications.

## Features

- **Cross-browser testing**: Chrome, Firefox, and Safari
- **TypeScript support**: Full type safety and intellisense
- **Parallel execution**: Run tests concurrently for faster feedback
- **Visual debugging**: Built-in debugging tools and trace viewer
- **HTML reporting**: Comprehensive test reports

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Running Tests

- **Run all tests**:
  ```bash
  npm test
  ```

- **Run tests in headed mode** (see browser):
  ```bash
  npm run test:headed
  ```

- **Run tests in debug mode**:
  ```bash
  npm run test:debug
  ```

- **Run tests with UI mode**:
  ```bash
  npm run test:ui
  ```

- **Generate test code**:
  ```bash
  npm run codegen
  ```

### Project Structure

```
├── tests/                      # Test files
│   └── example.spec.ts        # Example test file
├── playwright.config.ts        # Playwright configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Project dependencies
└── README.md                  # This file
```

### Configuration

Edit `playwright.config.ts` to customize:
- Test directory
- Browser types
- Base URL
- Reporters
- Timeout settings

### View Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

## License

ISC
