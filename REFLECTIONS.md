# CW-06 Reflections

## 1. Component Design & Reusability

Breaking the UI into small components means each piece has one job, so I can reuse it, change it, or debug it without touching the rest of the app. In my project, `HelloWorld` only displays a heading, `Counter` only manages a number, `List` only renders whatever array it is given, and `FilteredList` only decides *which* items to show.

`List` is the best example of reusability. It does not know anything about produce. It just maps over `this.props.items` and renders each `name`. I could pass it a list of students, products, or tasks in a completely different app and it would still work. Likewise, if I needed a second counter, I could write `<Counter />` again in `App.js` and each one would keep its own separate state.

Separation of concerns also makes debugging faster. For example, if the Vegetables filter showed nothing, I would know the problem is inside `FilteredList` (the `eventKey` must be `"Vegetable"`, singular, to match the data), not in `List` or `App.js`, because those components do not contain filtering logic.

## 2. State vs Props in UI Management

**State** is data a component owns and is allowed to change. **Props** are read-only data passed from a parent to a child. In my app, `Counter` owns `count` in its state, and `FilteredList` owns `search` and `type`. The `produce` array is created in `App.js` and passed down as the `items` prop. `FilteredList` then passes the filtered array to `List`, also as `items`. A child can read props but should never modify them; only the parent that owns the data can change it.

We must use `setState()` instead of writing `this.state.count = 6` because direct mutation does not tell React anything changed. The value would change in memory, but React would not re-render, so the screen would show the old number. Calling `setState()` queues an update. React then re-runs `render()`, compares the new output to the previous output (reconciliation), and commits only the DOM changes that are needed. In my case, that is just the number text.

I used the functional form `this.setState(previous => ({ count: previous.count + 1 }))` because setState updates can be batched. The functional form always receives the latest pending value, so multiple increments in a row are never lost.

## 3. Asset Organization & Scalability

With only 5 components, keeping everything directly in `src/` works, but with 50 I would organize by feature: `/components/ui/` for shared, reusable pieces (Button, Card, List), `/components/features/` for specific areas (`counter/`, `produce/` with FilteredList), `/data/` for static data like the produce array, and `/utils/` for helper functions like the filter logic. Each component would get its own folder containing `Component.jsx`, `Component.css`, and `Component.test.js`, so everything related stays together. I would use PascalCase for components (with the file name matching the class, like `FilteredList.jsx`) and camelCase for utilities, and keep shared colors and spacing in CSS variables like the `:root` tokens in my `App.css`. This feature-based structure scales better than grouping by file type because related code stays in one place as the app grows.

## 4. DOM vs React's Virtual DOM

With plain JavaScript, I would update the counter manually, for example `document.getElementById('count').textContent = count`. That works for one value, but in a large app I would have to remember every element that depends on every piece of data, and keep them in sync by hand. That is easy to get wrong.

React is **declarative**: I describe what the UI should look like for the current state (`<p>{this.state.count}</p>`), and React figures out how to update the page. When state changes, React re-renders the component into a Virtual DOM description, compares it with the previous one (reconciliation/diffing), and commits only the necessary changes to the real DOM. When I click Increment, only the number's text node changes; the heading and the produce list are left alone.

**Developer experience benefits:** less code, fewer sync bugs, and the UI is easier to reason about because it is always a function of state.

**Trade-offs:** React adds a library to download and the overhead of rendering and diffing. Re-rendering a component is not free, and "Virtual DOM" does not automatically mean faster than carefully written manual DOM code; performance should be measured. Also, if I manually change the DOM (with `getElementById`) on elements React manages, React does not know about it and may overwrite my change or behave unexpectedly on the next render. So in a React app, all UI changes should go through state.

## 5. UI/UX Decisions for Learning & Accessibility

To make `FilteredList` more accessible, I:
- Added a `<label htmlFor="produce-search">` for the search box (visually hidden with `sr-only`), so screen readers announce what the field is for instead of just "edit text."
- Show the active filter in the dropdown title (`Filter: Fruit`), so users can see a filter is applied without opening the menu.
- Added an empty-results message with `role="status"`, so screen readers announce "No produce matches your filters" once instead of the user hearing nothing.
- Added visible focus outlines for keyboard users, and chose colors with enough contrast (at least 4.5:1 for normal text).
- Made search case-insensitive and trimmed, so "  APPLE " still finds Apple. This helps users who are less technical or on mobile keyboards.

Further improvements: dropdowns can be hard for screen readers if they are not built with proper ARIA roles and keyboard support (arrow keys, Enter, Escape). A set of radio buttons or a native `<select>` might be easier for some users. A "Reset filters" button and a results count ("3 items shown") would also help.

For new React developers, the learning curve is mostly conceptual. The Virtual DOM is hard for beginners because they cannot see it: they write JSX that *looks* like HTML, but it is really a description React compares behind the scenes. Ideas like "don't mutate state," "props are read-only," and "setState is not instant" feel strange at first compared with directly editing the DOM, but once they click, they make the app much more predictable.
