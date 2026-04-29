# Contributing to monetizedev

Thank you for your interest in contributing! 🎉

## How to Contribute

### Report Incorrect Data

If you find incorrect or outdated information:

1. [Open an issue](https://github.com/monetize-dev/monetizedev/issues/new) describing the problem
2. Include the platform name, the incorrect field, and what the correct value should be
3. Provide a source link if possible

### Add a New Platform

1. Fork the repository
2. Find the appropriate JSON file in `src/data/`
3. Add your platform entry following the existing format:

```json
{
  "name": "Platform Name",
  "domain": "example.com",
  "bestOf": "Best for...",
  "verified": true,
  "popularity": "High",
  "revenueModel": "CPC, CPM",
  "features": ["Feature 1", "Feature 2"],
  "requirements": "Requirements here",
  "paymentMethods": "PayPal, Wire Transfer",
  "minimumWithdraw": "$50",
  "paymentCycle": "NET 30"
}
```

4. Run validation:

```bash
npm run validate
```

5. Run tests:

```bash
npm test
```

6. Submit a Pull Request

### Guidelines

- **Accuracy**: Only add verified, real platforms
- **Completeness**: Fill in as many fields as possible
- **Formatting**: Follow the existing JSON structure exactly
- **One PR per platform**: Keep changes focused

## Development Setup

```bash
# Clone
git clone https://github.com/monetize-dev/monetizedev.git
cd monetizedev

# Validate data
npm run validate

# Run tests
npm test

# Build for distribution
npm run build
```

## Questions?

Open an issue or reach out at [monetizedev.com/contact](https://monetizedev.com/contact).
