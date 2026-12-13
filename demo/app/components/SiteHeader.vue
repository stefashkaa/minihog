<template>
  <header class="site-header">
    <div class="container header-inner">
      <SiteWordmark />
      <nav aria-label="Main navigation">
        <NuxtLink to="/"><span>Overview</span></NuxtLink>
        <NuxtLink to="/docs"><span>Docs</span></NuxtLink>
        <NuxtLink to="/playground"><span>Playground</span></NuxtLink>
      </nav>
      <div class="tools">
        <DocsChatButton primary />
        <a
          class="github"
          href="https://github.com/stefashkaa/minihog"
          aria-label="GitHub repository"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiteIcon name="github" /><span>GitHub</span><SiteIcon name="external" width="14" height="14" />
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
  background: linear-gradient(#09070599, transparent);
  border-bottom: 1px solid #e8bf7924;
}
.header-inner {
  height: var(--header-height);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}
nav {
  display: flex;
  gap: clamp(28px, 3.5vw, 64px);
  height: 100%;
}
nav a,
.github {
  display: inline-flex;
  align-items: center;
  position: relative;
  color: #dad4cc;
  font-size: 0.96rem;
  font-weight: 520;
  transition:
    color 180ms,
    border-color 180ms;
}
nav a:hover,
nav .router-link-active,
.github:hover {
  color: var(--gold);
}
/* The link spans the full header height. Keep its outline clear of the viewport edge and active marker. */
nav a:focus-visible {
  outline: none;
}
nav a:focus-visible span {
  outline: 2px solid var(--gold);
  outline-offset: 4px;
}
nav a::before,
nav a::after {
  content: '';
  position: absolute;
  opacity: 0;
  transition:
    opacity 200ms ease-out,
    transform 320ms cubic-bezier(0.22, 0.8, 0.22, 1);
}
nav a::before {
  bottom: -1px;
  height: 1px;
  left: -10%;
  right: -10%;
  transform: scaleX(0);
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}
nav a::after {
  width: 7px;
  height: 7px;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg) scale(0);
  box-shadow: 0 0 10px #ffa13477;
  background: var(--gold);
}
nav .router-link-active::before {
  opacity: 1;
  transform: scaleX(1);
}
nav .router-link-active::after {
  opacity: 1;
  transform: translateX(-50%) rotate(45deg) scale(1);
  transition-delay: 60ms;
}
.tools {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 12px;
}
.tools .ask-eye,
.github {
  gap: 10px;
  border: 1px solid #d2b18057;
  padding: 9px 17px;
  border-radius: 5px;
  background: #110f0c66;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text);
}
.tools .ask-eye {
  gap: 7px;
  padding-inline: 13px;
  border-color: #edc17b66;
  background: #edc17b0d;
  color: var(--gold);
}
.tools .ask-eye:hover {
  border-color: var(--gold);
  background: #edc17b1c;
}
.github:hover {
  border-color: var(--gold);
}
.github svg:last-child {
  color: var(--gold);
}
@media (max-width: 1030px) {
  .github span,
  .github svg:last-child {
    display: none;
  }
  .github {
    padding: 10px 6px;
    margin-right: -6px;
    border: 0;
    background: none;
  }
}
@media (max-width: 760px) {
  .header-inner {
    display: flex;
    justify-content: space-between;
    gap: clamp(9px, 4vw, 18px);
  }
  nav {
    margin-left: auto;
    gap: clamp(14px, 4.5vw, 24px);
  }
  nav a {
    font-size: 0.82rem;
  }
  nav a:first-child {
    display: none;
  }
  .tools .ask-eye {
    padding: 6px 10px;
    font-size: 0.82rem;
  }
}
@media (max-width: 520px) {
  .tools .ask-eye :deep(.label) {
    display: none;
  }
  .tools .ask-eye {
    padding: 7px;
  }
  .tools {
    gap: 8px;
  }
}
@media (max-width: 400px) {
  .header-inner,
  nav {
    gap: 9px;
  }
}
@media (max-width: 352px) {
  .header-inner .wordmark {
    font-size: 0.92rem;
    gap: 4px;
  }
  .header-inner :deep(.wordmark img) {
    width: 21px;
  }
  nav a {
    font-size: 0.75rem;
  }
}
</style>
