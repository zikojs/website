---
title: Concepts | Hyperscript
description: Explore ZikoJS hyperscript syntax and learn how to create and compose UI elements using the tags proxy.
sidebar:
    label: Hyperscript
---

# Hyperscript

**Hyperscript** is a programming approach for describing UI structures using function calls rather than writing HTML strings or working directly with DOM APIs.

ZikoJS provides a built-in hyperscript interface through the `tags` proxy, allowing you to create HTML elements using their corresponding tag names as properties.

Instead of explicitly instantiating `UIElement` or using native DOM methods, you can construct UI elements through a concise, declarative syntax.

## The `tags` Proxy

The `tags` proxy provides access to HTML element constructors dynamically. Each property corresponds to an HTML tag.

```js
import { tags } from 'ziko/dom';

const element = tags.div(
    tags.h1('Hello World'),
    tags.p('Welcome to ZikoJS!')
);
```

This creates a `div` containing a heading and a paragraph.

The same syntax can be used to construct deeply nested UI structures.

## HTML Elements

HTML tags are accessed directly through the proxy:

```js
tags.div()
tags.span()
tags.button()
tags.input()
tags.section()
```

Each call creates the corresponding UI element.

## Nesting and Composition

One of the main advantages of hyperscript is the ability to compose complex interfaces from smaller elements.

```js
const app = tags.main(
    tags.header(
        tags.h1('My Application'),
        tags.nav(
            tags.a({ href: '/' }, 'Home'),
            tags.a({ href: '/about' }, 'About')
        )
    ),
    tags.section(
        tags.h2('Welcome'),
        tags.p('Built with ZikoJS hyperscript.')
    )
);
```

This approach keeps the UI structure directly represented in JavaScript, making it easy to generate elements dynamically and reuse UI structures.

## Attributes and Properties

Attributes and properties can be passed using object notation.

```js
const button = tags.button(
    {
        id: 'submit',
        class: 'primary',
        disabled: false
    },
    'Submit'
);
```

## Styling

ZikoJS supports object-based styling directly in the element definition.

```js
const card = tags.div(
    {
        style: {
            padding: '1rem',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px'
        }
    },
    tags.h2('Card title'),
    tags.p('Card content')
);
```

## SVG and MathML

The hyperscript interface is not limited to HTML. ZikoJS also provides namespace-aware tag access for other markup languages.

For example, SVG elements can be created through `tags.svg`:

```js
const graphic = tags.svg(
    { viewBox: '0 0 100 100' },
    tags.svg.circle({
        cx: 50,
        cy: 50,
        r: 40,
        fill: 'royalblue'
    })
);
```

Similarly, MathML elements can be accessed through `tags.mathml`.

## Why Hyperscript?

ZikoJS hyperscript offers several advantages:

- **No HTML templates:** Define UI structures directly in JavaScript.
- **Composable:** Build complex interfaces by nesting and combining elements.
- **Dynamic:** Generate UI structures using ordinary JavaScript expressions and control flow.
- **Namespace-aware:** Work with HTML, SVG, and MathML through a unified interface.
- **DOM-oriented:** Work with actual DOM elements rather than relying on a virtual DOM representation.

Hyperscript provides a lightweight and expressive way to describe UI structures while preserving the flexibility of JavaScript and the native DOM.