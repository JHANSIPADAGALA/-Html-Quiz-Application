# **App Name**: HTML Quiz Master

## Core Features:

- Question Storage: Store the 30 HTML quiz questions and answers in Firestore.
- Question Randomization: Randomly shuffle the order of questions fetched from Firestore for each quiz attempt.
- Quiz Timer: Implement a 10-minute timer for the quiz, which starts upon loading the first question.
- Single Question Display: Display one question at a time with four multiple-choice options and navigation buttons (Next/Previous).
- Score Calculation: Automatically calculate the quiz score upon submission and display the results to the user.
- Attempt Prevention: Disable right-click and copy-paste functionality, prevent the user from taking the same quiz multiple times.
- User Authentication: Utilize Firebase Authentication to ensure only logged in users can take the quiz

## Style Guidelines:

- Primary color: A calm blue (#64B5F6) to promote concentration.
- Background color: Light gray (#EEEEEE) to ensure readability and reduce eye strain.
- Accent color: A contrasting orange (#FFB74D) to highlight important elements like the submit button.
- Font: 'Inter', a grotesque-style sans-serif, for all text to ensure a modern and readable interface.
- Use simple, clear icons for navigation buttons (Next/Previous).
- Use a single-column layout to ensure mobile responsiveness.
- Use subtle animations when transitioning between questions or submitting the quiz.