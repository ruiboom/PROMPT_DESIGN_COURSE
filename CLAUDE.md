# Prompt Design Course

An interactive, HTML-based course teaching prompt engineering and design for LLMs (with a focus on Claude).

## Project Structure

```
PROMPT_DESIGN_COURSE/
├── index.html              # Landing page / course overview
├── css/
│   └── style.css           # Global styles
├── js/
│   └── main.js             # Navigation, progress tracking, interactions
├── lessons/
│   ├── 01-fundamentals.html
│   ├── 02-clarity-specificity.html
│   ├── 03-structured-prompts.html
│   ├── 04-role-context.html
│   ├── 05-chain-of-thought.html
│   ├── 06-few-shot-examples.html
│   ├── 07-output-formatting.html
│   ├── 08-iteration-refinement.html
│   ├── 09-advanced-techniques.html
│   └── 10-real-world-applications.html
└── CLAUDE.md
```

## Tech Stack

- **Pure HTML/CSS/JS** — no frameworks, no build tools, no dependencies
- Opens directly in a browser via `file://` or any static server
- Single `style.css` for all styling, single `main.js` for all logic
- Each lesson is a standalone HTML page that includes the shared CSS/JS

## Design Principles

- **Clean, modern, readable** — generous whitespace, clear typography
- **Dark/light mode** toggle (default: light)
- **Mobile-responsive** — works on all screen sizes
- **Interactive** — each lesson includes hands-on exercises where users write/edit prompts and see before/after comparisons
- Progress is saved to `localStorage`

## Course Content Outline

### Lesson 1: Fundamentals of Prompt Design
- What is a prompt? What is prompt engineering?
- How LLMs interpret instructions
- The anatomy of an effective prompt
- Exercise: Transform a vague prompt into a clear one

### Lesson 2: Clarity and Specificity
- Why ambiguity kills results
- Being explicit about format, length, tone
- Constraining scope
- Exercise: Rewrite ambiguous prompts to be specific

### Lesson 3: Structured Prompts
- Using XML tags, markdown, and delimiters
- Separating instructions from data
- Template patterns
- Exercise: Structure a messy prompt using tags

### Lesson 4: Role and Context Setting
- System prompts and persona assignment
- Providing background context
- Audience awareness
- Exercise: Craft system prompts for different use cases

### Lesson 5: Chain-of-Thought Reasoning
- Why "think step by step" works
- Encouraging reasoning before answering
- Extended thinking and scratchpads
- Exercise: Add reasoning scaffolds to prompts

### Lesson 6: Few-Shot Examples
- Teaching by showing, not telling
- Choosing good examples
- Format consistency in examples
- Exercise: Build few-shot prompts for classification tasks

### Lesson 7: Output Formatting
- Requesting JSON, tables, lists, code
- Controlling structure and schema
- Prefilling responses
- Exercise: Design prompts that produce structured output

### Lesson 8: Iteration and Refinement
- The feedback loop: prompt -> result -> adjust
- Diagnosing failure modes
- A/B testing prompts
- Exercise: Iteratively improve a failing prompt

### Lesson 9: Advanced Techniques
- Multi-turn prompting strategies
- Tool use and agentic patterns
- Prompt chaining and decomposition
- Guardrails and safety
- Exercise: Design a multi-step prompt chain

### Lesson 10: Real-World Applications
- Writing assistants
- Code generation
- Data extraction and analysis
- Customer support automation
- Exercise: Build a complete prompt system for a real use case

## UI Components

- **Sidebar nav** — collapsible, shows all lessons with completion status
- **Progress bar** — top of each lesson page
- **Code blocks** — syntax-highlighted prompt examples with copy button
- **Before/After comparisons** — side-by-side prompt + output pairs
- **Interactive exercises** — editable text areas where users practice writing prompts
- **Tip/Warning/Note callouts** — styled info boxes
- **Quiz questions** — inline multiple choice to check understanding
- **Next/Previous navigation** — bottom of each lesson

## Styling Guidelines

- Font: system font stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', ...`)
- Max content width: `48rem`
- Color palette: blue accent (`#2563eb`), clean neutrals
- Code blocks: monospace with subtle background
- Smooth transitions on interactive elements
- No animations that serve no purpose

## Code Style

- Semantic HTML5 elements (`<article>`, `<section>`, `<nav>`, `<aside>`)
- CSS custom properties for theming
- Vanilla JS with no transpilation needed
- Functions and variables in camelCase
- CSS classes in kebab-case
- Descriptive class names (`.lesson-card`, `.exercise-area`, `.callout-tip`)

## Build & Run

No build step. Open `index.html` in a browser:
```bash
open index.html
# or
python3 -m http.server 8000
```
