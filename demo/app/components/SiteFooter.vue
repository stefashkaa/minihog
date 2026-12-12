<template>
  <footer class="site-footer">
    <div class="container">
      <div>
        <SiteWordmark />
        <p>MiniHog is an independent project, unaffiliated with PostHog.</p>
      </div>
      <nav aria-label="Footer">
        <NuxtLink to="/docs">Docs</NuxtLink>
        <NuxtLink to="/playground">Playground</NuxtLink>
        <NuxtLink to="/#comparison">Benchmarks</NuxtLink>
        <a href="https://github.com/stefashkaa/minihog/blob/main/LICENSE">MIT license</a>
        <a href="https://github.com/stefashkaa/minihog">GitHub <SiteIcon name="external" width="13" height="13" /></a>
      </nav>
    </div>
  </footer>
</template>
<style scoped>
.site-footer {
  border-top: 1px solid var(--line);
}
.container,
nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem 1.8rem;
}
.container {
  justify-content: space-between;
  padding-block: 42px;
}
p {
  margin: 6px 0 0;
  font-size: 0.81rem;
}
nav {
  font-size: 0.88rem;
  color: var(--muted);
}
a:hover {
  color: var(--gold);
}
svg {
  vertical-align: -1px;
}
</style>
