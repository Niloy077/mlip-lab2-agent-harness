---
name: web-testing
description: Explore running web apps with playwright-cli and create, run, and debug maintainable Playwright end-to-end tests.
---

# Web Testing

## Goal

Help coding agents explore a running web application, identify valuable user-facing scenarios, and implement and verify maintainable Playwright end-to-end tests without changing application behavior just to satisfy tests.

## Understand the Application

Before writing tests:

- Inspect the project instructions, package scripts, existing tests, and Playwright configuration. Follow the established test framework and conventions; identify the intended test environment and how to run it.
- Use the running app or start its documented local development server when needed. Explore representative user flows before deciding what behavior to test.

## Identify Test Cases

When deciding what to test:

- Cover important user-visible behavior and outcomes, not implementation details. Include a meaningful successful flow, relevant invalid or unsuccessful actions, and boundary or empty states where they matter.
- Derive expected results from the interface, requirements, and existing behavior. Keep cases focused, deterministic, and independent; avoid duplicative or speculative tests.

Consider successful interactions, unsuccessful interactions, and edge cases.

## Browser Interaction

When exploring the application:

- Use `playwright-cli` to open or connect to the running app and inspect it with `playwright-cli snapshot`; take fresh snapshots after navigation or significant state changes. Use `find` for targeted inspection of large pages.
- Select elements from observed snapshots, preferring accessible roles and names, labels, and placeholders; use stable test IDs when appropriate. Re-snapshot if references become stale. Avoid brittle layout selectors, arbitrary sleeps, and interactions based on guesses.

## Writing Tests

When creating automated tests:

- Write tests with the repository's existing Playwright setup, using clear scenario names, accessible locators, and assertions on meaningful UI outcomes. Reuse shared fixtures and helpers where they improve clarity.
- Isolate test data and state, perform necessary setup and cleanup, and avoid dependence on execution order, live external services, or a developer's personal session.

## Verification

After creating tests:

1. Run the focused test file or scenario using the repository's documented test command.
2. Inspect failures and relevant browser output; fix test assumptions or synchronization when incorrect, and rerun the affected tests.
3. Run the broader relevant suite and confirm the final results.

If a test fails:

- Determine whether the failure is caused by the test, environment, or application behavior. Investigate snapshots, errors, and timing; do not weaken assertions or change application behavior merely to make the test pass. Report suspected product defects with reproducible evidence.

## Completion Criteria

Testing is complete when:

- The selected scenarios pass reliably in the intended environment, and any failures or environment limitations are clearly explained.
- Tests follow repository conventions, assert user-visible outcomes, and leave the application and test data in an appropriate state.