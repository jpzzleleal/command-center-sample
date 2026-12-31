# Command Center, a working sample

I run my weeks from a private dashboard I call the Command Center. It holds my real classes, applications and
notes, so I keep it off the internet. This is a sample you can play with: the same nine areas, filled with an
invented student who runs a lemonade stand, flies kites and keeps a fern alive.

![The Today page: a calendar, tasks and what needs an answer, all made up](screenshot.png)

**[Open it in your browser](https://jpzzleleal.github.io/command-center-sample/).** Nothing you do in it leaves your
computer.

To keep a copy, press the green Code button, then Download ZIP. Open the folder and double-click `index.html`. There is
nothing to install.

## What to look at

1. Press **Show me around**. It visits seven screens and says why each one matters.
2. **System → Sources.** Break a source and read what each page admits. A missing number stays missing, an old number
   says how old it is, and two edits that collide stop and ask.
3. **System → System.** Send the scout to work. It cannot change anything by itself: its finds go to the **Desk**, and
   the **Tracker** changes only when you say yes.
4. **Library → Brain.** Ask one of the example questions and watch it follow the linked notes to an answer.
5. Press `/` and type. Every page, note, task, company and person is one search away.

The last change can always be undone, and the Build log lists what you did.

## How it is put together

Plain HTML, CSS and JavaScript, with no packages and no build step.

| File | What it holds |
|---|---|
| `data.js` | Every word and number in the sample, all invented |
| `center.js` | The shell: menu, search, themes, guided walk, undo |
| `screens.js` | One small function per screen |
| `brain.js` | The map of linked notes, and the Sources screen |
| `center.css` | The look, and four color themes as lists of variables |
| `check.mjs` | `node check.mjs` proves that every link in the data points at something real |

To put it in a page of your own, load the five files and call `commandCenter(element)`.

## What is different from the real one

The real one is built with Astro, TypeScript and Node.js and reads files on my own machine. The screens and the data
here were written for this sample. The look, the area names and the color themes come from the real one. No personal
data does.

I decide what the system does and what it must never do.

## License

MIT. You may use, change and share it. Keep the copyright line in `LICENSE`.
