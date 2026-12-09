---
title: UIElement | Styling
description: Apply static and reactive CSS styles to UIElement instances.
sidebar:
  label: UIElement Styling
  order: 4
---

`UIElement` provides methods for applying CSS styles directly to its underlying DOM element.

Styles can be supplied as an object, and individual style properties can be connected to reactive state getters.

## `style(styles)`

Applies CSS properties using an object.

```js
const box = new UIElement({
    element: 'div'
})

box.style({
    backgroundColor: 'royalblue',
    color: 'white',
    padding: '1rem',
    borderRadius: '8px'
})
```

CSS properties use JavaScript-style camel case.

```js
box.style({
    marginTop: '1rem',
    fontSize: '18px',
    borderWidth: '1px'
})
```

Returns the current `UIElement`.

## Reactive styles

`style()` supports `StateGetter` values.

When a getter is provided, ZikoJS applies its current value and subscribes to subsequent changes.

```js
import { useState } from 'ziko/hooks'

const [color, setColor] = useState('royalblue')

const box = new UIElement({
    element: 'div'
})

box.style({
    color,
    padding: '1rem'
})

setColor('tomato')
```

The `color` style is updated automatically when the state changes.

Static and reactive properties can be combined:

```js
box.style({
    color,
    backgroundColor: '#f1f5f9',
    padding: '1rem',
    borderRadius: '8px'
})
```

## `size(width, height)`

Sets the element's width and height.

```js
box.size('200px', '100px')
```

The method uses the styling API internally, so reactive values are supported.

```js
const [width, setWidth] = useState('200px')

box.size(width, '100px')
```

Returns the current `UIElement`.

## `hide()`

Hides the element by setting its native `hidden` property to `true`.

```js
box.hide()
```

Returns the current `UIElement`.

## `show()`

Makes the element visible by setting its native `hidden` property to `false`.

```js
box.show()
```

Returns the current `UIElement`.

## Chaining styles

Styling methods can be chained with other `UIElement` methods.

```js
const panel = new UIElement({
    element: 'div'
})
    .style({
        padding: '1rem',
        backgroundColor: '#f1f5f9',
        borderRadius: '8px'
    })
    .size('300px', '200px')
```

## Notes

- `style()` assigns values to the native `element.style` object.
- Reactive style values are subscribed to individually.
- `size()` delegates to `style()`.
- `hide()` and `show()` use the native `hidden` property.

See [Attributes](../attributes/) for reactive DOM attributes.