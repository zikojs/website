---
title: UIElement | Lifecycle
description: Manage mounting, unmounting, destruction, and client-side hydration.
sidebar:
  label: UIElement Lifecycle
  order: 1
---

# Lifecycle

`UIElement` provides methods for controlling its presence in the DOM and managing its client-side lifecycle.

## `mount(target?)`

Mounts the element into a DOM target.

```js
const app = new UIElement({
    element: 'div',
    autoMount: false
})

app.mount(document.body)
```

The target can be either a native DOM element or another `UIElement`.

```js
const parent = new UIElement({
    element: 'main'
})

app.mount(parent)
```

When a `UIElement` is supplied, its underlying DOM element is used as the target.

If no target is supplied, the element's configured `target` is used.

Returns the current `UIElement`.

## `unmount()`

Removes the element from its managed parent or mounting target.

```js
app.unmount()
```

Unmounting does not destroy the `UIElement`. It can be mounted again later.

```js
app.unmount()
app.mount(document.body)
```

Returns the current `UIElement`.

## `destroy()`

Destroys the element's registered event listeners and unmounts it.

```js
app.destroy()
```

The method:

- Unmounts the element.
- Aborts its internal event controller.
- Clears registered event callbacks.
- Marks the element as destroyed.

Calling `destroy()` more than once has no additional effect.

After destruction, event registration and event dispatch through the instance are ignored.

Returns the current `UIElement`.

## `useClient(directive?)`

Marks an element as interactive for client-side hydration.

```js
const button = new UIElement({
    element: 'button'
})

button.useClient()
```

The method registers the element with the ZikoJS hydration system and assigns a hydration index.

An optional directive can be provided:

```js
button.useClient('load')
```

The directive is stored in the `data-hydration-directive` attribute.

Calling `useClient()` repeatedly does not register the same element multiple times. A supplied directive can still be updated.

Returns the current `UIElement`.

## `isInteractive()`

Returns whether the element has been marked as interactive.

```js
console.log(button.isInteractive())
```

Returns a boolean.

## Automatic mounting

The constructor accepts an `autoMount` option.

```js
const app = new UIElement({
    element: 'div',
    autoMount: false
})
```

When enabled, the element is mounted during initialization.

If omitted, the value is taken from:

```js
__Ziko__.__Config__.default.autoMount
```

The default mounting target is obtained from the configured target or `document.body`.

## Lifecycle example

```js
import { UIElement } from 'ziko'

const app = new UIElement({
    element: 'div',
    autoMount: false
})

app.append('Hello ZikoJS')

app.mount(document.body)

// Remove it from the DOM without destroying it.
app.unmount()

// Mount it again.
app.mount(document.body)

// Clean up the element and its event listeners.
app.destroy()
```

## Important distinctions

| Method | Effect |
| --- | --- |
| `mount()` | Inserts the element into a DOM target. |
| `unmount()` | Removes the element without destroying the instance. |
| `destroy()` | Unmounts the element and cleans up registered event listeners. |
| `useClient()` | Registers the element for client-side hydration. |
| `isInteractive()` | Checks its hydration-related interactive state. |