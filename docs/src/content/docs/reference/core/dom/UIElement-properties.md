---
title: UIElement | Properties
description: Properties and accessors exposed by UIElement.
sidebar:
  label: UIElement Properties
  order: 1
---

# Properties

`UIElement` exposes properties for accessing its underlying DOM element, managed children, parent relationship, and content.

## `element`

The native DOM element represented by the `UIElement`.

```js
const box = new UIElement({
    element: 'div'
})

console.log(box.element)
```

Use `element` when you need direct access to native DOM APIs.

```js
box.element.classList.add('active')
box.element.focus()
```

## `items`

The `UIStore` containing the children managed by the element.

```js
const container = new UIElement({
    element: 'div'
})

container.append(
    new UIElement({ element: 'p' }),
    new UIElement({ element: 'button' })
)

console.log(container.items.length)
```

`items` provides an array-like interface for working with the managed UI nodes.

## `itemsTarget`

Returns the `UIElement` whose child collection is currently used by this element.

```js
const target = container.itemsTarget
```

By default, an element manages its own children.

## `itemsTargetElement`

Returns the native DOM element corresponding to `itemsTarget`.

```js
const targetElement = container.itemsTargetElement
```

## `parent`

Returns the parent `UIElement` recorded in the ZikoJS UI structure.

```js
const parent = child.parent
```

This represents the managed UI relationship rather than simply reading `element.parentElement`.

## `target`

The DOM node used as the mounting target.

```js
console.log(container.target)
```

The target is initialized from the configured default target or, when an existing DOM element is supplied, from its parent element.

It can also be updated by calling `mount()`.

## `html`

Returns the underlying element's `innerHTML`.

```js
console.log(container.html)
```

## `text`

Returns the underlying element's `textContent`.

```js
console.log(container.text)
```

## `attr`

Provides a proxy for reading and checking DOM attributes.

```js
const box = new UIElement({
    element: 'div'
})

box.setAttr({
    id: 'main',
    'data-status': 'ready'
})

console.log(box.attr.id)
console.log(box.attr.dataStatus)

console.log('id' in box.attr)
```

The proxy supports:

- Reading attributes through property access.
- Checking whether an attribute exists using the `in` operator.
- Reading `data-*` and `aria-*` attributes using camel-case property names.

For modifying attributes, use [`setAttr()`](../attributes/) and `removeAttr()`.

## `setItemsTarget(parent)`

Changes the element's child collection target.

```js
container.setItemsTarget(parent)
```

The method updates `itemsTarget` and makes the element use the supplied parent's `items` collection.

Returns the current `UIElement`.

This is an advanced API for working with shared UI child collections.