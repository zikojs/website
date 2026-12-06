---
title: UI | UIElement
description: Learn how UIElement represents, manages, and composes UI elements in ZikoJS, including DOM manipulation, styling, attributes, and event handling.
sidebar:
    label: UIElement
    order: 0
---

# UIElement

**`UIElement`** is the fundamental building block of the ZikoJS UI system. It is the base class used to represent and manage UI elements, providing a unified interface for working with the DOM.

A `UIElement` encapsulates an element's underlying DOM representation and its associated behaviors, including styling, attributes, event handling, and child management.

You can create a new UI element using the following syntax:

```js
const UI = new UIElement({ element });
```

The `element` property accepts either an HTML tag name or an existing DOM element.

Alternatively, you can use the [built-in UI elements](#built-in-ui-elements) provided by the ZikoJS UI module.

## Core Capabilities

`UIElement` provides a consistent API for managing UI elements, with support for:

- **UI Composition:** Nesting UI elements within one another to build complex interfaces.
- **Styling:** Applying and updating CSS styles using object notation.
- **Attributes:** Managing HTML attributes and element properties.
- **Event Handling:** Registering and managing DOM event listeners.
- **DOM Manipulation:** Adding, removing, replacing, and modifying child elements.
- **Element Access:** Working with the underlying DOM element when direct DOM access is needed.

## UI Composition

UI elements can be composed by nesting other `UIElement` instances or compatible content inside one another.

This makes it possible to build complex interfaces from smaller, reusable building blocks.

```js
import { UIElement } from 'ziko';

const container = new UIElement({
    element: 'div'
});

const title = new UIElement({
    element: 'h1'
});

title.textContent = 'Hello ZikoJS';

container.append(title);
```

## Styling

`UIElement` supports object-based styling, allowing you to define multiple CSS properties in a single operation.

```js
const box = new UIElement({
    element: 'div'
});

box.style({
    backgroundColor: 'royalblue',
    color: 'white',
    padding: '1rem',
    borderRadius: '8px'
});
```

## Event Handling

You can attach event listeners directly to UI elements.

```js
const button = new UIElement({
    element: 'button'
});

button.textContent = 'Click me';

button.on('click', () => {
    console.log('Button clicked!');
});
```

## DOM Manipulation

`UIElement` provides methods for dynamically modifying the element tree.

```js
const parent = new UIElement({
    element: 'div'
});

const child = new UIElement({
    element: 'p'
});

parent.append(child);
parent.remove(child);
```

## Built-in UI Elements

For convenience, ZikoJS provides built-in UI element constructors through its UI module.

These constructors provide a more concise way to create UI elements without explicitly instantiating `UIElement` each time.

They can be used to build interfaces declaratively while retaining the flexibility of the underlying UI system.

## Underlying DOM Element

A `UIElement` maintains a relationship with its underlying DOM element, allowing you to access native DOM functionality whenever necessary.

This provides a balance between an abstraction for UI composition and the flexibility of direct DOM manipulation.