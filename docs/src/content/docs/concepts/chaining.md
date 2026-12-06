---
title: Concepts | Method Chaining
description: Learn how method chaining in ZikoJS enables fluent, expressive API calls for UI composition, DOM manipulation, and object transformations.
sidebar:
    label: Method Chaining
---

# Method Chaining

**Method Chaining** is a programming technique that allows multiple methods to be called sequentially on the same object within a single expression.

Instead of invoking each operation separately, methods return an object that exposes the next operation, creating a fluent and readable API.

ZikoJS uses method chaining across parts of its API to make UI construction, DOM manipulation, and other operations more expressive.

## The Core Idea

Consider the following example:

```js
const element = new UIElement({ element: 'div' });

element
    .style({
        padding: '1rem',
        backgroundColor: 'royalblue'
    })
    .attr('id', 'container')
    .append(
        new UIElement({ element: 'p' })
    );
```

Each operation is performed on the same UI element, allowing multiple modifications to be expressed as a continuous sequence.

## Without Method Chaining

The same operations can be written as separate statements:

```js
const element = new UIElement({ element: 'div' });

element.style({
    padding: '1rem',
    backgroundColor: 'royalblue'
});

element.attr('id', 'container');

element.append(
    new UIElement({ element: 'p' })
);
```

Both approaches achieve the same result, but chaining provides a more compact and fluent expression.

## How Does It Work?

Method chaining relies on methods returning an object that supports subsequent method calls.

For example:

```js
class Counter {
    constructor(value = 0) {
        this.value = value;
    }

    increment() {
        this.value++;
        return this;
    }

    decrement() {
        this.value--;
        return this;
    }

    multiply(factor) {
        this.value *= factor;
        return this;
    }
}

const counter = new Counter();

counter
    .increment()
    .increment()
    .multiply(5)
    .decrement();

console.log(counter.value); // 9
```

The `return this` statement makes it possible to continue calling methods on the same instance.

## Method Chaining in ZikoJS

In ZikoJS, method chaining is particularly useful when working with UI elements and their associated operations.

It allows developers to combine operations such as:

- **Styling:** Applying and updating CSS styles.
- **Attributes:** Setting or modifying element attributes.
- **Composition:** Adding and removing child elements.
- **Events:** Registering event listeners.
- **DOM manipulation:** Modifying the underlying element.

This approach contributes to a fluent API design, reducing unnecessary intermediate variables and making sequences of operations easier to read.

## Chaining and Functional Composition

Method chaining can also be understood as a way of expressing sequential transformations.

Each operation contributes to the resulting state or structure, allowing complex operations to be built from smaller ones.

Although method chaining and functional composition are related, they are not identical:

- Method chaining typically invokes successive methods on an object.
- Functional composition combines independent functions to create a new function.

Both techniques encourage modularity and expressive code.

## Conclusion

Method chaining is more than a syntactic convenience. It is an API design pattern that encourages fluent interactions with objects.

In ZikoJS, it complements the direct DOM-oriented programming model by making UI construction and manipulation concise, composable, and expressive.