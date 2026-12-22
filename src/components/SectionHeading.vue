<template>
  <header class="section-heading" data-reveal>
    <div class="heading-meta">
      <span class="heading-index mono">{{ index }}</span>
      <span class="heading-line" aria-hidden="true"></span>
      <span class="heading-eyebrow mono">{{ eyebrow }}</span>
    </div>

    <div class="heading-body">
      <h2 class="heading-title">
        {{ title }}<template v-if="accent">{{ ' ' }}</template><em v-if="accent">{{ accent }}</em>
      </h2>
      <p v-if="subtitle" class="heading-lede">{{ subtitle }}</p>
    </div>
  </header>
</template>

<script>
export default {
  name: 'SectionHeading',
  props: {
    index: { type: String, default: '' },
    eyebrow: { type: String, default: '' },
    title: { type: String, default: '' },
    accent: { type: String, default: '' },
    subtitle: { type: String, default: '' },
  },
};
</script>

<style scoped>
.section-heading {
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.heading-meta {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
}

.heading-index {
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  color: var(--accent);
}

.heading-line {
  width: 42px;
  height: 1px;
  background: var(--line-2);
  flex-shrink: 0;
}

.heading-eyebrow {
  font-size: 0.64rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.heading-body {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: end;
  gap: clamp(1rem, 4vw, 3.5rem);
  padding-top: clamp(1.25rem, 2.5vw, 1.9rem);
}

.heading-title {
  font-size: clamp(2.1rem, 4.2vw, 3.4rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.heading-title em {
  color: var(--accent);
  font-style: italic;
  font-weight: 300;
}

.heading-lede {
  max-width: 44ch;
  font-size: 0.94rem;
  line-height: 1.7;
  color: var(--muted);
  padding-bottom: 0.35rem;
}

@media (max-width: 860px) {
  .heading-body {
    grid-template-columns: 1fr;
    align-items: start;
    gap: 0.9rem;
  }

  .heading-lede {
    max-width: 56ch;
    padding-bottom: 0;
  }
}
</style>
