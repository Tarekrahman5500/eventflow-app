---
name: graphify
description: Build and query a knowledge graph of the codebase.
---
# graphify

This project has a knowledge graph at `graphify-out/`.

## Commands
- `/graphify [path]` — build/update the graph
- `graphify query "<question>"` — BFS traversal (broad context)
- `graphify path "<A>" "<B>"` — shortest path between concepts
- `graphify explain "<concept>"` — explain a node

## Rules
- Always check `graphify-out/graph.json` before answering codebase questions.
- Run `graphify update .` after modifying code to keep the graph current.
- Edge confidence: EXTRACTED = explicit, INFERRED = reasoned, AMBIGUOUS = uncertain.
