---
title: useReactive
description: Create and manage deeply reactive state structures in ZikoJS.
sidebar:
  label: useReactive
---

`useReactive` is a ZikoJS hook for creating reactive state structures from objects. It recursively converts object properties and array elements into individual states while preserving their original structure.

It provides a convenient way to organize related state values and bind them directly to ZikoJS UI elements.

## Import

```js
import { useReactive } from 'ziko/hooks'
import { tags } from 'ziko/dom'
```

## Basic usage

Create a reactive structure by passing an object to `useReactive`:

```js
import { useReactive } from 'ziko/hooks'

const [profile, setProfile] = useReactive({
    name: 'Zakaria',
    age: 28,
    active: true
})
```

Each property becomes an independent state getter:

```js
profile.name().value      // 'Zakaria'
profile.age().value       // 28
profile.active().value    // true
```

Calling a getter returns the state object, whose current value is accessible through `.value`.

You can also verify whether a value is a state getter using `isStateGetter`:

```js
import { isStateGetter } from 'ziko/hooks'

isStateGetter(profile.name) // true
```

## Reactive UI

One of the main advantages of `useReactive` is that its getters can be passed directly to ZikoJS tags.

ZikoJS automatically tracks these getters when they are used as tag children, updating the corresponding DOM content whenever their values change.

```js
import { tags } from 'ziko/dom'
import { useReactive } from 'ziko/hooks'

const { div, h2, p, button } = tags

const [profile, setProfile] = useReactive({
    name: 'Zakaria',
    age: 28
})

const updateButton = button('Update profile')
    .on('click', () => {
        setProfile({
            name: 'John',
            age: 30
        })
    })

export default () => div(
    h2('Profile'),
    p('Name: ', profile.name),
    p('Age: ', profile.age),
    updateButton
)
```

Clicking the button updates the state and automatically refreshes the corresponding DOM content. There is no need to manually query or update the elements.

## Nested structures

`useReactive` recursively processes nested objects and arrays, preserving their structure.

```js
const [user, setUser] = useReactive({
    name: 'Zakaria',
    settings: {
        theme: 'dark',
        notifications: true
    },
    scores: [10, 20, 30]
})
```

Each nested property and array element becomes an individual state getter:

```js
user.name().value

user.settings.theme().value
user.settings.notifications().value

user.scores[0]().value
user.scores[1]().value
```

This allows you to organize related state values without losing access to individual properties.

## Updating state

The setter returned by `useReactive` accepts partial updates. Only the specified properties are modified; all other values remain unchanged.

```js
setUser({
    name: 'John'
})
```

Nested properties can be updated independently:

```js
setUser({
    settings: {
        theme: 'light'
    }
})
```

Array elements can also be updated by their index:

```js
setUser({
    scores: {
        1: 25
    }
})
```

The original structure is preserved during these updates.

## Functional updates

Individual properties also support functional updates, just like `useState`.

The updater receives the previous value and returns the next value.

```js
setUser({
    name: name => `${name} Doe`,

    settings: {
        theme: theme =>
            theme === 'dark' ? 'light' : 'dark',

        notifications: enabled => !enabled
    }
})
```

This is particularly useful when the next value depends on its current value.

## Reactive attributes

ZikoJS also supports state getters in reactive attributes and properties.

This allows you to bind state directly to DOM attributes such as `checked`, `disabled`, and other supported attributes or properties.

```js
import { tags } from 'ziko/dom'
import { useReactive } from 'ziko/hooks'

const { div, input, label, button } = tags

const [form, setForm] = useReactive({
    accepted: false,
    disabled: true
})

const checkbox = input({
    type: 'checkbox',
    checked: form.accepted
})

const submitButton = button('Submit', {
    disabled: form.disabled
})

checkbox.on('change', event => {
    const accepted = event.target.checked

    setForm({
        accepted,
        disabled: !accepted
    })
})

export default () => div(
    label(
        checkbox,
        ' I accept the terms'
    ),
    submitButton
)
```

When the state changes, ZikoJS updates the corresponding reactive attribute or property.

## Subscribing to changes

Every property getter exposes the same subscription API as `useState`.

Use `_subscribe()` to listen for changes to an individual property:

```js
const [profile, setProfile] = useReactive({
    name: 'Zakaria'
})

const unsubscribe = profile.name()._subscribe(value => {
    console.log('Name changed:', value)
})

setProfile({
    name: 'John'
})

// Stop listening
unsubscribe()
```

The callback receives the updated value whenever the state changes.

## Signature

```ts
export declare function useReactive<T extends object>(
    initialObject: T
): [
    getters: ReactiveGetters<T>,
    setter: (updates: DeepPartial<T>) => void
]
```

## Parameters

| Parameter | Description |
| --- | --- |
| `initialObject` | The initial object whose properties will become reactive states. |

## Returns

`useReactive` returns a tuple containing:

- **Getters**: An object preserving the nested structure of the initial object. Each leaf value is a `StateGetter`.
- **Setter**: A function accepting partial updates to the reactive structure.

## API behavior

| Behavior | Description |
| --- | --- |
| Recursive conversion | Nested object properties and array elements become individual states. |
| Structure preservation | The original object and array structure is retained. |
| Partial updates | Only specified properties are updated. |
| Nested updates | Nested properties can be updated independently. |
| Array updates | Existing array elements can be updated by index. |
| Functional updates | Individual properties accept updater functions. |
| Undefined values | Properties with `undefined` update values are ignored. |
| Unknown properties | Properties not present in the original structure are ignored. |
| Reactive rendering | State getters can be passed directly to ZikoJS tags. |
| Reactive attributes | State getters can be used with supported reactive attributes and properties. |
| Subscriptions | Individual getters expose the `useState` subscription API. |

**Note:** `useReactive` preserves the initial structure. It does not dynamically add or remove object properties or array elements. For dynamic collections, use `useState` to manage the collection itself.

## Relationship with `useState`

`useReactive` builds on top of `useState` and `mapfun`.

While `useState` creates a state for a single value, `useReactive` recursively applies state creation to the leaves of an object or array.

Conceptually:

```js
useState(value)
```

creates one state, whereas:

```js
useReactive({
    name: 'Zakaria',
    settings: {
        theme: 'dark'
    }
})
```

creates a nested structure of independent states.

This makes `useReactive` useful for managing related application state while taking advantage of ZikoJS's direct DOM reactivity.