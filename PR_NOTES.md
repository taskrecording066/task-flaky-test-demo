# Flaky test notes

The intermittent failure is caused by shared state in tests that reuse a singleton object.

Fix idea: create a fresh instance per test or reset the state before each run. Avoid relying on execution timing in assertions.
