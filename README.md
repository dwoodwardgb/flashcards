Astro + Drizzle, SSR MPA Nodejs template.

# Optimizing
If SSR performance/throughput is critical, consider the following:
- Rolling your own auth for a single db query (right now it's two with better auth)
- Swapping out React for Solid
- Moving to bun (you'll have to hand roll an adapter and logger, but it will be extremely thin)

# Database stuff

- To generate types from existing db, use generate
