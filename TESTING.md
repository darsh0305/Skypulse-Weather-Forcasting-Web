# Testing Strategy
## SkyPulse — Weather Application

---

**Document Version:** 1.0  
**Date:** June 29, 2026  

---

## 1. Testing Overview

This document outlines the testing approach, test cases, and quality assurance strategy for the SkyPulse Weather Application. Testing is primarily manual due to the client-side nature of the application.

---

## 2. Test Categories

| Category | Description |
|----------|-------------|
| Functional | Core features work as expected |
| UI/UX | Visual elements render correctly |
| Responsive | Layout adapts to all screen sizes |
| Performance | Data loads within acceptable time |
| Error Handling | Errors are handled gracefully |
| Security | Input sanitization, no XSS |
| Accessibility | Keyboard nav, ARIA labels, contrast |

---

## 3. Functional Test Cases

| Test ID | Scenario | Steps | Expected Result | Priority |
|---------|----------|-------|-----------------|----------|
| TC-01 | Search valid city | Type "London", click Search | Weather data displays for London | High |
| TC-02 | Search with Enter key | Type "Tokyo", press Enter | Weather data displays for Tokyo | High |
| TC-03 | Search invalid city | Type "xyzabc123", click Search | "City not found" error message shown | High |
| TC-04 | Empty search | Click Search with empty input | "Please enter a city name" message | High |
| TC-05 | Search with spaces | Type "New York", click Search | Weather data for New York displays | Medium |
| TC-06 | Search with special characters | Type "São Paulo", click Search | Weather data displays correctly | Medium |
| TC-07 | Multiple searches | Search "London", then "Paris" | Data updates to Paris, London data replaced | High |
| TC-08 | Forecast displays | Search any valid city | 5 forecast cards appear below current weather | High |
| TC-09 | Temperature display | Search valid city | Temperature shows as rounded integer with °C | Medium |
| TC-10 | Humidity display | Search valid city | Humidity shows as percentage (e.g., 72%) | Medium |

---

## 4. UI/UX Test Cases

| Test ID | Scenario | Expected Result | Priority |
|---------|----------|-----------------|----------|
| TC-11 | Initial page load | Welcome state visible with search bar focused | High |
| TC-12 | Loading state | Spinning loader animation visible during API call | Medium |
| TC-13 | Card hover effects | Cards lift with subtle shadow on hover | Low |
| TC-14 | Weather icon animation | Weather icon has gentle floating animation | Low |
| TC-15 | Background orbs | Animated gradient orbs move smoothly | Low |
| TC-16 | Logo animation | Sun logo rotates slowly | Low |
| TC-17 | Error shake animation | Error state card shakes on appearance | Low |
| TC-18 | Staggered forecast cards | Forecast cards appear with sequential delay | Low |
| TC-19 | Search button hover | Button lifts with glow effect | Low |
| TC-20 | Gradient text | Logo "SkyPulse" shows cyan-to-purple gradient | Medium |

---

## 5. Responsive Test Cases

| Test ID | Viewport | Elements to Verify | Expected Layout |
|---------|----------|--------------------|-----------------|
| TC-21 | 1920×1080 (Desktop) | All sections | Full 5-col forecast, 4-col stats |
| TC-22 | 1024×768 (Tablet Landscape) | All sections | Full layout, slightly reduced spacing |
| TC-23 | 768×1024 (Tablet Portrait) | All sections | 3-col forecast, 2-col stats |
| TC-24 | 414×896 (iPhone 11) | All sections | Stacked search, 2-col forecast & stats |
| TC-25 | 375×667 (iPhone SE) | All sections | Compact layout, no horizontal overflow |
| TC-26 | 360×640 (Small Android) | All sections | Minimum viable layout, readable text |
| TC-27 | 320×568 (iPhone 5) | All sections | Single/double column, no overflow |

---

## 6. Error Handling Test Cases

| Test ID | Scenario | Steps | Expected Result |
|---------|----------|-------|-----------------|
| TC-28 | Network offline | Disconnect internet, search | "Unable to connect" error message |
| TC-29 | Invalid API key | Set wrong API key, search | "API configuration error" message |
| TC-30 | Rate limit exceeded | Make 60+ calls in 1 minute | "Too many requests" message |
| TC-31 | Server error | API returns 500+ | "Weather service unavailable" message |
| TC-32 | Slow network | Throttle to Slow 3G, search | Loading state visible, data eventually loads |

---

## 7. Security Test Cases

| Test ID | Scenario | Input | Expected Result |
|---------|----------|-------|-----------------|
| TC-33 | XSS via search input | `<script>alert(1)</script>` | Input sanitized, no script execution |
| TC-34 | HTML injection | `<b>bold</b>` | Tags stripped, plain text searched |
| TC-35 | SQL-like input | `'; DROP TABLE--` | Treated as city name, 404 error shown |

---

## 8. Accessibility Test Cases

| Test ID | Scenario | Expected Result |
|---------|----------|-----------------|
| TC-36 | Keyboard navigation | Tab navigates to input → button, Enter triggers search |
| TC-37 | Screen reader | ARIA labels read correctly for all interactive elements |
| TC-38 | Color contrast | All text meets WCAG 2.1 AA contrast ratio |
| TC-39 | Focus indicator | Visible focus ring on input and button |

---

## 9. Browser Compatibility Matrix

| Browser | Version | Windows | macOS | Android | iOS |
|---------|---------|---------|-------|---------|-----|
| Chrome | 90+ | ✅ | ✅ | ✅ | ✅ |
| Firefox | 88+ | ✅ | ✅ | ✅ | — |
| Safari | 14+ | — | ✅ | — | ✅ |
| Edge | 90+ | ✅ | ✅ | — | — |

---

## 10. How to Run Tests

### Manual Testing
1. Open `index.html` in a browser
2. Walk through each test case in order
3. Record pass/fail and any observations
4. For responsive tests, use browser DevTools (F12 → Toggle Device Toolbar)

### Network Testing
1. Open DevTools → Network tab
2. Set throttling to "Offline" or "Slow 3G"
3. Perform searches and observe behavior

### Accessibility Testing
1. Use browser built-in Accessibility inspector
2. Navigate entire app using only keyboard (Tab, Enter, Escape)
3. Test with a screen reader (NVDA on Windows, VoiceOver on macOS)

---

*End of Testing Document*
