---
title: Blog Feature Demo
description: A sample post for testing everything this blog can render from Markdown — basic typography, code blocks, math, callouts, images, GitHub cards, spoilers and embedded videos.
publishedDate: 1970-01-01
lang: en
translationOf: markdown-demo
---

This post exists only to check how the blog renders. Open it and skim through after changing styles or plugins. It is dated 1970 so that it always sits at the end of the post list.

## Basic Typography

### Text Styles

Plain text, **bold**, *italic*, ***bold italic***, ~~strikethrough~~, `inline code`, <kbd>Ctrl</kbd> + <kbd>K</kbd>, H<sub>2</sub>O, x<sup>2</sup>.

This is an [internal link](/blog), this is an [external link](https://astro.build), and this is an autolink: https://junyaohu.github.io .

Mixed text with 中文字符, digits 1234567890, and punctuation “quotes” — dashes … ellipses.

### Heading Levels

#### Heading Level Four

##### Heading Level Five

###### Heading Level Six

### Lists

Unordered list:

- First item
- Second item
  - Nested item A
  - Nested item B
    - One level deeper
- Third item

Ordered list:

1. Step one
2. Step two
   1. Sub-step
   2. Sub-step
3. Step three

Task list:

- [x] A finished task
- [ ] An unfinished task

### Blockquotes

> This is a blockquote.
>
> > This is a nested blockquote.
>
> Blockquotes can contain **bold** and `code` too.

### Tables

| Left | Center | Right |
| :--- | :---: | ---: |
| Apple | Red | 1.50 |
| Banana | Yellow | 0.80 |
| A fairly long cell, to see how the table wraps its content | Green | 12.00 |

### Horizontal Rule

---

### Footnotes in Text

This sentence has a footnote[^en1], and this one has another[^en-note].

[^en1]: This is the content of the first footnote.
[^en-note]: A footnote label can be a word; it is numbered automatically when rendered.

### Collapsible Content

<details>
<summary>Click to expand</summary>

This content is collapsed by default, and it can contain **Markdown** as well.

</details>

## Code Blocks

Code blocks are rendered by [Expressive Code](https://expressive-code.com/).

### Syntax Highlighting

```python
def fibonacci(n: int) -> int:
    """Return the n-th Fibonacci number."""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a


print(fibonacci(10))
```

### File Titles and Terminals

```js title="my-test-file.js"
console.log('A code block with a file title')
```

```bash title="Install dependencies"
npm install
npm run dev
```

### Line Markers

```js title="line-markers.js" del={2} ins={3-4} {6}
function demo() {
  console.log('This line is marked as deleted')
  // This line and the next are marked as inserted
  console.log('This is the second inserted line')

  return 'This line uses the neutral default marker'
}
```

### Inline Text Markers

```js "return true;" ins="inserted" del="deleted"
function demo() {
  console.log('These are the inserted and deleted marker types');
  return true;
}
```

### Diff Syntax

```diff lang="js"
  function thisIsJavaScript() {
    // The whole block is highlighted as JavaScript, with diff markers on top
-   console.log('Old code to be removed')
+   console.log('New code')
  }
```

### Line Numbers

```js showLineNumbers startLineNumber=5
console.log('Greetings from line 5')
console.log('I am on line 6')
```

```js showLineNumbers=false
// Line numbers are hidden for this block
console.log('Hello')
```

### Collapsible Sections

```js collapse={1-5, 12-14}
// This boilerplate is collapsed by default
import { someBoilerplateEngine } from '@example/some-boilerplate'
import { evenMoreBoilerplate } from '@example/even-more-boilerplate'

const engine = someBoilerplateEngine(evenMoreBoilerplate())

// This part is visible by default
engine.doSomething(1, 2, 3, calcFn)

function calcFn() {
  // There can be several collapsed sections
  const a = 1
  const b = 2
  const c = a + b

  console.log(`Result: ${a} + ${b} = ${c}`)
  return c
}
```

### Long Lines and Word Wrap

```js
// No wrapping by default; the block scrolls horizontally when a line is too wide
const longString = 'This is a very long string that will most likely not fit into the available space unless the container is extremely wide, so the block should scroll instead of stretching the page'
```

```js wrap
// With wrap, long lines break automatically
const longString = 'This is a very long string that will most likely not fit into the available space unless the container is extremely wide, so this line should wrap onto the next one'
```

## Math

Math is rendered by KaTeX. Inline math is wrapped in single `$` signs: Euler's identity $e^{i\pi} + 1 = 0$, mass–energy equivalence $E = mc^2$.

Block math is wrapped in `$$`:

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

Matrices:

$$
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
\begin{pmatrix}
\alpha & \beta \\
\gamma & \delta
\end{pmatrix} =
\begin{pmatrix}
a\alpha + b\gamma & a\beta + b\delta \\
c\alpha + d\gamma & c\beta + d\delta
\end{pmatrix}
$$

Aligned multi-line equations:

$$
\begin{aligned}
\mathcal{L}(\theta) &= \mathbb{E}_{x_0, \epsilon, t}\left[ \lVert \epsilon - \epsilon_\theta(x_t, t) \rVert^2 \right] \\
x_t &= \sqrt{\bar{\alpha}_t}\, x_0 + \sqrt{1 - \bar{\alpha}_t}\, \epsilon
\end{aligned}
$$

## Callouts

### Blockquote Syntax

> [!NOTE] NOTE
> A general-purpose note.

> [!TIP] TIP
> A practical tip or hint.

> [!IMPORTANT] IMPORTANT
> Important information.

> [!WARNING] WARNING
> A warning.

> [!DANGER] DANGER
> A warning about a dangerous action.

> [!FAQ] Custom title
> The title can be anything you like. Other supported types include `ABSTRACT`, `INFO`, `TODO`, `SUCCESS`, `QUESTION`, `FAILURE`, `BUG`, `EXAMPLE` and `QUOTE`.

### Directive Syntax

:::note
A callout written with `:::note` looks the same as one written with the blockquote syntax.
:::

:::tip[Custom title]
Use `:::tip[Custom title]` to change the title.
:::

## Images

### Image with a Caption

The alt text of an image is shown as its caption:

![This is an image with a caption](../../assets/blog-placeholder-2.jpg)

### Image Grid

Wrap several images in `[grid]` and `[/grid]` to show them side by side (up to 4 columns):

[grid]
![Sample image one](../../assets/blog-placeholder-3.jpg)
![Sample image two](../../assets/blog-placeholder-4.jpg)
![Sample image three](../../assets/blog-placeholder-5.jpg)
[/grid]

## GitHub Repository Card

Insert a card with `::github{repo="owner/name"}`. The card is generated as static content at build time — no scripts and no requests on the page:

::github{repo="JunyaoHu/academic-project-page-template-vue"}

Use `description` to write your own summary:

::github{repo="JunyaoHu/academic-project-page-template-vue" description="A Vue-based project page template for academic papers."}

When the repository information is unavailable (offline, or the repository does not exist), the card falls back to showing just the name:

::github{repo="JunyaoHu/this-repo-does-not-exist"}

## Spoilers

This content :spoiler[is hidden, **haha**] until you hover over or click it.

```markdown
This content :spoiler[is hidden, **haha**] until you hover over or click it.
```

## Embedding Videos

Just paste the embed code provided by the video platform.

### Bilibili Video

<iframe width="100%" height="468" src="//player.bilibili.com/player.html?bvid=BV1RGpP6FEk8&p=1&autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe>

### YouTube Video

<iframe width="100%" height="468" src="https://www.youtube.com/embed/5gIf0_xpFPI" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
