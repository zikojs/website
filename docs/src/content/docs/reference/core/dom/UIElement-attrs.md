---
title: UIElement | Attributes
description: Set, read, and remove DOM attributes with UIElement.
sidebar:
  label: UIElement Attributes
  order: 3
---

# Attributes

`UIElement` provides a unified API for managing attributes on its underlying DOM element.

The attribute API supports individual attributes, multiple attributes, namespaced attributes, and reactive state getters.

## `setAttr(name, value)`

Sets an attribute on the underlying DOM element.

```js
const box = new UIElement({
    element: 'div'
})

box.setAttr('id', 'main')
```

The method also accepts an object containing multiple attributes:

```js
box.setAttr({
    id: 'main',
    title: 'Main container',
    'data-status': 'ready',
    'aria-label': 'Main content'
})
```

Returns the current `UIElement`.

## Reactive attributes

`setAttr()` supports `StateGetter` values.

When a state getter is supplied, the attribute is initialized with its current value and updated whenever the state changes.

```js
import { useState } from 'ziko/hooks'

const [status, setStatus] = useState('ready')

const box = new UIElement({
    element: 'div'
})

box.setAttr('data-status', status)

setStatus('loading')
```

The `data-status` attribute now reflects the latest state value.

Reactive getters can also be supplied in an object:

```js
box.setAttr({
    'data-status': status
})
```

This is useful for binding DOM attributes to application state without manually updating the DOM.

## Attribute naming

ZikoJS supports namespaced attributes through its attribute namespace configuration.

The `attr` getter also normalizes `data-*` and `aria-*` names when reading attributes.

```js
box.setAttr('data-user-id', '42')

console.log(box.attr.dataUserId)
```

For namespaced attributes, use the appropriate qualified attribute name supported by the namespace configuration.

## `removeAttr(...attributes)`

Removes one or more attributes.

```js
box.removeAttr('title')
```

Multiple attributes can be removed together:

```js
box.removeAttr('id', 'data-status')
```

Namespaced attributes are removed using their registered namespace.

Returns the current `UIElement`.

## Reading attributes

Use the `attr` property to access an attribute:

```js
const id = box.attr.id
const status = box.attr.dataStatus
```

Use the `in` operator to check whether an attribute exists:

```js
if ('id' in box.attr) {
    console.log('The element has an id')
}
```

For native DOM attribute operations, you can also access `element` directly:

```js
box.element.getAttribute('id')
box.element.hasAttribute('id')
```

## Related APIs

- [Properties](../properties/) — The `attr` property.
- [Styling](../styling/) — Manage CSS styles.
- [Reactivity](../../../guides/reactivity/) — Work with reactive state getters.