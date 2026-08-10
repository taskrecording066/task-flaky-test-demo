# Flaky test investigation

This repository is a small debugging exercise for a flaky test.

## Task
Reproduce the intermittent failure, identify the cause, and fix it in a minimal, reliable way.

## What to look for
- race conditions
- time-based assertions
- shared mutable state between tests
- test order assumptions

## Suggested workflow
1. Run the test suite repeatedly.
2. Inspect the failing test and its setup.
3. Understand the timing issue or shared state.
4. Make a minimal fix and re-run verification.

## Deliverable
A short explanation of the root cause and the patch that makes the test deterministic.
