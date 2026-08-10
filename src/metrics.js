export function createMetrics() {
  let total = 0;
  let calls = 0;

  return {
    record(value) {
      total += Number(value || 0);
      calls += 1;
    },
    average() {
      return calls === 0 ? 0 : total / calls;
    },
    reset() {
      total = 0;
      calls = 0;
    }
  };
}
