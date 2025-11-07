# E2E Testing with Playwright

## Run Tests

```bash
# Run all tests
npm run e2e

# Run tests in UI mode
npm run e2e:ui

# Run tests in headed mode (see browser)
npm run e2e:headed

# Show test report
npm run e2e:report
```

## Test Coverage

- **login.spec.ts**: Login page functionality
- **navigation.spec.ts**: Menu navigation, theme toggle, language switch
- **agents.spec.ts**: Agents page loading and display
- **weapons.spec.ts**: Weapons page functionality

## Notes

- Tests require the app to be running on `http://localhost:4200`
- Backend API should be running on `https://localhost:7049`
- Auth0 authentication is mocked for testing
