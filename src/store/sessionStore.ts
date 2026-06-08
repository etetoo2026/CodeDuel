import { create } from "zustand";

export interface Challenge {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  solutionCode: string;
  language: string;
}

interface SessionStore {
  challenge: Challenge | null;
  userCode: string;
  timeLeft: number;
  running: boolean;
  showDiff: boolean;
  setChallenge: (c: Challenge) => void;
  setUserCode: (code: string) => void;
  startTimer: (seconds: number) => void;
  tick: () => void;
  stopTimer: () => void;
  toggleDiff: () => void;
}

export const CHALLENGES: Challenge[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    description: "Given an array of integers and a target, return indices of the two numbers that add up to target.",
    language: "typescript",
    starterCode: `function twoSum(nums: number[], target: number): number[] {\n  // your code here\n  return [];\n}`,
    solutionCode: `function twoSum(nums: number[], target: number): number[] {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const comp = target - nums[i];\n    if (map.has(comp)) return [map.get(comp)!, i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
  },
  {
    id: "palindrome",
    title: "Valid Palindrome",
    description: "Check if a string is a palindrome, considering only alphanumeric characters.",
    language: "typescript",
    starterCode: `function isPalindrome(s: string): boolean {\n  // your code here\n  return false;\n}`,
    solutionCode: `function isPalindrome(s: string): boolean {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  return clean === clean.split('').reverse().join('');\n}`,
  },
  {
    id: "fib",
    title: "Fibonacci",
    description: "Return the nth Fibonacci number.",
    language: "typescript",
    starterCode: `function fib(n: number): number {\n  // your code here\n  return 0;\n}`,
    solutionCode: `function fib(n: number): number {\n  if (n <= 1) return n;\n  let a = 0, b = 1;\n  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n  return b;\n}`,
  },
];

export const useSessionStore = create<SessionStore>((set) => ({
  challenge: null,
  userCode: "",
  timeLeft: 0,
  running: false,
  showDiff: false,
  setChallenge: (c) => set({ challenge: c, userCode: c.starterCode, showDiff: false }),
  setUserCode: (userCode) => set({ userCode }),
  startTimer: (seconds) => set({ timeLeft: seconds, running: true }),
  tick: () => set(s => ({ timeLeft: Math.max(0, s.timeLeft - 1), running: s.timeLeft > 1 })),
  stopTimer: () => set({ running: false }),
  toggleDiff: () => set(s => ({ showDiff: !s.showDiff })),
}));
