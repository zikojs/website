---
title: UIElement | Composition
description: Compose and manipulate UI elements using the UIElement API.
sidebar:
  label: UIElement Composition
  order: 2
---

ZikoJS uses `UIElement` and `UIStore` to compose interfaces from individual UI nodes.

An element can contain other UI elements, text content, and reactive state getters.

## `append(...elements)`

Appends one or more elements to the end of the child collection.

```js
const container = new UIElement({
    element: 'div'
})

const title = new UIElement({
    element: 'h1'
})

title.setText('Hello ZikoJS')

container.append(title)
```

Multiple children can be appended in one operation:

```js
container.append(
    new UIElement({ element: 'p' }),
    new UIElement({ element: 'button' }),
    'Additional text'
)
```

Returns the current `UIElement`.

## `prepend(...elements)`

Inserts elements at the beginning of the child collection.

```js
container.prepend(
    new UIElement({ element: 'h2' })
)
```

Multiple elements are inserted while preserving their supplied order.

Returns the current `UIElement`.

## `insertAt(index, ...elements)`

Inserts elements at a specified position.

```js
container.insertAt(0, title)
```

Negative indices are supported and are resolved relative to the end of the collection.

Returns the current `UIElement`.

## `insertBefore(reference, ...elements)`

Inserts elements immediately before an existing child.

```js
const first = new UIElement({ element: 'p' })
const second = new UIElement({ element: 'p' })

container.append(first)

container.insertBefore(first, second)
```

The reference must belong to the relevant managed child collection. If it cannot be found, the operation leaves the collection unchanged.

Returns the current `UIElement`.

## `insertAfter(reference, ...elements)`

Inserts elements immediately after an existing child.

```js
container.insertAfter(first, second)
```

If the reference cannot be found, the operation leaves the collection unchanged.

Returns the current `UIElement`.

## `remove(...elements)`

Removes one or more children.

The method accepts UI nodes or numeric indices.

```js
container.remove(first)
```

Remove by index:

```js
container.remove(0)
```

Multiple children can be removed together:

```js
container.remove(first, second)
```

Removed nodes have their managed parent and target references cleared.

Returns the current `UIElement`.

## `clear()`

Removes all managed children.

```js
container.clear()
```

This is equivalent to removing every item in the current child collection.

Returns the current `UIElement`.

## `setText(content)`

Replaces the current children with text content.

```js
container.setText('Hello ZikoJS')
```

The method clears the existing children and appends a text node created through the ZikoJS text utility.

Returns the current `UIElement`.

## Reactive children

State getters can be passed directly as children.

```js
import { useState } from 'ziko/hooks'

const [message, setMessage] = useState('Hello')

const paragraph = new UIElement({
    element: 'p'
})

paragraph.append(message)

setMessage('Hello ZikoJS')
```

The rendered content updates when the state changes.

## Method chaining

Composition methods return the current `UIElement`, allowing operations to be chained.

```js
const app = new UIElement({
    element: 'div'
})
    .append(
        new UIElement({ element: 'h1' }),
        new UIElement({ element: 'p' })
    )
    .style({
        padding: '1rem'
    })
```

See [Chaining](../../../concepts/chaining/) for more examples.