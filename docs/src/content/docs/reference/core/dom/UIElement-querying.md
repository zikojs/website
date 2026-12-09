---
title: UIElement | Querying
description: Search and traverse children managed by UIElement.
sidebar:
  label: UIElement Querying
  order: 6
---

# Querying and traversal

`UIElement` exposes methods for querying and traversing its managed child collection.

These methods delegate to the element's `UIStore`. They work with the ZikoJS UI structure and return managed UI nodes rather than arbitrary native DOM elements.

## `querySelector(selector)`

Returns the first matching managed child.

```js
const result = container.querySelector('.item')
```

The selector is evaluated against the managed UI collection.

## `querySelectorAll(selector)`

Returns all matching managed children.

```js
const results = container.querySelectorAll('.item')
```

## `getItemById(id)`

Finds a managed child by its ID.

```js
const item = container.getItemById('profile')
```

## `getItemsByTagName(tag)`

Returns managed children matching a tag name.

```js
const paragraphs = container.getItemsByTagName('p')
```

## `getItemsByClassName(className)`

Returns managed children matching a class name.

```js
const items = container.getItemsByClassName('item')
```

## `at(index)`

Returns the child at a specified index.

```js
const first = container.at(0)
const last = container.at(-1)
```

## `find(condition)`

Returns the first child matching a condition.

```js
const result = container.find(item =>
    item.attr.id === 'profile'
)
```

The condition receives the managed child.

## `filter(condition)`

Returns the children matching a condition.

```js
const results = container.filter(item =>
    item.attr.class === 'item'
)
```

## `forEach(callback)`

Iterates over the managed children.

```js
container.forEach(item => {
    console.log(item.element)
})
```

Returns the current `UIElement`, allowing method chaining.

## `map(callback)`

Maps the managed children into a new array.

```js
const elements = container.map(item =>
    item.element
)
```

Returns the result of the underlying `UIStore.map()` operation.

## Example

```js
import { UIElement } from 'ziko'

const container = new UIElement({
    element: 'div'
})

const first = new UIElement({
    element: 'p'
})

first.setAttr('class', 'item')
first.setText('First item')

const second = new UIElement({
    element: 'p'
})

second.setAttr('class', 'item')
second.setText('Second item')

container.append(first, second)

const items = container.getItemsByClassName('item')

items.forEach(item => {
    console.log(item.text)
})
```

## UIStore relationship

The querying methods are delegated to `UIStore`, which is responsible for managing and traversing the UI child collection.

For more information, see the [UIStore reference](../ui-store/).