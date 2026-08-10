# Flaky test investigation

This is a short debugging task designed for a 15–25 minute recording.

## Goal
Diagnose a flaky test, identify the root cause, and fix it without hiding the real behavior.

## Apps to use
- Terminal
- VS Code
- Test runner / browser if needed

## Exact recording steps
1. Open the repo and explain that you are investigating an intermittent failing test.
2. In the terminal, run the test suite repeatedly to show the issue is inconsistent.
3. Explain that flakiness usually means state leakage, timing assumptions, or reuse of a shared object.
4. Open the test and implementation files in VS Code.
5. Inspect the shared state pattern and note that the test is reusing a mutable object across runs or depending on object state from earlier tests.
6. Explain the root cause out loud: the same counter or object instance is being reused, so test order matters and the result changes depending on timing.
7. Fix the issue by creating a fresh object or resetting state before each test and removing brittle assumptions.
8. Re-run the focused test suite to confirm the failure is eliminated.
9. Summarize the lesson: deterministic tests must not depend on shared global state or timing.

## What you should say while recording
- "This is a classic flaky test because the result depends on prior state, not on the behavior under test."
- "I’m not changing the requirement; I’m fixing the test environment so it reflects the real behavior consistently."
- "The important part is making the test deterministic and easy to reason about."

## Deliverable
A short root-cause explanation and a minimal patch that makes the test pass reliably.
