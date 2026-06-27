// AI Prompt Library: copyable prompts for Claude Code (or any AI coding assistant).
// Each entry: id, title, category, whenToUse, prompt (use [BRACKETS] as fill-in-the-blank placeholders).
const PROMPTS_DATA = [
  {
    id: "explain-concept-simply",
    title: "Explain a concept simply",
    category: "Understanding",
    whenToUse: "When you hit a term or idea you don't understand yet, before writing any code.",
    prompt:
      "Explain [CONCEPT] to me like I'm a complete beginner with no programming background. Use a simple real-world analogy, then a tiny code example if relevant, then tell me one common mistake beginners make with it.",
  },
  {
    id: "explain-error",
    title: "Debug an error message",
    category: "Debugging",
    whenToUse: "When you get an error you don't understand. Paste the FULL error text, not just the last line.",
    prompt:
      "I'm getting this error in my React Native / Expo project:\n\n[PASTE FULL ERROR MESSAGE HERE]\n\nHere is the relevant code:\n\n[PASTE THE CODE FILE OR FUNCTION]\n\nExplain in plain English what this error means, why it's likely happening here, and show me the smallest possible fix. Don't rewrite my whole file -- just fix this issue.",
  },
  {
    id: "create-rn-screen",
    title: "Create a new React Native screen",
    category: "Building",
    whenToUse: "When you want to add a new screen to your Expo app and need a clean starting point.",
    prompt:
      "Create a new React Native screen component called [ScreenName] for my Expo app. It should: [LIST WHAT IT SHOULD DO/SHOW, e.g. 'show a list of tasks from state, with an input and Add button at the top']. Keep it simple and beginner-readable, with comments explaining the non-obvious parts. Use functional components and hooks.",
  },
  {
    id: "refactor-code",
    title: "Refactor code without changing behavior",
    category: "Improving",
    whenToUse: "When your code works but feels messy, repetitive, or hard to read.",
    prompt:
      "Here is a working piece of code from my app:\n\n[PASTE CODE]\n\nPlease refactor it to be cleaner and easier to read, without changing what it actually does. Explain what you changed and why, in plain language, as if teaching a beginner.",
  },
  {
    id: "improve-ui",
    title: "Make the UI look better",
    category: "Improving",
    whenToUse: "When your screen works but looks plain, cramped, or visually inconsistent.",
    prompt:
      "Here is the styling code for a screen in my Expo app:\n\n[PASTE STYLESHEET / COMPONENT CODE]\n\nSuggest specific improvements to spacing, alignment, color contrast, and visual hierarchy to make it look more polished, while keeping it simple enough for a beginner to understand and maintain. Explain each change in one short sentence.",
  },
  {
    id: "generate-quiz-questions",
    title: "Create quiz questions about a topic I just learned",
    category: "Learning",
    whenToUse: "After finishing a lesson, to test whether you actually understood it.",
    prompt:
      "I just learned about [TOPIC, e.g. 'props vs state in React Native']. Create 3 multiple-choice quiz questions to test my understanding, each with 4 options, the correct answer marked, and a one-sentence explanation of why it's correct. Keep the questions beginner-level, not trick questions.",
  },
  {
    id: "check-security-issues",
    title: "Check my code for beginner security issues",
    category: "Security",
    whenToUse: "Before sharing code publicly or shipping a feature that touches passwords, keys, or user data.",
    prompt:
      "Review this code for common beginner security mistakes (like hard-coded API keys/secrets, storing passwords in plain text, missing HTTPS, or missing authorization checks):\n\n[PASTE CODE]\n\nList each issue you find in plain language, why it matters, and the simplest safe fix. If you find nothing serious, say so honestly.",
  },
  {
    id: "play-store-prep",
    title: "Help me prepare for Play Store submission",
    category: "Publishing",
    whenToUse: "When your app is feature-complete and you're getting ready to publish.",
    prompt:
      "I'm getting my Expo/React Native app ready to publish to the Google Play Store. Walk me through, as a checklist, what I still need to do: app.json/app config settings (name, package name, version), building an AAB with EAS Build, what to prepare for the Play Console listing (icon sizes, screenshots, descriptions, privacy policy, data safety form), and anything beginners commonly forget.",
  },
  {
    id: "explain-my-error-stack-trace",
    title: "Make sense of a confusing stack trace",
    category: "Debugging",
    whenToUse: "When the error is long, has many file names/line numbers, and you don't know where to even start.",
    prompt:
      "Here is a long error / stack trace from my app:\n\n[PASTE THE FULL STACK TRACE]\n\nWalk me through it top to bottom in plain English: which line is the actual root cause, which lines are just 'the error traveling through other code', and what is the single most likely fix.",
  },
  {
    id: "plan-a-feature",
    title: "Plan a new feature before coding it",
    category: "Building",
    whenToUse: "Before diving into code for a feature bigger than a few lines -- get a plan first.",
    prompt:
      "I want to add this feature to my app: [DESCRIBE THE FEATURE IN PLAIN ENGLISH]. Before writing code, give me a short plan: what new components/screens are needed, what state needs to be tracked, whether it needs any backend/API calls, and the order I should build the pieces in. Keep it beginner-friendly and concrete.",
  },
  {
    id: "write-simple-tests",
    title: "Help me think through edge cases",
    category: "Improving",
    whenToUse: "Before considering a feature 'done' -- find the situations you didn't think of.",
    prompt:
      "Here is a feature/function in my app:\n\n[PASTE CODE]\n\nList the edge cases or unusual situations a real user might hit that could break this (e.g. empty input, no internet connection, very long text, tapping twice quickly). For each one, suggest a simple, beginner-level fix.",
  },
  {
    id: "explain-android-fundamentals-modern",
    title: "Translate an old Android concept into modern Expo terms",
    category: "Understanding",
    whenToUse: "When reading classic Android docs (Java/Kotlin) and you want to know the React Native / Expo equivalent.",
    prompt:
      "In classic Android development, [DESCRIBE THE CONCEPT, e.g. 'an Activity's onPause() lifecycle method']. What is the closest equivalent concept or tool in React Native / Expo today, and how would I actually use it in my code? Give a short example.",
  },
];
