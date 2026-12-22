<template>
  <section id="education" class="section education">
    <div class="container">
      <SectionHeading
        index="05"
        eyebrow="Education"
        title="Academic"
        accent="foundation"
        subtitle="Computer Science & Engineering at Rajalakshmi Institute of Technology"
      />

      <div class="edu-list">
        <article v-for="deg in education" :key="deg.institution" class="edu-row" data-reveal>
          <div class="edu-main">
            <p class="edu-degree mono">{{ deg.degree }}</p>
            <h3 class="edu-title">{{ deg.field }}</h3>
            <p class="edu-inst">{{ deg.institution }}</p>
            <p v-if="deg.description" class="edu-desc">{{ deg.description }}</p>
          </div>

          <dl class="edu-facts">
            <div class="edu-fact">
              <dt class="mono">Period</dt>
              <dd>{{ deg.period }}</dd>
            </div>
            <div class="edu-fact">
              <dt class="mono">Location</dt>
              <dd>{{ deg.location }}</dd>
            </div>
            <div class="edu-fact">
              <dt class="mono">Result</dt>
              <dd>{{ deg.grade }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { education } from '../data/content';

export default {
  name: 'EducationSection',
  components: { SectionHeading },
  data() {
    return { education };
  },
};
</script>

<style scoped>
.edu-list {
  border-top: 1px solid var(--line-2);
}

.edu-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 300px);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
  padding: clamp(2rem, 4vw, 2.75rem) 0;
  border-bottom: 1px solid var(--line);
}

.edu-degree {
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.6rem;
}

.edu-title {
  font-size: clamp(1.6rem, 3.2vw, 2.3rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.edu-inst {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.1rem;
  color: var(--ink-2);
  margin-top: 0.45rem;
}

.edu-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--muted);
  margin-top: 0.8rem;
  max-width: 54ch;
}

.edu-facts {
  display: flex;
  flex-direction: column;
}

.edu-fact {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--line);
}

.edu-fact:first-child {
  padding-top: 0;
}

.edu-fact:last-child {
  border-bottom: 0;
}

.edu-fact dt {
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.edu-fact dd {
  font-family: var(--font-display);
  font-size: 0.98rem;
  text-align: right;
  color: var(--ink);
}

@media (max-width: 760px) {
  .edu-row {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
