// Lesson content. Each lesson follows the site's teaching philosophy:
// explain simply -> analogy -> tiny example -> common mistake -> memory trick -> practice task -> quiz.
//
// Fields:
//   id, level, title, summary, difficulty, estimatedTime, keyConcepts[]
//   explanation[]  -- array of short paragraphs (plain text, beginner English)
//   analogy, diagram[] (text "boxes" rendered as a simple flow), memoryTrick
//   example, commonMistakes[], practiceTask, quiz{ question, choices[], answerIndex, explanation }
const LESSONS_DATA = [
  {
    id: "what-is-an-app",
    level: 0,
    title: "What Is an App, Really?",
    summary: "Strip away the jargon and look at what an 'application' actually is.",
    difficulty: "Beginner",
    estimatedTime: "8 min",
    keyConcepts: ["Application", "Mobile app vs website", "Android vs iOS"],
    explanation: [
      "An 'app' (short for application) is just a program -- a set of instructions -- that runs on a device and lets a person do something: send a message, track a workout, play a game, learn a language.",
      "A mobile app is built specifically to run on a phone or tablet, using that device's screen size, touch input, camera, GPS, and so on. A website is built to run inside a browser (Chrome, Safari) on any device. Some products exist as both -- the underlying idea is the same, but the technology and rules around them differ.",
      "Android and iOS are 'operating systems' -- the base software that runs your phone and decides how apps are allowed to behave. Android (made by Google) and iOS (made by Apple) are the two big ones. An app written for one does not automatically run on the other, which is why tools like React Native and Expo exist: they let you write one app that can be packaged for both.",
    ],
    analogy:
      "Think of an operating system (Android/iOS) as the country your app 'lives' in. Each country has its own laws, language, and currency. An app is like a business operating there -- it has to follow that country's rules to open its doors. React Native is like a translator and legal advisor that helps your one business plan work in both countries at once, instead of building two completely separate businesses from scratch.",
    diagram: [
      "[ You tap the app icon ]",
      "        |",
      "        v",
      "[ Operating System (Android/iOS) starts the app's code ]",
      "        |",
      "        v",
      "[ App draws its screen + waits for you to do something ]",
    ],
    memoryTrick:
      "App = A Program that Performs something. If it doesn't let you DO something, it's not really an app -- it's just a picture.",
    example:
      "Instagram is a mobile app (built for phones, using your camera and touch gestures) AND it also has a website version you can use in a browser with fewer features. Same idea, two different technical 'bodies'.",
    commonMistakes: [
      "Thinking 'app' only means something downloaded from a store -- websites can feel like apps too (these are sometimes called 'web apps').",
      "Assuming an app built for Android will automatically work on an iPhone without any extra work.",
    ],
    practiceTask:
      "Open 3 apps on your phone right now. For each one, write one sentence describing what 'thing' it lets you do (not what it looks like -- what it DOES).",
    quiz: {
      question: "What is the main difference between a mobile app and a website?",
      choices: [
        "Mobile apps are always more expensive to make",
        "A mobile app is built to run on a device (phone/tablet) directly, a website runs inside a browser",
        "Websites cannot have buttons",
        "There is no real difference",
      ],
      answerIndex: 1,
      explanation:
        "A mobile app is installed and runs directly on the device's operating system, while a website is loaded and run inside a browser. Both can do similar things, but the underlying technology is different.",
    },
  },
  {
    id: "frontend-backend-database",
    level: 0,
    title: "Frontend vs Backend vs Database",
    summary: "The three big pieces almost every real app is made of.",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    keyConcepts: ["Frontend", "Backend", "Database", "Server", "Client", "API", "Local storage"],
    explanation: [
      "The frontend (also called the 'client') is everything the user actually sees and touches: the screens, buttons, colors, text inputs. When you build a React Native app, you are mostly building the frontend.",
      "The backend is the part that runs somewhere else -- usually on a server -- and does the work the frontend can't or shouldn't do itself: storing data permanently, checking passwords, talking to other services. The frontend talks to the backend using an API (a defined way of asking for and sending data).",
      "A database is where information is stored long-term in an organized way -- think of it as a very smart, searchable filing cabinet. The backend usually reads from and writes to the database; the frontend almost never touches the database directly.",
      "Not every app needs a backend and database on day one. Small apps (like a counter or a simple notes app) can store everything in 'local storage' -- a small storage space directly on the user's device. You only need a real backend once you need to share data between devices, between users, or keep data safe even if the phone is lost.",
    ],
    analogy:
      "Imagine a restaurant. The frontend is the dining room and the menu -- what the customer sees and interacts with. The backend is the kitchen -- where the real work happens, out of sight. The database is the pantry and fridge -- where ingredients (data) are stored. The waiter going back and forth between dining room and kitchen is the API.",
    diagram: [
      "[ Frontend (app screens) ]",
      "        |  (asks for / sends data via API)",
      "        v",
      "[ Backend (server logic) ]",
      "        |  (reads / writes)",
      "        v",
      "[ Database (long-term storage) ]",
    ],
    memoryTrick:
      "FBD, like a meal: Frontend = the plate you see, Backend = the kitchen cooking it, Database = the pantry it came from.",
    example:
      "In a to-do app with accounts: the frontend is the screen where you type a task and tap 'Add'. The backend receives that request, checks you're logged in, and saves the task. The database is where that task actually lives so it's still there tomorrow, on any device you log into.",
    commonMistakes: [
      "Trying to build a backend and database before you've even finished the frontend screens -- for learning, build the frontend with fake/local data first.",
      "Confusing 'server' (a computer that's always on, waiting to respond to requests) with 'database' (the storage system) -- a server often uses a database, but they are not the same thing.",
    ],
    practiceTask:
      "Pick any app you use daily. Write down: what do you think is frontend-only (just visuals), and what must be talking to a backend/database (because the data needs to persist or be shared)?",
    quiz: {
      question: "Why doesn't a simple counter app need a backend or database?",
      choices: [
        "Because counter apps are not real apps",
        "Because its data (the count) can be stored locally on the device and doesn't need to be shared or kept safe elsewhere",
        "Because backends are illegal for small apps",
        "Because counters can't use the internet",
      ],
      answerIndex: 1,
      explanation:
        "A backend and database are needed when data must be shared across devices/users or protected from device loss. A simple counter's value can just live in local storage on the device.",
    },
  },
  {
    id: "tap-a-button",
    level: 0,
    title: "What Happens When You Tap a Button?",
    summary: "Follow one tap all the way from your finger to the result on screen.",
    difficulty: "Beginner",
    estimatedTime: "9 min",
    keyConcepts: ["Event", "State", "API", "Render"],
    explanation: [
      "When you tap a button in an app, the operating system notices a touch happened at a certain spot on the screen and tells the app's code: 'something was tapped here.' This is called an event.",
      "The app's code has attached a small set of instructions to that button -- 'when tapped, do this'. That instruction might change something in memory (called state, e.g. 'increase count by 1'), send a request to a server (an API call), or both.",
      "Once the instruction finishes, the app updates what's shown on screen to match the new situation. In React Native, this redraw is called a re-render, and it usually happens automatically whenever state changes -- you don't manually repaint pixels.",
      "If the button's action needs data from the internet (like 'log in' or 'load my messages'), there's a short delay while the app waits for the server to respond. Good apps show a loading spinner during that wait so the user knows something is happening.",
    ],
    analogy:
      "Tapping a button is like ringing a doorbell. The bell ringing is the 'event'. Someone inside hears it and decides what to do (open the door, ignore it, shout 'coming!') -- that's your code's instructions. If they need to grab their keys first, that's the 'waiting for the server' delay. Once they open the door, you see the result -- that's the re-render.",
    diagram: [
      "[ Finger taps button ]",
      "        |",
      "        v",
      "[ Event fires: 'onPress' ]",
      "        |",
      "        v",
      "[ Your code runs (update state / call API) ]",
      "        |",
      "        v",
      "[ Screen re-renders to show the new result ]",
    ],
    memoryTrick: "Tap -> Event -> Code runs -> State changes -> Screen redraws. TECS, like 'tech-s'.",
    example:
      "In a 'Like' button on a post: tap -> event fires -> code flips 'liked' from false to true and maybe sends that to a server -> the heart icon instantly turns red because the screen re-rendered based on the new state.",
    commonMistakes: [
      "Forgetting that a tap that needs the internet takes time -- not showing any loading feedback makes the app feel broken or frozen.",
      "Changing what's on screen directly instead of changing the underlying state -- in React Native you almost always update state and let the framework redraw the screen for you.",
    ],
    practiceTask:
      "Find a 'Like' or 'Favorite' button in any app. Tap it and watch closely: does it change instantly, or is there a tiny delay/spinner? What does that tell you about whether it talks to a server?",
    quiz: {
      question: "In React Native, what usually causes a screen to visually update?",
      choices: [
        "Manually repainting each pixel in your code",
        "A change in state, which triggers an automatic re-render",
        "Restarting the whole app",
        "Nothing -- screens update on a fixed timer only",
      ],
      answerIndex: 1,
      explanation:
        "React Native (like React) watches for state changes and automatically re-renders the affected parts of the screen -- you describe what the UI should look like for a given state, not how to repaint it.",
    },
  },
  {
    id: "reading-docs",
    level: 1,
    title: "Reading Documentation Without Panicking",
    summary: "Turn intimidating docs pages into a tool you actually use.",
    difficulty: "Beginner",
    estimatedTime: "8 min",
    keyConcepts: ["Documentation", "API reference", "Dependency"],
    explanation: [
      "Documentation ('docs') is the official instruction manual written by the people who made a tool or library. It usually has guides (step-by-step explanations) and an API reference (a dry, complete list of every function/component and exactly what it accepts and returns).",
      "You are not meant to read documentation top-to-bottom like a novel. Skim the table of contents, find the section that matches your current problem, and read just that. Code examples are usually more useful than the paragraphs around them -- read the example first, then read the text to understand the parts you don't recognize.",
      "If a docs page uses a term you don't know, that's normal -- even experienced developers constantly look up terms. Keep this site's Glossary open in another tab while you read official docs.",
    ],
    analogy:
      "Reading docs is like using a cookbook's index instead of reading the whole book to make one dish. You don't read every recipe -- you jump straight to 'Chapter 4: Pasta' because that's what you're cooking tonight.",
    diagram: [
      "[ You have a specific question ]",
      "        |",
      "        v",
      "[ Search the docs site for that exact term ]",
      "        |",
      "        v",
      "[ Read the code example FIRST ]",
      "        |",
      "        v",
      "[ Read surrounding text only for parts you don't get ]",
    ],
    memoryTrick: "Docs are a dictionary, not a story. Look up, don't read through.",
    example:
      "If you need to know how to show an image in Expo, you don't read the entire Expo docs site -- you search 'Image' on docs.expo.dev, land on the Image component page, copy the example, and adjust it.",
    commonMistakes: [
      "Trying to fully understand every word on a docs page before writing any code -- it's fine to copy an example and learn by tweaking it.",
      "Giving up after one confusing paragraph instead of scrolling down to the code example, which is often clearer than the text.",
    ],
    practiceTask:
      "Go to docs.expo.dev, use the search bar to look up 'Button', and find the smallest code example on that page. Don't run it yet -- just identify which lines are the 'import' and which lines are the actual component.",
    quiz: {
      question: "What's the recommended way to use documentation as a beginner?",
      choices: [
        "Read every page from the start in order",
        "Memorize the entire API reference before writing code",
        "Search for your specific question, jump to that section, and lean on the code examples",
        "Avoid documentation and only use AI tools",
      ],
      answerIndex: 2,
      explanation:
        "Docs work best as a reference you dip into for specific answers, not a book you read cover to cover. Code examples are usually the fastest way to understand a new concept.",
    },
  },
  {
    id: "debugging-like-a-detective",
    level: 1,
    title: "Debugging Like a Detective",
    summary: "Errors are clues, not insults. Learn to read them calmly.",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    keyConcepts: ["Bug", "Debugging", "Error message", "Stack trace"],
    explanation: [
      "A 'bug' is anything that doesn't behave the way you expected -- a crash, wrong text on screen, a button that does nothing. Debugging is the process of figuring out why, and fixing it.",
      "An error message is the computer's attempt to tell you exactly what went wrong and often where. It can look scary because it's long, but it almost always contains the real problem in plain words somewhere in the first line or two -- things like 'undefined is not a function' or 'cannot find module'.",
      "The golden rule of debugging: read the error message fully before reacting. Find the file name and line number it points to. Then ask: what changed right before this started happening?",
      "If you get stuck, isolate the problem -- comment out code, or build a tiny separate test, until you narrow down the exact line causing trouble. This is far more reliable than guessing randomly.",
    ],
    analogy:
      "An error message is like a smoke detector going off. It's loud and annoying, but it's pointing you toward exactly where the smoke is -- it's not the fire itself, and panicking about the noise instead of finding the smoke doesn't help.",
    diagram: [
      "[ Something breaks ]",
      "        |",
      "        v",
      "[ Read the FULL error message + file/line it points to ]",
      "        |",
      "        v",
      "[ Ask: what did I change right before this? ]",
      "        |",
      "        v",
      "[ Isolate: comment out code until the error disappears ]",
      "        |",
      "        v",
      "[ Fix the smallest piece, then re-test ]",
    ],
    memoryTrick: "REAF: Read, Explain (to yourself), Ask 'what changed', Fix one thing at a time.",
    example:
      "An error like 'TypeError: Cannot read property 'name' of undefined' usually means you tried to use something (like user.name) before 'user' actually existed yet -- a very common beginner bug when data hasn't loaded from an API yet.",
    commonMistakes: [
      "Changing five things at once to 'try to fix it' -- you won't know which change actually helped, and you might introduce new bugs.",
      "Pasting only the last line of a long error into a search engine or AI chat instead of the full message -- the full message + surrounding code is what actually helps.",
    ],
    practiceTask:
      "Next time you see any error (in this course or anywhere), copy the FULL message into a notes app before doing anything else. Read it twice, out loud if needed, before searching or asking AI for help.",
    quiz: {
      question: "What should you do first when you see an error message?",
      choices: [
        "Immediately undo all your recent changes",
        "Read the full message and find the file/line it points to",
        "Restart your computer",
        "Ignore it and keep coding -- it might go away",
      ],
      answerIndex: 1,
      explanation:
        "Most error messages tell you almost exactly what's wrong and where. Reading it fully, including the file and line reference, is the fastest path to a fix.",
    },
  },
  {
    id: "git-github-basics",
    level: 1,
    title: "Git & GitHub Basics",
    summary: "Save snapshots of your code so you never lose work again.",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    keyConcepts: ["Git", "Repository", "Commit", "GitHub", "Branch"],
    explanation: [
      "Git is a tool that takes 'snapshots' of your code over time, called commits. Each commit is a save point you can return to if something breaks later -- like checkpoints in a video game.",
      "A repository ('repo') is a project folder that Git is tracking. GitHub is a website that stores a copy of your repository online, so you can back it up, share it, and look at its history from any computer.",
      "The basic everyday loop is: make changes to your code, then 'stage' the files you want to save, then 'commit' them with a short message describing what changed, then (optionally) 'push' that commit up to GitHub.",
      "A branch is a separate line of changes you can experiment on without touching your main, working version. Beginners can ignore branches at first and just commit directly to the main branch -- learn branches once committing feels comfortable.",
    ],
    analogy:
      "Git is like the 'undo history' in a word processor, except it remembers forever and you choose exactly when to save a checkpoint. GitHub is like uploading that document to cloud storage so it's safe even if your laptop dies.",
    diagram: [
      "[ Edit your code ]",
      "        |",
      "        v",
      "[ git add . ]  (stage the changes)",
      "        |",
      "        v",
      "[ git commit -m \"message\" ]  (save a checkpoint)",
      "        |",
      "        v",
      "[ git push ]  (upload checkpoints to GitHub)",
    ],
    memoryTrick: "ACP: Add, Commit, Push -- in that order, every single time.",
    example:
      "You finish adding a new screen to your app. You run git add ., then git commit -m \"Add settings screen\", then git push. Now that exact working version is safely stored on GitHub, labeled with a clear message.",
    commonMistakes: [
      "Writing vague commit messages like 'update' or 'fix' -- future-you will have no idea what that commit actually did.",
      "Going days without committing -- if something breaks badly, you lose all the progress since your last checkpoint. Commit often, in small chunks.",
    ],
    practiceTask:
      "If you haven't already, create a free GitHub account. Then, in VS Code's terminal inside any small project folder, run: git init, then git add ., then git commit -m \"first commit\". You don't need to push yet -- just get comfortable with the local commands.",
    quiz: {
      question: "What is a 'commit' in Git?",
      choices: [
        "A promise to finish the project by a deadline",
        "A saved snapshot of your code at a specific point in time, with a message describing the change",
        "The name of your GitHub account",
        "A type of error message",
      ],
      answerIndex: 1,
      explanation:
        "A commit is a labeled checkpoint of your code's state. You can always go back to a previous commit if newer changes break something.",
    },
  },
  {
    id: "react-native-and-expo",
    level: 2,
    title: "What Are React Native and Expo?",
    summary: "Meet the two tools you'll use to build your first real apps.",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    keyConcepts: ["React Native", "Expo", "Expo Go", "JavaScript", "JSX"],
    explanation: [
      "React Native is a framework that lets you write mobile apps using JavaScript (and a syntax called JSX) instead of writing separate native code for Android (Java/Kotlin) and iOS (Swift). One codebase can produce apps for both platforms.",
      "Expo is a set of tools built on top of React Native that removes a lot of painful setup. Without Expo, getting a basic React Native project running on your phone can take hours of installing native build tools. With Expo, you can often be looking at your app on your real phone within minutes.",
      "The Expo Go app (free, on the Play Store / App Store) lets you scan a QR code from your computer and instantly see your in-progress app running live on your own phone, with changes appearing almost immediately as you save your code. This is incredibly motivating for beginners -- you see real results fast.",
      "Later, when you're ready to publish, Expo also has tools (EAS Build) to turn your project into a real installable APK/AAB file for the Play Store, without you needing Android Studio installed for most of the process.",
    ],
    analogy:
      "React Native is like a universal remote control that works on TVs from different brands. Expo is the friendly setup wizard and extra buttons that come pre-programmed on that remote, so you don't have to manually configure each brand's settings yourself.",
    diagram: [
      "[ You write JavaScript + JSX code ]",
      "        |",
      "        v",
      "[ React Native translates it to real native UI ]",
      "        |",
      "        v",
      "[ Expo handles the setup, dev server, and QR-code live preview ]",
      "        |",
      "        v",
      "[ Runs on Android AND iOS from the same code ]",
    ],
    memoryTrick: "Expo = 'Express setup' for React Native. It's the shortcut, not a different language.",
    example:
      "Running `npx create-expo-app my-first-app` creates a working starter app in seconds. Running `npx expo start` shows a QR code -- scan it with Expo Go on your phone, and your app appears live, no cables needed.",
    commonMistakes: [
      "Thinking Expo and React Native are competing tools you must choose between -- Expo is built ON TOP OF React Native, not an alternative to it.",
      "Expecting Expo Go preview to be pixel-identical to the final published app in every single case -- it's extremely close for most apps, but a few advanced native features need a custom build.",
    ],
    practiceTask:
      "Go to docs.expo.dev/tutorial/introduction and read just the first page (don't run any commands yet). Write down, in your own words, what 'npx create-expo-app' does.",
    quiz: {
      question: "What is the relationship between Expo and React Native?",
      choices: [
        "They are unrelated, competing frameworks",
        "Expo is a separate programming language",
        "Expo is a set of tools built on top of React Native that simplifies setup and development",
        "React Native only works on iOS, Expo only works on Android",
      ],
      answerIndex: 2,
      explanation:
        "Expo doesn't replace React Native -- it wraps around it, handling setup, the dev server, live preview via Expo Go, and build tooling, so beginners can focus on writing app code sooner.",
    },
  },
  {
    id: "components-props-state",
    level: 2,
    title: "Components, Props, and State",
    summary: "The three words you'll type a thousand times in React Native.",
    difficulty: "Easy",
    estimatedTime: "12 min",
    keyConcepts: ["Component", "Props", "State", "JSX"],
    explanation: [
      "A component is a reusable piece of UI -- a button, a profile card, an entire screen. You build apps by combining small components into bigger ones, like LEGO bricks. React Native gives you basic components (View, Text, Image, Button) and you can also build your own custom ones.",
      "Props ('properties') are how you pass information INTO a component from the outside, similar to arguments you pass into a function. A Greeting component might accept a 'name' prop so it can say 'Hello, Maya' or 'Hello, Sam' depending on what's passed in.",
      "State is information a component remembers and can change over time, usually in response to user actions. Unlike props (given from outside), a component manages its own state internally. When state changes, the component automatically re-renders to reflect it.",
      "A simple rule: props flow down from parent to child and the child shouldn't change them directly; state lives inside a component and that component is the only one that changes it (usually via a function like setCount).",
    ],
    analogy:
      "A component is like a cookie cutter -- one shape, used to make many cookies. Props are like the specific decoration you add to each cookie (sprinkles vs icing) -- decided from outside, when you use the cutter. State is like whether THIS particular cookie has already been eaten -- something that can change over that cookie's own lifetime, tracked by the cookie itself.",
    diagram: [
      "[ Parent component ]",
      "    | passes props down |",
      "    v",
      "[ Child component receives props (read-only) ]",
      "",
      "[ Component's own state ]",
      "    | changes over time via setState-style function |",
      "    v",
      "[ Component re-renders itself with new state ]",
    ],
    memoryTrick:
      "Props = given to you (like a gift from a parent). State = your own memory (like your own diary -- you write in it, no one else does).",
    example:
      "A <Counter /> component might have internal state called 'count' (starts at 0) and a prop called 'step' (how much to add each tap, e.g. 1 or 5). Tapping its button changes its own state (count goes up by 'step'), but 'step' itself was decided by whoever used <Counter step={5} />.",
    commonMistakes: [
      "Trying to directly change a prop's value inside a child component -- props should be treated as read-only; if something needs to change, it should live in state instead.",
      "Storing something in state that never actually changes -- if a value never updates after the component first renders, it usually doesn't need to be state at all.",
    ],
    practiceTask:
      "On paper (no code yet), design a <ProfileCard /> component. List 2 things that should be props (given from outside, e.g. name and photo) and 1 thing that should be state (something that can change while the user interacts with it, e.g. 'isFollowing').",
    quiz: {
      question: "What is the key difference between props and state?",
      choices: [
        "Props are for styling only, state is for text only",
        "Props are passed in from a parent and treated as read-only; state is owned and changed internally by the component itself",
        "There is no real difference, they're just two names for the same thing",
        "State can only be used in Android, props only in iOS",
      ],
      answerIndex: 1,
      explanation:
        "Props come from outside and shouldn't be modified by the component receiving them. State belongs to the component and changes over the component's own lifetime, usually triggering a re-render.",
    },
  },
  {
    id: "android-app-anatomy",
    level: 4,
    title: "Android App Anatomy (in Modern Terms)",
    summary: "What's really inside an Android app, translated from the classic fundamentals.",
    difficulty: "Medium",
    estimatedTime: "14 min",
    keyConcepts: ["Activity", "App lifecycle", "Layout", "Resources", "Permission", "AndroidManifest"],
    explanation: [
      "Classic Android development (Java/Kotlin) organizes an app around Activities -- roughly, one Activity per full screen. In Expo/React Native, you mostly think in 'screens' managed by a navigation library instead, but conceptually it's the same idea: each screen is a self-contained unit with its own UI and its own logic.",
      "Every Activity (and every React Native screen) goes through a lifecycle: created, started, resumed (visible and active), paused (still visible but not focused, e.g. a popup appeared), stopped (not visible), and destroyed. Apps that handle the lifecycle well save user progress before the screen disappears and restore it when the screen comes back.",
      "A 'layout' is the arrangement of UI pieces on a screen -- classic Android describes this in XML files; React Native describes it with JSX and Flexbox-based styling. Same goal (arrange boxes of content), different syntax.",
      "Resources and assets are the non-code files an app ships with -- images, icons, fonts, translated text strings. Keeping these organized (instead of scattering files randomly) matters just as much in React Native as in classic Android.",
      "A permission is something your app must explicitly ask the user (and declare to the system) before it can use -- like the camera, location, or contacts. The AndroidManifest.xml file (or, in Expo, the app.json/app config) is where an app declares which permissions it needs and basic identity info like its package name.",
    ],
    analogy:
      "Think of the Android Manifest like a guest list you submit before a private event: 'I am bringing these people (permissions) and this is who I am (package name, app name).' Security at the door (the operating system) checks that list before letting anything in.",
    diagram: [
      "[ App launches ]",
      "        |",
      "        v",
      "[ Screen/Activity: Created -> Started -> Resumed (active) ]",
      "        |        (user navigates away)",
      "        v",
      "[ Paused -> Stopped -> (maybe) Destroyed ]",
      "        |        (user comes back)",
      "        v",
      "[ Re-created or resumed, ideally restoring saved progress ]",
    ],
    memoryTrick:
      "Lifecycle order spells roughly 'CSR-PSD': Created, Started, Resumed, then (leaving) Paused, Stopped, Destroyed.",
    example:
      "If you're filling out a form and a phone call interrupts the app, the screen is 'paused' (still visible behind the call UI on some devices) or 'stopped'. A well-built app keeps your typed text instead of wiping it blank when you return.",
    commonMistakes: [
      "Assuming an app's screen state is automatically remembered forever -- without deliberately saving it (to state, local storage, or a backend), data can be lost when a screen is destroyed and recreated (e.g. on screen rotation).",
      "Requesting every possible permission 'just in case' -- this scares users and gets apps flagged in store review. Only request permissions you actually use, when you actually need them.",
    ],
    practiceTask:
      "Open any app, start filling in a text field, then switch to a different app for 10 seconds, then come back. Did your typed text survive? That tells you whether the app handled its lifecycle / saved state well.",
    quiz: {
      question: "Why does an app need to declare permissions before using the camera or location?",
      choices: [
        "It's an optional style choice with no real effect",
        "So the operating system can ask the user for explicit permission and protect user privacy",
        "Only iOS apps need permissions, Android does not",
        "Permissions make the app run faster",
      ],
      answerIndex: 1,
      explanation:
        "Permissions are a privacy and security checkpoint -- the OS won't let an app touch sensitive hardware or data until it has declared the need and the user has agreed.",
    },
  },
  {
    id: "servers-apis-databases",
    level: 5,
    title: "Servers, APIs, and Databases (For Real This Time)",
    summary: "A practical, beginner-level tour of the backend world.",
    difficulty: "Medium",
    estimatedTime: "14 min",
    keyConcepts: ["Server", "API", "Database", "Authentication", "Firebase", "Supabase"],
    explanation: [
      "A server is simply a computer that is always on and waiting to respond to requests over the internet. When your app 'calls an API', it's sending a message to a server and waiting for a reply.",
      "An API (Application Programming Interface) is the agreed-upon shape of those messages -- which URLs exist, what data to send, and what data you'll get back. You don't need to know how the server works internally, only the 'menu' of requests it accepts, just like ordering food without knowing the kitchen's recipes.",
      "A database stores information in an organized, searchable way so the server can save and retrieve it reliably, even after the server restarts. Different databases organize data differently (tables/rows, or flexible documents), but the goal is always: keep data safe, organized, and quickly searchable.",
      "Authentication is how an app proves 'this is really the account holder' -- usually a username/password, or a code sent by email/SMS, or a 'Sign in with Google/Apple' button. Authentication should never be built entirely by hand as a beginner; use a trusted service.",
      "Firebase (by Google) and Supabase are beginner-friendly backend services that give you a ready-made database, authentication system, and file storage without you having to build or maintain a server yourself. For most beginner and even many production apps, these cover 90% of backend needs.",
      "You need a backend when data must survive losing the phone, be shared between users or devices, or be kept private/secure server-side. You do NOT need one for simple, single-device tools (a basic calculator, a personal counter) where local storage is enough.",
    ],
    analogy:
      "A server is like a 24-hour customer service desk. The API is the official list of things you're allowed to ask the desk for ('check my balance', 'update my address') and exactly how to phrase the request. The database is the filing room behind that desk where your actual records are kept.",
    diagram: [
      "[ Your app (frontend) ]",
      "        |  API request (e.g. \"log this user in\")",
      "        v",
      "[ Server / backend service (e.g. Firebase) ]",
      "        |  checks credentials, reads/writes data",
      "        v",
      "[ Database ]",
      "        |  sends result back",
      "        v",
      "[ Your app receives the response and updates the screen ]",
    ],
    memoryTrick: "SAD, the helpful kind: Server answers, API is the agreement, Database is the memory.",
    example:
      "A simple chat app: when you send a message, your app calls an API endpoint like 'sendMessage'. The server checks you're logged in, saves the message in the database, then notifies the other person's app so it can show the new message.",
    commonMistakes: [
      "Building your own login/password system from scratch as a beginner -- it's far safer and faster to use a proven service like Firebase Auth or Supabase Auth.",
      "Assuming you need a custom backend for every app -- many beginner projects (and even some real products) work fine with just Firebase/Supabase instead of building a server from zero.",
    ],
    practiceTask:
      "Visit firebase.google.com and supabase.com. Without signing up for anything yet, read each homepage for 2 minutes and write one sentence comparing what each one offers in plain English.",
    quiz: {
      question: "When does an app typically need a real backend and database?",
      choices: [
        "Always, even for a simple offline counter app",
        "When data must be shared across devices/users, or kept safe even if the device is lost",
        "Only when the app has more than 10 screens",
        "Never -- modern phones can store everything forever locally",
      ],
      answerIndex: 1,
      explanation:
        "Local storage is fine for single-device, low-stakes data. Once data needs to sync across devices, be shared between users, or survive a lost/reset phone, you need a backend and database.",
    },
  },
  {
    id: "security-basics",
    level: 6,
    title: "Security Basics for Beginners",
    summary: "The handful of rules that prevent most beginner security disasters.",
    difficulty: "Medium",
    estimatedTime: "13 min",
    keyConcepts: ["Hashing", "HTTPS", "Authentication", "Authorization", "Token", "Environment variable"],
    explanation: [
      "Security matters because apps often hold real personal information -- emails, messages, sometimes payment details. A careless mistake can expose that data to strangers, damage user trust, and in some places break the law.",
      "Never store passwords directly (as plain readable text). Instead, passwords are run through hashing -- a one-way math process that turns 'mypassword123' into a long scrambled string that can't practically be reversed back into the original. The server stores only the hash, and checks future logins by hashing the entered password again and comparing the scrambled results.",
      "HTTPS is the secure version of the connection your app uses to talk to a server -- it encrypts the data in transit so that anyone snooping on the network in between (like on public WiFi) just sees scrambled gibberish, not your actual data. Always use HTTPS, never plain HTTP, for anything real.",
      "Authentication answers 'who are you?' (logging in proves your identity). Authorization answers 'what are you allowed to do?' (being logged in doesn't mean you can edit everyone else's data -- the server must separately check permissions for each action).",
      "A token (often called a session token or auth token) is a temporary, randomly-generated 'pass' the server gives your app after a successful login, so the app doesn't have to resend your password on every single request. Tokens should be stored securely on the device and should expire after a while.",
      "API keys are secret codes that let your app use a paid or restricted service (like a maps or AI API). Never hard-code a secret API key directly into app code that ships to users -- determined people can extract strings from an app. Sensitive keys belong on a server, accessed through your own API, or in environment variables that are kept out of version control.",
    ],
    analogy:
      "Hashing is like a one-way meat grinder: you can turn a steak into ground beef easily, but you can never turn ground beef back into the exact original steak. The server only ever needs to compare 'ground beef to ground beef', never the original steak.",
    diagram: [
      "[ User types password ]",
      "        |",
      "        v",
      "[ App sends it over HTTPS (encrypted in transit) ]",
      "        |",
      "        v",
      "[ Server hashes it, compares to the stored hash ]",
      "        |  match!",
      "        v",
      "[ Server issues a temporary token ]",
      "        |",
      "        v",
      "[ App stores the token, uses it for future requests instead of the password ]",
    ],
    memoryTrick:
      "HAT, the safety hat: Hash passwords, Always use HTTPS, Tokens instead of resending passwords.",
    example:
      "If a company's database is ever stolen, properly hashed passwords protect users -- attackers get scrambled gibberish, not real passwords. Companies that stored plain-text passwords have made global news for the wrong reasons when breached.",
    commonMistakes: [
      "Storing a secret API key directly inside app code (e.g. in a JavaScript file shipped to users) -- treat any key that grants paid access or sensitive data as something that must never appear in client-side code.",
      "Assuming 'my app is small, no one will bother hacking it' -- automated scanning bots probe huge numbers of apps and websites constantly, regardless of size.",
      "Mixing up authentication and authorization -- being logged in (authenticated) does not automatically mean a user should be allowed to do everything (authorized); each sensitive action needs its own permission check.",
    ],
    practiceTask:
      "Look at the URL bar of any app's web version or any website you use. Confirm it starts with https:// (not http://). Then write one sentence in your own words explaining why that 's' matters.",
    quiz: {
      question: "What is the safest way to handle a secret API key for a paid service in a mobile app?",
      choices: [
        "Paste it directly into your React Native code so it's easy to find later",
        "Post it in a public GitHub repository for transparency",
        "Keep it on a server you control (or in protected environment variables), never embedded in client-side app code",
        "Email it to yourself for backup",
      ],
      answerIndex: 2,
      explanation:
        "Code that ships to users can be inspected and extracted. Sensitive keys should live server-side or in environment variables excluded from version control, with the app calling your own protected backend instead.",
    },
  },
  {
    id: "play-store-prep",
    level: 7,
    title: "Getting Ready for the Play Store",
    summary: "Turn a finished app into something the public can install.",
    difficulty: "Medium",
    estimatedTime: "14 min",
    keyConcepts: ["APK", "AAB", "Package name", "Versioning", "Google Play Console", "Closed testing"],
    explanation: [
      "An APK (Android Package) is the installable file format for Android apps. An AAB (Android App Bundle) is a newer, more efficient format that Google Play now requires for new app submissions -- it lets Google optimize the download size per device automatically.",
      "The Google Play Console is the website where developers manage their published apps -- uploading new versions, writing store descriptions, setting prices, and viewing crash reports and install statistics. It requires a one-time developer registration fee.",
      "Your app needs a unique package name (like com.yourname.appname) that permanently identifies it -- this cannot be changed after publishing, so choose carefully. You'll also need a clear app name and a recognizable icon, since these are often the only things a potential user sees before deciding to tap 'Install'.",
      "Versioning means giving each release a version number (like 1.0.0) and an internal version code that must increase with every single upload, even for tiny bug fixes. This lets the Play Store know which version is newer.",
      "Before going fully public, you can run closed testing -- releasing your app privately to a small group of testers (like friends or a small mailing list) to catch bugs before the wide world sees it. Only after testing well do you move to a production release, the version anyone can find and install.",
      "You'll also need basic screenshots, a short and long description, a privacy policy (even a simple one, if you collect any user data at all), and to fill out Google's 'Data Safety' form honestly, describing what data your app collects and why.",
    ],
    analogy:
      "Publishing to the Play Store is like opening a restaurant: you need a registered business name (package name), a sign out front (icon + app name), a health inspection pass (review process), a soft opening for friends and family first (closed testing) before the public grand opening (production release).",
    diagram: [
      "[ Finished, tested app ]",
      "        |",
      "        v",
      "[ Build an AAB file (e.g. via EAS Build) ]",
      "        |",
      "        v",
      "[ Create app listing in Google Play Console (name, icon, screenshots, privacy policy) ]",
      "        |",
      "        v",
      "[ Closed testing with a small group ]",
      "        |  fix bugs found",
      "        v",
      "[ Submit for review -> Production release (public) ]",
    ],
    memoryTrick:
      "Before launch, ask: 'Build it, Brand it, Bug-test it' -- the three Bs of getting an app store-ready.",
    example:
      "A developer finishes a notes app, picks the package name com.janedev.quicknotes, builds an AAB with EAS Build, uploads it to Play Console, invites 10 friends to a closed test for a week, fixes 3 reported bugs, then releases it to production for anyone to download.",
    commonMistakes: [
      "Choosing a careless or temporary-feeling package name -- remember, this ID is permanent once published and cannot be reused if you delete the app and want to republish under the same name later.",
      "Skipping closed testing entirely -- bugs found by real users before a public launch are far less damaging to your app's reviews and reputation than bugs found after thousands of strangers have installed it.",
      "Forgetting the privacy policy or filling out the Data Safety form inaccurately -- this can get an app rejected or removed, even for small personal projects, if any data collection (even basic analytics) is involved.",
    ],
    practiceTask:
      "Write a draft package name for one of your practice projects, following the format com.yourname.appname (all lowercase, no spaces). Then write 2 sentences for a placeholder app store description, as if it were ready to publish today.",
    quiz: {
      question: "Why does closed testing happen before a production release?",
      choices: [
        "It's a legal requirement with no practical benefit",
        "To let a small group find bugs and give feedback before the app is visible to the whole public",
        "Because Google Play Console doesn't allow direct production releases",
        "To make the app run faster",
      ],
      answerIndex: 1,
      explanation:
        "Closed testing is a safety net: a small group of trusted testers can catch bugs, confusing flows, or crashes, so you can fix them before they affect your app's public reviews and reputation.",
    },
  },
];
