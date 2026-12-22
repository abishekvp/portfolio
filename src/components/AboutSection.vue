<template>
  <section id="about" class="section about">
    <div class="container">
      <SectionHeading
        index="01"
        eyebrow="Profile"
        title="About"
        accent="me"
        subtitle="Backend and security engineering at the intersection of identity and infrastructure"
      />

      <div class="about-grid">
        <div class="about-bio" data-reveal>
          <p class="bio-role mono">{{ about.roleBadge }}</p>
          <h3 class="bio-heading">{{ about.heading }}</h3>

          <div class="bio-text">
            <p
              v-for="(paragraph, index) in about.paragraphs"
              :key="index"
              :class="{ 'bio-dropcap': index === 0 }"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <aside class="about-side">
          <div class="side-block" data-reveal>
            <h4 class="side-title mono">At a glance</h4>
            <dl class="facts">
              <div v-for="fact in about.facts" :key="fact.label" class="fact-row">
                <dt class="mono">{{ fact.label }}</dt>
                <dd>{{ fact.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="side-block" data-reveal>
            <h4 class="side-title mono">Toolkit</h4>
            <div class="toolkit">
              <div v-for="group in about.toolkit" :key="group.label" class="toolkit-group">
                <span class="toolkit-label mono">{{ group.label }}</span>
                <ul class="toolkit-items">
                  <li v-for="item in group.items" :key="item" class="tag">{{ item }}</li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { about } from '../data/content';

export default {
  name: 'AboutSection',
  components: { SectionHeading },
  data() {
    return { about };
  },
};
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.72fr);
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

/* ------------------------------------------------------------------ Bio -- */

.bio-role {
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.bio-heading {
  font-size: clamp(1.5rem, 2.6vw, 2.05rem);
  line-height: 1.22;
  letter-spacing: -0.02em;
  margin-bottom: clamp(1.5rem, 3vw, 2rem);
  max-width: 26ch;
}

.bio-text p {
  font-size: 1.01rem;
  line-height: 1.82;
  color: var(--ink-2);
  max-width: 62ch;
}

.bio-text p + p {
  margin-top: 1.15rem;
}

.bio-dropcap::first-letter {
  float: left;
  font-family: var(--font-display);
  font-size: 3.6em;
  line-height: 0.76;
  padding: 0.08em 0.12em 0 0;
  color: var(--accent);
  font-weight: 400;
}

/* ----------------------------------------------------------------- Side -- */

.about-side {
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 2.75rem);
  padding-left: clamp(0rem, 2vw, 2rem);
  border-left: 1px solid var(--line);
}

.side-title {
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: 0.35rem;
}

.fact-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding-block: 0.85rem;
  border-bottom: 1px solid var(--line);
}

.fact-row:last-child {
  border-bottom: 0;
}

.fact-row dt {
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.fact-row dd {
  font-family: var(--font-display);
  font-size: 1rem;
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.toolkit {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 0.85rem;
}

.toolkit-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.toolkit-label {
  font-size: 0.56rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

.toolkit-items {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 960px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2.75rem;
  }

  .about-side {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.5rem;
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--line);
    padding-top: 2rem;
  }
}

@media (max-width: 620px) {
  .about-side {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .bio-heading {
    max-width: none;
  }
}
</style>
