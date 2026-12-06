---
title: Concepts | File-Based Routing
description: Understand file-based routing in ZikoJS and how filesystem structure can define application routes automatically.
sidebar:
    label: File-Based Routing
---

# File-Based Routing

**File-Based Routing** is a routing approach in which application routes are automatically derived from the filesystem structure.

Instead of manually declaring each route in a routing configuration, developers organize their application pages into files and directories. The router interprets this structure and maps it to corresponding URL paths.

ZikoJS embraces this approach to simplify route management and provide a more intuitive way to organize application navigation.

## The Core Idea

In traditional routing systems, routes are typically defined explicitly:

```js
const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/contact', component: Contact }
];
```

With file-based routing, the filesystem becomes the source of truth for route definitions.

For example, consider the following structure:

```text
src/
└── pages/
    ├── index.js
    ├── about.js
    └── contact.js
```

The router automatically derives the following routes:

| File | Route |
|---|---|
| `index.js` | `/` |
| `about.js` | `/about` |
| `contact.js` | `/contact` |

This eliminates the need to maintain a separate route configuration manually.

## Nested Routes

Directories can represent nested URL segments.

```text
src/
└── pages/
    ├── index.js
    ├── about.js
    └── blog/
        ├── index.js
        ├── posts.js
        └── authors.js
```

This structure can generate routes such as:

- `/`
- `/about`
- `/blog`
- `/blog/posts`
- `/blog/authors`

## File-Based Routing in ZikoJS

ZikoJS provides file-based routing capabilities through its routing ecosystem.

The general idea is to discover page modules from the filesystem and use them to construct the application's routing structure.

For example, with Vite's `import.meta.glob`:

```js
const pages = import.meta.glob('./pages/**/*.js');

const router = createFileBasedRouter({
    pages
});
```

The router uses the discovered page modules to resolve application routes.

## Universal File-Based Router (UFBR)

The file-based routing approach in the ZikoJS ecosystem is also developed through **UFBR (Universal File-Based Router)**.

UFBR extends file-based routing beyond a single UI framework by providing a shared routing engine and adapters for multiple frameworks.

It supports integrations with:

- ZikoJS
- React
- Preact
- SolidJS
- Vue
- Svelte
- VanJS
- Mithril

This makes it possible to adopt a consistent file-based routing convention across different frontend technologies.

## Why File-Based Routing?

File-based routing offers several advantages:

- **Convention over configuration:** Routes are derived from filesystem conventions.
- **Organization:** Application pages follow a predictable directory structure.
- **Scalability:** Adding pages does not require manually maintaining a central route configuration.
- **Maintainability:** The filesystem provides a clear overview of the application's navigation structure.
- **Framework interoperability:** Through UFBR, the same routing concept can be used across multiple UI frameworks.

## Further Reading

- [UFBR Documentation](https://github.com/zikojs/ufbr)
<!-- - [ZikoJS Documentation](https://zikojs.dev/) -->