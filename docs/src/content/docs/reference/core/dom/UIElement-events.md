---
title: UIElement | Events
description: Register, manage, and dispatch DOM events with UIElement.
sidebar:
  label: UIElement Events
  order: 5
---

`UIElement` provides an event API built on native DOM event listeners.

It supports individual and multiple event registrations, one-time listeners, listener options, custom event dispatching, and explicit listener cleanup.

## `on(events, callbackOrOptions?, options?)`

Registers one or more event listeners.

### Single event

```js
const button = new UIElement({
    element: 'button'
})

button.on('click', event => {
    console.log('Button clicked')
})
```

The callback receives two arguments:

| Argument | Description |
| --- | --- |
| `event` | The native DOM event. |
| `ui` | The current `UIElement` instance. |

The callback's `this` value is also bound to the current `UIElement`.

```js
button.on('click', function(event, ui) {
    console.log(event.type)
    console.log(this === ui)
})
```

### Multiple events

An object can be used to register multiple event callbacks.

```js
button.on({
    click: () => console.log('Clicked'),
    mouseenter: () => console.log('Mouse entered'),
    mouseleave: () => console.log('Mouse left')
})
```

A shared callback can also be supplied for multiple event names:

```js
button.on(
    {
        click: true,
        mouseenter: true
    },
    event => {
        console.log(event.type)
    }
)
```

### Listener options

The third argument accepts native `addEventListener` options, together with ZikoJS-specific options.

```js
button.on('click', callback, {
    once: true,
    capture: false,
    passive: true
})
```

ZikoJS also supports:

| Option | Description |
| --- | --- |
| `once` | Removes the listener after its first invocation. |
| `throttle` | Throttles callback execution using the specified delay. |
| `signal` | An external `AbortSignal` used to clean up the listener. |

Example:

```js
button.on('mousemove', callback, {
    throttle: 100
})
```

An external abort signal can also be supplied:

```js
const controller = new AbortController()

button.on('click', callback, {
    signal: controller.signal
})

controller.abort()
```

Returns the current `UIElement`.

### Pausing and resuming callbacks

The internal event registry tracks whether callbacks for an event are paused or active.

The event record exposes `pause()` and `resume()` operations internally. These are not separate public `UIElement` methods.

## `once(events, callbackOrOptions?, options?)`

Registers event listeners that are automatically removed after their first invocation.

```js
button.once('click', () => {
    console.log('This runs once')
})
```

Multiple events are supported:

```js
button.once({
    click: () => console.log('Clicked once'),
    focus: () => console.log('Focused once')
})
```

Listener options can also be supplied:

```js
button.once('click', callback, {
    capture: true
})
```

Returns the current `UIElement`.

## `off(...events)`

Removes registered listeners for one or more event types.

```js
button.off('click')
```

Multiple event names can be supplied:

```js
button.off('click', 'mouseenter')
```

You can also provide an array of event names:

```js
button.off(['click', 'mouseenter'])
```

Calling `off()` without arguments removes all registered event callbacks.

```js
button.off()
```

Returns the current `UIElement`.

## `emit(event, data?, options?)`

Dispatches a custom DOM event using `CustomEvent`.

```js
button.emit('user-action', {
    action: 'save'
})
```

The supplied data is accessible through `event.detail`.

```js
button.on('user-action', event => {
    console.log(event.detail.action)
})
```

### Event options

```js
button.emit(
    'user-action',
    { action: 'save' },
    {
        bubbles: true,
        cancelable: true,
        composed: true
    }
)
```

| Option | Default | Description |
| --- | --- | --- |
| `bubbles` | `false` | Whether the event bubbles through the DOM. |
| `cancelable` | `false` | Whether the event can be canceled. |
| `composed` | `false` | Whether the event can cross shadow DOM boundaries. |

Returns the current `UIElement`.

## Listener cleanup

Listeners registered through `on()` and `once()` are managed by the element's internal event controller.

Calling `off()` removes selected listeners. Calling `destroy()` aborts the element's event controller and clears its registered callbacks.

See [Lifecycle](../lifecycle/) for more information.