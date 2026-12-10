---
title: UIElement
description: The core UI element abstraction in ZikoJS.
sidebar:
  label: UIElement
  order: 0
---

`UIElement` is the fundamental building block of the ZikoJS UI system. It represents an individual DOM element and provides a unified interface for creating, composing, styling, and manipulating UI elements.

It extends `UINode` and maintains a reference to its underlying DOM element. It also integrates with `UIStore` to manage its children as part of the ZikoJS UI structure.

## Import

```js
import { UIElement } from 'ziko'
```

## Best Practice

Although `UIElement` can be instantiated directly, **the recommended approach for everyday UI development is to use the `tags` API**.

`tags` provides a concise, declarative way to create UI elements without manually instantiating `UIElement` for every element. It makes interfaces easier to read, compose, and maintain.

```js
import { tags } from 'ziko/dom'

const { div, h1, p, button } = tags

const app = div(
  h1('Hello ZikoJS'),
  p('Build interfaces with a declarative API.'),
  button('Get started')
)
```

Use `UIElement` directly when you need lower-level control, need to wrap an existing DOM element, or are implementing custom DOM abstractions.

For regular interface construction, prefer `tags`.

## Constructor

```ts
new UIElement({
  element,
  name = '',
  type = 'html',
  autoMount,
  props
})
```

| Option | Description |
| --- | --- |
| `element` | An HTML tag name or an existing DOM element. |
| `name` | An optional name associated with the element. |
| `type` | Element namespace. Defaults to `'html'`. |
| `autoMount` | Whether to mount the element automatically. Uses the configured default when omitted. |
| `props` | Initial styles, attributes, and event handlers. |

### Creating an element

```js
const container = new UIElement({
  element: 'div'
})
```

The `element` option can also receive an existing DOM element:

```js
const existing = document.querySelector('#app')

const app = new UIElement({
  element: existing
})
```

### Namespaces

The `type` option determines the namespace used when creating an element from a tag name.

```js
const svg = new UIElement({
  element: 'svg',
  type: 'svg'
})
```

ZikoJS supports the namespaces registered in its DOM namespace configuration. Unsupported namespace types throw an error.

## Initial properties

The `props` option allows you to initialize styles, attributes, and event handlers.

```js
const button = new UIElement({
  element: 'button',
  props: {
    style: {
      padding: '10px',
      backgroundColor: 'royalblue',
      color: 'white'
    },
    attrs: {
      type: 'button',
      disabled: false
    },
    events: {
      click: () => console.log('Clicked')
    }
  }
})
```

The properties are parsed during initialization and applied through the corresponding `UIElement` APIs.

## Core API

The `UIElement` API is organized into the following categories:

| Category | Description |
| --- | --- |
| [Tags](../tags/) | Create UI elements declaratively using the `tags` API. |
| [Properties](../uielement-properties/) | Access the underlying DOM element and UI structure. |
| [Lifecycle](../uielement-lifecycle/) | Mount, unmount, destroy, and manage client-side behavior. |
| [Composition](../uielement-composition/) | Add, insert, remove, and manage children. |
| [Attributes](../uielement-attributes/) | Set, read, and remove DOM attributes. |
| [Styling](../uielement-styling/) | Apply CSS styles and visibility changes. |
| [Events](../uielement-events/) | Register, dispatch, and remove event listeners. |
| [Querying](../uielement-querying/) | Search and traverse managed UI children. |

## A complete example

The following example uses `UIElement` directly to demonstrate how its core capabilities work together.

```js
import { UIElement } from 'ziko'
import { useState } from 'ziko/hooks'

const [count, setCount] = useState(0)

const output = new UIElement({
  element: 'p'
})

output.append('Count: ', count)

const button = new UIElement({
  element: 'button'
})

button.setText('Increment')

button.on('click', () => {
  setCount(value => value + 1)
})

const app = new UIElement({
  element: 'div',
  props: {
    style: {
      padding: '1rem',
      border: '1px solid #64748b',
      borderRadius: '8px'
    }
  }
})

app.append(output, button)
app.mount(document.body)
```

The example combines element creation, reactive content, styling, event handling, and mounting.

For most application code, the same interface can be constructed more concisely using `tags`.

## Related APIs

- [UINode](../ui-node/) — The base abstraction for UI nodes.
- [UIStore](../ui-store/) — The collection used to manage UI children.
- [Tags](../tags/) — Declarative UI element creation.
- [Chaining](../../../concepts/chaining/) — Method chaining in ZikoJS.
