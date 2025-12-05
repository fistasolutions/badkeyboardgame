export interface Level {
    id: number;
    title: string;
    description: string;
    salary: number;
    codeSnippet: string;
    brokenKeys: string[]; // Keys that might fail
    failureRate: number; // 0.0 to 1.0 chance of failure
    scrambleChance: number; // 0.0 to 1.0 chance of wrong char
}

export const LEVELS: Level[] = [
    {
        id: 1,
        title: "Junior Dev - FizzBuzz",
        description: "Welcome to the interview. Let's start with something simple. Just type out this FizzBuzz solution. Oh, ignore the sticky 'e' key.",
        salary: 60000,
        codeSnippet: `function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}`,
        brokenKeys: ['e', 'E'],
        failureRate: 0.3,
        scrambleChance: 0.0,
    },
    {
        id: 2,
        title: "Mid-Level - Array Reduce",
        description: "Good job. Now, let's see you handle some array manipulation. The keyboard seems to be acting up a bit more. 'r' and 't' are finicky.",
        salary: 95000,
        codeSnippet: `const sum = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

const average = sum / numbers.length;
console.log(\`Average: \${average}\`);`,
        brokenKeys: ['r', 'R', 't', 'T'],
        failureRate: 0.5,
        scrambleChance: 0.1,
    },
    {
        id: 3,
        title: "Senior Dev - Async/Await",
        description: "Impressive. But can you handle async logic while your keyboard is practically falling apart? 's', 'a', and 'c' are unreliable.",
        salary: 140000,
        codeSnippet: `async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
  }
}`,
        brokenKeys: ['s', 'S', 'a', 'A', 'c', 'C'],
        failureRate: 0.7,
        scrambleChance: 0.2,
    },
    {
        id: 4,
        title: "Tech Lead - React Component",
        description: "Final round. Build this component. Your keyboard is basically garbage now. Good luck.",
        salary: 220000,
        codeSnippet: `export default function Button({ onClick, children }) {
  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded"
      onClick={onClick}
    >
      {children}
    </button>
  );
}`,
        brokenKeys: ['o', 'O', 'l', 'L', 'i', 'I', 'u', 'U'],
        failureRate: 0.8,
        scrambleChance: 0.4,
    }
];
