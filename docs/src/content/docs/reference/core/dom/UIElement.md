---
title: UI | UIElement
description: Complete API reference for UIElement, the core DOM abstraction in ZikoJS.
sidebar:
  label: UIElement
  order: 0
---

# UIElement

`UIElement` is the fundamental building block of the ZikoJS UI system. It represents an individual UI element and provides a unified interface for creating, composing, styling, and manipulating DOM elements.

It extends `UINode` and maintains a reference to its underlying DOM element, together with its associated children, attributes, styles, and event handlers.

Unlike a plain DOM element, a `UIElement` also participates in the ZikoJS UI structure through its `UIStore`, allowing elements to be composed and manipulated using a consistent API.

## Import

```js
import { UIElement } from 'ziko'
```

For most UI development, you can also use the built-in element constructors provided by ZikoJS:

```js
import { tags } from 'ziko/dom'

const { div, h1, p, button } = tags
```

## Creating an element

Create a `UIElement` by passing a configuration object to its constructor.

```js
const container = new UIElement({
    element: 'div'
})
```

The `element` property accepts either an HTML tag name or an existing DOM element.

You can also create elements in other supported namespaces by specifying the `type` option.

```js
const svg = new UIElement({
    element: 'svg',
    type: 'svg'
})
```

### Constructor

```ts
new UIElement({
    element,
    name = '',
    type = 'html',
    autoMount,
    props
})
```

| Option | Description |
| --- | --- |
| `element` | An HTML tag name or an existing DOM element. |
| `name` | An optional name associated with the UI element. |
| `type` | Element namespace. Defaults to `'html'`. |
| `autoMount` | Whether to mount the element automatically using the configured default. |
| `props` | Initial styles, attributes, and other supported properties. |

The `autoMount` default is taken from `__Ziko__.__Config__.default.autoMount`.

When an existing DOM element is provided, its parent is used as the initial mounting target.

## Properties

### `element`

Returns the underlying native DOM element.

```js
const box = new UIElement({
    element: 'div'
})

console.log(box.element)
```

Use this property whenever you need access to native DOM functionality.

### `items`

Contains the child UI nodes managed by the element.

The collection is a `UIStore`, which provides array-like operations and is synchronized with the element's child structure.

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

### `itemsTarget`

Returns the UI element responsible for managing the current child collection.

### `itemsTargetElement`

Returns the underlying DOM element of `itemsTarget`.

These properties are useful when working with elements that share a child collection.

### `parent`

Returns the parent `UIElement` recorded in the ZikoJS UI structure.

```js
const parent = new UIElement({ element: 'div' })
const child = new UIElement({ element: 'p' })

parent.append(child)

console.log(child.parent === parent)
```

### `target`

The DOM node used as the mounting target.

It is initialized from the configured default target or, when an existing DOM element is supplied, from that element's parent.

### `html`

Returns the element's `innerHTML`.

```js
console.log(container.html)
```

### `text`

Returns the element's `textContent`.

```js
console.log(container.text)
```

### `attr`

Provides a proxy for reading HTML attributes.

```js
const element = new UIElement({
    element: 'div'
})

element.setAttr({
    id: 'panel',
    'data-status': 'ready'
})

console.log(element.attr.id)
console.log(element.attr.dataStatus)
console.log('id' in element.attr)
```

For attribute updates, use `setAttr()` and `removeAttr()`.

## Element lifecycle

### `mount(target?)`

Mounts the element into a DOM target.

```js
const container = new UIElement({
    element: 'div',
    autoMount: false
})

container.mount(document.body)
```

The target can be a native DOM element or a `UIElement`.

If no target is provided, the element's configured target is used.

Returns the current `UIElement`.

### `unmount()`

Removes the element from its parent or mounting target without destroying the `UIElement`.

```js
container.unmount()
```

The element can subsequently be mounted again.

### `destroy()`

Destroys the element's event registrations and unmounts it.

```js
container.destroy()
```

This operation:

- Unmounts the element.
- Aborts event listeners registered through its event controller.
- Clears registered event callbacks.
- Marks the element as destroyed.

Calling `destroy()` more than once has no additional effect.

### `useClient(directive?)`

Marks the element as interactive for client-side hydration.

```js
const button = new UIElement({
    element: 'button'
})

button.useClient()
```

An optional directive can also be provided:

```js
button.useClient('load')
```

The method registers the element with the ZikoJS hydration system and sets its hydration-related attributes.

### `isInteractive()`

Returns whether the element has been marked as interactive.

```js
console.log(button.isInteractive())
```

## Content and children

`UIElement` provides methods for composing and modifying its children.

These methods accept ZikoJS UI nodes and compatible content. Native DOM nodes are wrapped as `UIElement` instances, while strings and numbers are converted into text nodes.

State getters can also be passed directly as children, allowing reactive content.

### `append(...elements)`

Appends one or more elements.

```js
const container = new UIElement({
    element: 'div'
})

const title = new UIElement({
    element: 'h1'
})

container.append(title, 'Hello ZikoJS')
```

### `prepend(...elements)`

Inserts elements at the beginning of the child collection.

```js
container.prepend(
    new UIElement({ element: 'p' })
)
```

### `insertAt(index, ...elements)`

Inserts elements at a specific position.

```js
container.insertAt(0, title)
```

Negative indices are supported and are resolved relative to the end of the collection.

### `insertBefore(reference, ...elements)`

Inserts elements before an existing child.

```js
container.insertBefore(title, new UIElement({
    element: 'span'
}))
```

The reference must belong to the relevant child collection.

### `insertAfter(reference, ...elements)`

Inserts elements after an existing child.

```js
container.insertAfter(title, new UIElement({
    element: 'span'
}))
```

### `remove(...elements)`

Removes specified child elements.

You can provide either UI nodes or numeric indices.

```js
container.remove(title)
container.remove(0)
```

### `clear()`

Removes all managed children.

```js
container.clear()
```

### `setText(content)`

Replaces the current children with text content.

```js
container.setText('Hello ZikoJS')
```

Unlike assigning `textContent` directly, this method updates the managed UI structure as well.

## Attributes

### `setAttr(name, value)`

Sets an attribute on the underlying DOM element.

```js
const box = new UIElement({
    element: 'div'
})

box.setAttr('id', 'main')
```

You can also pass an object to set multiple attributes:

```js
box.setAttr({
    id: 'main',
    title: 'Main container',
    'data-status': 'ready',
    'aria-label': 'Main content'
})
```

ZikoJS normalizes camel-case `data` and `aria` attribute names into kebab-case.

```js
box.setAttr('dataUserId', '42')
```

### Reactive attributes

`setAttr()` supports `StateGetter` values. When a state changes, the corresponding attribute is updated automatically.

```js
import { useState } from 'ziko/hooks'

const [status, setStatus] = useState('ready')

const box = new UIElement({
    element: 'div'
})

box.setAttr('data-status', status)

setStatus('loading')
```

The `data-status` attribute reacts to changes in `status`.

You can also use reactive getters when setting multiple attributes:

```js
box.setAttr({
    'data-status': status
})
```

### `removeAttr(...attributes)`

Removes one or more attributes.

```js
box.removeAttr('title')
box.removeAttr('id', 'data-status')
```

Namespaced attributes are also handled through their registered namespace.

## Styling

### `style(styles)`

Applies CSS styles using an object of CSS property-value pairs.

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

CSS property names use JavaScript-style camel case.

#### Reactive styles

`style()` also accepts state getters as property values.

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

The CSS property is updated whenever its corresponding state changes.

### `size(width, height)`

Sets the element's width and height through the styling API.

```js
box.size('200px', '100px')
```

The method also accepts reactive values supported by `style()`.

### `hide()`

Hides the element by setting its native `hidden` property.

```js
box.hide()
```

### `show()`

Makes the element visible by setting its native `hidden` property to `false`.

```js
box.show()
```

## Events

`UIElement` provides an event API built on native DOM event listeners.

### `on(events, callbackOrOptions?, options?)`

Registers one or more event listeners.

```js
const button = new UIElement({
    element: 'button'
})

button.on('click', event => {
    console.log('Clicked!')
})
```

The callback receives two arguments:

- `event`: The native DOM event.
- `this` and the second argument: The current `UIElement` instance.

```js
button.on('click', (event, ui) => {
    console.log(event.type)
    console.log(ui.element)
})
```

You can also register multiple events using an object:

```js
button.on({
    click: () => console.log('Clicked'),
    mouseenter: () => console.log('Mouse entered'),
    mouseleave: () => console.log('Mouse left')
})
```

A shared callback can be used for multiple events:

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

The options argument supports native event listener options, together with a `throttle` option and an optional `AbortSignal`.

```js
button.on('mousemove', callback, {
    throttle: 100,
    once: false
})
```

### `once(events, callbackOrOptions?, options?)`

Registers event listeners that are automatically removed after their first invocation.

```js
button.once('click', () => {
    console.log('This runs only once')
})
```

It also supports multiple events.

```js
button.once({
    click: () => console.log('Clicked once'),
    focus: () => console.log('Focused once')
})
```

### `off(...events)`

Removes registered callbacks for the specified events.

```js
button.off('click')
```

Calling `off()` without arguments removes callbacks for all registered events.

```js
button.off()
```

### `emit(event, data?, options?)`

Dispatches a custom DOM event.

```js
button.emit('custom-event', {
    message: 'Hello'
})
```

The event data is accessible through `event.detail`.

Optional event settings include:

```js
button.emit('custom-event', { message: 'Hello' }, {
    bubbles: true,
    cancelable: true,
    composed: true
})
```

### Event registration lifecycle

Event listeners registered through `on()` and `once()` are managed by the `UIElement` instance.

They can be individually removed using `off()`, or collectively cleaned up when `destroy()` is called.

## Querying and traversal

The following methods operate on the managed `UIStore` child collection.

They are not direct replacements for native DOM querying: they return ZikoJS UI nodes.

### `querySelector(selector)`

Finds a matching managed child.

```js
const result = container.querySelector('.item')
```

### `querySelectorAll(selector)`

Returns all matching managed children.

```js
const results = container.querySelectorAll('.item')
```

### `getItemById(id)`

Finds a managed child by its ID.

```js
const item = container.getItemById('profile')
```

### `getItemsByTagName(tag)`

Returns managed children matching a tag name.

```js
const paragraphs = container.getItemsByTagName('p')
```

### `getItemsByClassName(className)`

Returns managed children matching a class name.

```js
const items = container.getItemsByClassName('item')
```

### `at(index)`

Returns the child at a given position.

```js
const first = container.at(0)
```

### `find(condition)`

Returns the first child matching a condition.

```js
const result = container.find(item =>
    item.attr.id === 'profile'
)
```

### `filter(condition)`

Returns the children matching a condition.

```js
const results = container.filter(item =>
    item.attr.class === 'item'
)
```

### `forEach(callback)`

Iterates over the managed children.

```js
container.forEach(item => {
    console.log(item.element)
})
```

Returns the current `UIElement` instance.

### `map(callback)`

Maps the managed children into a new array.

```js
const elements = container.map(item => item.element)
```

## Built-in UI elements

Although `UIElement` can be instantiated directly, ZikoJS provides built-in tag constructors through the `tags` API.

These constructors create UI elements while providing a more concise and declarative syntax.

```js
import { tags } from 'ziko/dom'

const { div, h1, p, button } = tags

const app = div(
    h1('Hello ZikoJS'),
    p('Built with UIElement'),
    button('Click me')
)
```

The returned elements are part of the same UI system and expose the `UIElement` API.

For more information, see the [Tags API](./tags/).

## Complete example

The following example combines element creation, composition, reactive attributes, styling, and event handling.

```js
import { UIElement } from 'ziko'
import { useState } from 'ziko/hooks'

const [count, setCount] = useState(0)

const output = new UIElement({
    element: 'p'
})

output.setText('Count: ')
output.append(count)

const increment = new UIElement({
    element: 'button'
})

increment.setText('Increment')

increment.on('click', () => {
    setCount(value => value + 1)
})

const app = new UIElement({
    element: 'div'
})

app.style({
    padding: '1rem',
    border: '1px solid #64748b',
    borderRadius: '8px'
})

app.append(output, increment)

app.mount(document.body)
```

## API summary

| Category | API |
| --- | --- |
| Properties | `element`, `items`, `itemsTarget`, `itemsTargetElement`, `parent`, `target`, `html`, `text`, `attr` |
| Lifecycle | `mount()`, `unmount()`, `destroy()`, `useClient()`, `isInteractive()` |
| Content | `append()`, `prepend()`, `insertAt()`, `insertBefore()`, `insertAfter()`, `remove()`, `clear()`, `setText()` |
| Attributes | `setAttr()`, `removeAttr()` |
| Styling | `style()`, `size()`, `hide()`, `show()` |
| Events | `on()`, `once()`, `off()`, `emit()` |
| Querying | `querySelector()`, `querySelectorAll()`, `getItemById()`, `getItemsByTagName()`, `getItemsByClassName()` |
| Traversal | `at()`, `find()`, `filter()`, `forEach()`, `map()` |

## Related concepts

- [UIStore](./ui-store/) — Managing collections of UI nodes.
- [UINode](./ui-node/) — The base abstraction for ZikoJS UI nodes.
- [Tags](./tags/) — Declarative element creation.
- [Chaining](../../concepts/chaining/) — Composing UI operations through method chaining.
- [Reactivity](../../guides/reactivity/) — Using reactive states in ZikoJS interfaces.