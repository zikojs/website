---
title: Concepts | Framework Interoperability
description: Discover how ZikoJS integrates with different JavaScript UI frameworks, enabling cross-framework compatibility, component reuse, and ecosystem interoperability.
sidebar:
    label: Framework Interoperability
---

# Framework Interoperability

**Framework Interoperability** is the ability of different frameworks and libraries to coexist, communicate, and exchange functionality within the same application.

The JavaScript ecosystem contains many UI frameworks, each with its own rendering model, component conventions, and reactive mechanisms.

ZikoJS adopts an interoperability-oriented approach, providing integrations and adapters that make it possible to use ZikoJS alongside other technologies rather than requiring developers to choose a single framework.

## The Core Idea

Traditional application architectures often organize their code around a single UI framework.

However, different frameworks offer different capabilities, and developers may want to combine existing libraries, reuse components, or integrate tools built for other environments.

Framework interoperability addresses this challenge by establishing bridges between different programming models.

For example, an application can use:

- ZikoJS for direct DOM-oriented UI construction.
- React or Preact for existing component libraries.
- Solid or Vue for their respective reactive systems.
- Astro for content-oriented application architecture.
- UFBR for framework-independent file-based routing.

The objective is to make these technologies work together where their rendering and lifecycle models permit it.

## ZikoJS and Framework Integrations

ZikoJS provides integrations with several frontend technologies.

These integrations take different forms depending on the framework and the intended use case.

Examples include:

- **React and Preact:** Integrating ZikoJS functionality into component-based applications.
- **Solid and Vue:** Bridging ZikoJS with other reactive UI environments.
- **Svelte:** Integrating ZikoJS functionality into Svelte applications.
- **Mithril and CrankJS:** Providing compatibility with alternative component architectures.
- **VanJS:** Reusing VanJS libraries and integrating their DOM-oriented programming model.
- **Astro:** Integrating ZikoJS into Astro applications and content-driven websites.

Not all integrations work through the same mechanism. Some use adapters, while others provide wrappers, renderers, or compilation tools.

## Cross-Framework Component Reuse

One of the important benefits of interoperability is the possibility of reusing existing functionality across different frameworks.

Instead of rewriting an entire library for every framework, adapters can translate between component interfaces and rendering conventions.

This can reduce duplication and make existing ecosystem resources more accessible.

For example, ZikoJS can act as an integration layer for libraries originally designed around other DOM-oriented UI approaches.

## Universal File-Based Routing

An example of this interoperability philosophy is **UFBR (Universal File-Based Router)**.

UFBR provides a shared file-based routing engine with framework-specific adapters.

It supports integrations with:

- ZikoJS
- React
- Preact
- Solid
- Vue
- Svelte
- VanJS
- Mithril

Rather than implementing an entirely separate routing system for every framework, UFBR provides a common routing foundation with framework-specific rendering integrations.

This demonstrates how functionality can be shared across otherwise independent UI ecosystems.

## Interoperability Beyond UI Frameworks

Framework interoperability is not limited to component frameworks.

ZikoJS also explores integrations with other JavaScript technologies, including:

- **p5.js:** Declarative interfaces for creative coding and generative graphics.
- **Three.js:** Declarative approaches to 3D scene construction.
- **MDX:** Integrating interactive UI elements into Markdown-based content.
- **Astro:** Building interactive content-driven applications.
- **Wails:** Developing cross-platform desktop applications using Go and web technologies.

These integrations extend ZikoJS beyond conventional frontend development.

## Why Framework Interoperability?

An interoperability-oriented architecture offers several advantages:

- **Code reuse:** Reuse existing libraries instead of rewriting them.
- **Flexibility:** Combine technologies according to their strengths.
- **Gradual adoption:** Introduce ZikoJS into existing applications without necessarily replacing their current framework.
- **Ecosystem integration:** Make functionality available across different development environments.
- **Reduced duplication:** Share common infrastructure through adapters and integration layers.

## Conclusion

Framework interoperability is an important architectural direction in the ZikoJS ecosystem.

Rather than treating other frameworks as competing or isolated environments, ZikoJS provides ways to connect different technologies through adapters, wrappers, and shared infrastructure.

**The goal is not to replace every framework, but to make different frameworks and libraries work together.**