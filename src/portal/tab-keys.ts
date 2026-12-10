export function getNextTabIndex(key: string, current: number, count: number) {
  switch (key) {
    case "ArrowLeft": return (current - 1 + count) % count;
    case "ArrowRight": return (current + 1) % count;
    case "Home": return 0;
    case "End": return count - 1;
    default: return undefined;
  }
}
