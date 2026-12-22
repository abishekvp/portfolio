<template>
  <section id="projects" class="section projects">
    <div class="container">
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title="Featured"
        accent="projects"
        subtitle="Live platforms and open-source software built for scale and automation"
      />

      <ol class="project-list">
        <li
          v-for="(project, i) in projects"
          :key="project.id"
          class="project-row"
          data-reveal
          :style="{ '--reveal-delay': `${(i % 3) * 60}ms` }"
        >
          <span class="project-index mono" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>

          <div class="project-body">
            <div class="project-top">
              <h3 class="project-title">{{ project.title }}</h3>
              <span :class="['status', project.isLive ? 'status--live' : 'status--academic']">
                {{ project.badge }}
              </span>
            </div>

            <p class="project-desc">{{ project.description }}</p>

            <ul class="project-tags" aria-label="Technologies">
              <li v-for="tag in project.tech" :key="tag" class="tag">{{ tag }}</li>
            </ul>
          </div>

          <div class="project-links">
            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link mono"
            >
              <span>{{ link.label }}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { projects } from '../data/content';

export default {
  name: 'ProjectsSection',
  components: { SectionHeading },
  data() {
    return { projects };
  },
};
</script>

<style scoped>
.project-list {
  border-top: 1px solid var(--line-2);
}

.project-row {
  display: grid;
  grid-template-columns: 3.5rem minmax(0, 1fr) auto;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: start;
  padding: clamp(1.75rem, 3.5vw, 2.5rem) 1rem;
  margin-inline: -1rem;
  border-bottom: 1px solid var(--line);
  border-radius: var(--radius-xs);
  transition: background-color var(--transition-base);
}

.project-row:hover {
  background: var(--accent-soft);
}

.project-index {
  font-size: 0.64rem;
  letter-spacing: 0.1em;
  color: var(--muted);
  padding-top: 0.55rem;
}

.project-body {
  min-width: 0;
}

.project-top {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.6rem;
}

.project-title {
  font-size: clamp(1.4rem, 2.6vw, 1.9rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  transition: color var(--transition-fast);
}

.project-row:hover .project-title {
  color: var(--accent);
}

.project-desc {
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--muted);
  max-width: 62ch;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.9rem;
}

.project-links {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.45rem;
  padding-top: 0.2rem;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.64rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-2);
  text-decoration: none;
  border-bottom: 1px solid var(--line-2);
  padding-bottom: 0.15rem;
  white-space: nowrap;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.project-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 820px) {
  .project-row {
    grid-template-columns: 2.25rem minmax(0, 1fr);
    gap: 0.5rem 1rem;
  }

  .project-links {
    grid-column: 2;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 0.9rem;
    padding-top: 0.35rem;
  }
}

@media (max-width: 520px) {
  .project-row {
    grid-template-columns: 1fr;
    margin-inline: 0;
    padding-inline: 0;
    gap: 0.5rem;
  }

  .project-index {
    display: none;
  }

  .project-links {
    grid-column: 1;
  }
}
</style>
