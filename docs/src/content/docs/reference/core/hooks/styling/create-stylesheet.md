---
title: Hooks | createStyleSheet
description: Create, update, append, and manage dynamic CSS stylesheets directly from JavaScript.
sidebar:
    label: createStyleSheet
---

# createStyleSheet

The `createStyleSheet` utility creates and manages a dynamic CSS stylesheet.

It creates a native `<style>` element and mounts it into a target DOM element. You can then update its CSS content, append additional rules, temporarily remove it from the DOM, or permanently dispose of it.

It also supports functional updates, allowing you to transform the current stylesheet content.

## Import

```js
import { createStyleSheet } from 'ziko/hooks';
```

## Syntax

```ts
export type StyleSheetUpdater =
    | string
    | ((current: string) => string);

export type StyleSheetSetter = (
    css: StyleSheetUpdater,
    append?: boolean
) => void;

export type StyleSheetRemove = () => void;
export type StyleSheetDispose = () => void;

export declare function createStyleSheet(
    initial?: string,
    target?: Element | UIElement
): [
    set: StyleSheetSetter,
    remove: StyleSheetRemove,
    dispose: StyleSheetDispose
];
```

## Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `initial` | `string` | `''` | Initial CSS content of the stylesheet. |
| `target` | `Element \| UIElement` | `document.head` | DOM element or ZikoJS UIElement where the stylesheet is mounted. |

The `target` can be a native DOM element or a ZikoJS `UIElement`. When a `UIElement` is provided, its underlying DOM element is used.

## Return value

Returns a tuple containing three functions:

| Index | Name | Description |
|---|---|---|
| `0` | `set` | Replace or append stylesheet content. |
| `1` | `remove` | Remove the stylesheet element from the DOM. |
| `2` | `dispose` | Permanently dispose of the stylesheet instance. |

### `set(css, append?)`

Updates the stylesheet content.

```ts
type StyleSheetUpdater =
    | string
    | ((current: string) => string);

type StyleSheetSetter = (
    css: StyleSheetUpdater,
    append?: boolean
) => void;
```

| Parameter | Type | Default | Description |
|---|---|---|---|
| `css` | `StyleSheetUpdater` | — | New CSS content or a function that receives the current CSS and returns updated content. |
| `append` | `boolean` | `false` | Whether to append the new content instead of replacing the existing content. |

When `append` is `true`, the new CSS is concatenated with the existing content, separated by a newline.

If `css` is a function, it receives the current stylesheet content and must return a string.

### `remove()`

Removes the `<style>` element from the DOM.

This operation is reversible: calling `set()` afterward mounts the stylesheet again.

### `dispose()`

Permanently disposes of the stylesheet instance.

It removes the `<style>` element and prevents future calls to `set()`.

Calling `dispose()` more than once has no additional effect.

## Examples

### Basic usage

```js
const [set, remove, dispose] = createStyleSheet(`
    .box {
        color: red;
        padding: 1rem;
    }
`);
```

By default, the stylesheet is mounted in `document.head`.

### Replacing CSS

Calling `set()` without the `append` argument replaces the existing stylesheet content.

```js
set(`
    .box {
        color: blue;
        padding: 2rem;
    }
`);
```

### Appending CSS

Pass `true` as the second argument to append new CSS rules.

```js
set(`
    .title {
        font-size: 20px;
    }
`, true);
```

The existing CSS is preserved, and the new rules are added after it.

### Functional updates

You can use a function to transform the current stylesheet content.

```js
set(css => css.replace('red', 'green'));
```

The function receives the current CSS string and returns the replacement content.

### Functional append

Functional updates can also be combined with appending.

```js
set(
    css => `
        .button {
            color: white;
        }
    `,
    true
);
```

The returned string is appended to the existing stylesheet.

### Removing and restoring a stylesheet

The `remove()` method temporarily detaches the stylesheet from the DOM.

```js
const [set, remove, dispose] = createStyleSheet(`
    .box {
        color: red;
    }
`);

remove();

// Restore the stylesheet with updated CSS.
set(`
    .box {
        color: green;
    }
`);
```

Calling `set()` after `remove()` automatically mounts the style element again.

### Targeting a specific element

You can mount a stylesheet inside a specific DOM element.

```js
const container = document.querySelector('#app');

const [set, remove, dispose] = createStyleSheet(
    `
        .box {
            color: red;
        }
    `,
    container
);
```

You can also pass a ZikoJS `UIElement` directly:

```js
const container = tags.div();

const [set, remove, dispose] = createStyleSheet(
    '.box { color: red; }',
    container
);
```

### Disposing a stylesheet

When the stylesheet is no longer needed, call `dispose()`.

```js
const [set, remove, dispose] = createStyleSheet(`
    body {
        background: #f5f5f5;
    }
`);

dispose();
```

After disposal, calling `set()` throws an error because the stylesheet instance can no longer be used.

## Lifecycle

A stylesheet instance follows this lifecycle:

1. **Creation:** A native `<style>` element is created.
2. **Initialization:** Initial CSS is assigned and the element is mounted in the target.
3. **Updates:** `set()` replaces or appends CSS content.
4. **Temporary removal:** `remove()` detaches the element without destroying the instance.
5. **Restoration:** Calling `set()` mounts the element again if it is no longer connected.
6. **Disposal:** `dispose()` removes the element and permanently disables updates.

## Notes

- The utility creates a native `<style>` element.
- The default target is `document.head`.
- A `UIElement` target is resolved to its underlying DOM element.
- The target must support `appendChild`; otherwise, a `TypeError` is thrown.
- CSS content must be a string after resolving a functional updater.
- Appending inserts a newline between the previous and new CSS content.
- `remove()` is reversible, while `dispose()` is permanent.
- Calling `set()` after disposal throws an error.
- `dispose()` is idempotent: repeated calls are safe.
- The utility does not parse, validate, or scope CSS selectors.

## `remove()` vs. `dispose()`

| Method | Removes from DOM | Can be restored with `set()` | Permanently disables updates |
|---|---:|---:|---:|
| `remove()` | Yes | Yes | No |
| `dispose()` | Yes | No | Yes |

Use `remove()` when you temporarily want to disable a stylesheet. Use `dispose()` when you are finished with it.

## See also

- `useCssVars` — Manage CSS custom properties dynamically.
- `useTheme` — Define and switch between named themes.
- `useEffect` — Manage side effects in response to reactive state changes.