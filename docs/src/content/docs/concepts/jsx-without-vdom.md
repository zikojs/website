---
title: Concepts | JSX Without a Virtual DOM
description: Understand how ZikoJS uses JSX to describe UI structures without requiring a Virtual DOM or reconciliation engine.
sidebar:
    label: JSX Without a Virtual DOM
---

# JSX Without a Virtual DOM

JSX is commonly associated with frameworks such as React, where it is used to describe UI structures that are subsequently transformed into JavaScript expressions.

However, JSX itself is not tied to any particular rendering architecture. It is simply a syntax extension that allows developers to describe tree-like structures using an HTML-like notation inside JavaScript.

**ZikoJS takes a different approach: JSX is used as a declarative syntax for constructing UI elements directly, without introducing a Virtual DOM layer.**

## JSX Is Not a Virtual DOM

One common misconception is that using JSX necessarily implies the existence of a Virtual DOM.

In reality, JSX only defines how UI structures are expressed. What happens after compilation depends entirely on the framework or library implementing it.

For example, consider:

```jsx
const App = () => (
    <div>
        <h1>Hello World</h1>
        <p>Welcome to ZikoJS!</p>
    </div>
);
```

This syntax does not inherently require:

- A Virtual DOM representation.
- A reconciliation algorithm.
- A diffing mechanism.
- A separate rendering tree.

These are architectural choices made by individual frameworks, not requirements of JSX.

## The ZikoJS Approach

ZikoJS uses JSX as a syntax for describing UI structures while maintaining its direct DOM-oriented architecture.

Instead of translating JSX into Virtual DOM nodes, the ZikoJS JSX implementation transforms JSX expressions into operations that construct ZikoJS UI elements.

The resulting elements are connected to the actual DOM rather than being represented by an intermediate Virtual DOM tree.

Conceptually, the compilation process looks like this:

```text
JSX Source
    |
    v
JSX Compiler
    |
    v
JavaScript Expressions
    |
    v
ZikoJS UI Elements
    |
    v
Native DOM
```

This allows developers to benefit from JSX's expressive syntax without adopting a Virtual DOM architecture.

## Compilation

ZikoJS provides a JSX compilation toolchain that transforms JSX syntax into JavaScript.

For example:

```jsx
const element = (
    <div class="container">
        <h1>Hello</h1>
        <button onClick={handleClick}>
            Click me
        </button>
    </div>
);
```

The compiler translates the JSX structure into the corresponding ZikoJS element construction operations.

This approach keeps JSX as a compile-time abstraction rather than requiring a runtime Virtual DOM representation.

## JSX and Direct DOM Composition

Because JSX ultimately produces ZikoJS UI elements, it integrates naturally with the existing UI composition model.

Developers can combine JSX with the hyperscript API, UI elements, and other ZikoJS features.

This provides multiple ways to describe the same interface:

**Hyperscript:**

```js
const App = tags.div(
    tags.h1('Hello World'),
    tags.p('Welcome to ZikoJS!')
);
```

**JSX:**

```jsx
const App = () => (
    <div>
        <h1>Hello World</h1>
        <p>Welcome to ZikoJS!</p>
    </div>
);
```

Both approaches fit into the same DOM-oriented UI architecture.

## Why Avoid a Virtual DOM?

A Virtual DOM is a useful architectural choice, but it is not a prerequisite for building component-based or declarative interfaces.

By avoiding an additional Virtual DOM representation, ZikoJS aims to provide:

- **Direct DOM construction:** UI elements correspond to actual DOM elements.
- **Less abstraction overhead:** No mandatory intermediate Virtual DOM tree.
- **Natural DOM interoperability:** Integration with native DOM APIs.
- **Flexible syntax:** Developers can choose between JSX and hyperscript.
- **A unified UI model:** JSX and hyperscript work with the same underlying UI element abstractions.

This does not mean that avoiding a Virtual DOM automatically makes an application faster. Performance depends on compilation, DOM operations, reactivity, and application architecture.

## Conclusion

JSX and the Virtual DOM are independent concepts.

ZikoJS demonstrates that JSX can serve as a declarative interface for direct DOM construction, without requiring a Virtual DOM or reconciliation engine.

**The syntax describes the interface; the rendering architecture determines how that interface becomes reality.**