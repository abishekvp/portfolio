<template>
  <section id="experience" class="section section--tint experience">
    <div class="container">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Work"
        accent="experience"
        subtitle="Enterprise security software, public DevOps plugins, and production web engineering"
      />

      <article class="featured" data-reveal>
        <aside class="featured-aside">
          <span class="status status--live">Current role</span>
          <p class="featured-period">{{ featuredJob.period }}</p>
          <p v-if="featuredJob.location" class="meta-line mono">{{ featuredJob.location }}</p>
          <p v-if="featuredJob.employmentType" class="meta-line mono">{{ featuredJob.employmentType }}</p>
        </aside>

        <div class="featured-main">
          <header class="role-head">
            <h3 class="role-title">{{ featuredJob.title }}</h3>
            <p class="role-company-line">
              <a
                v-if="featuredJob.companyUrl"
                :href="featuredJob.companyUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="role-company"
              >
                {{ featuredJob.company }}
                <span aria-hidden="true">↗</span>
              </a>
              <span v-else class="role-company">{{ featuredJob.company }}</span>
            </p>
          </header>

          <p class="role-desc">{{ featuredJob.description }}</p>

          <ul class="achievements">
            <li v-for="(achievement, i) in featuredJob.achievements" :key="i" class="achievement">
              <span class="achievement-index mono" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ achievement }}</span>
            </li>
          </ul>

          <div class="plugins">
            <div class="plugins-head">
              <h4 class="plugins-title mono">Public DevOps plugins</h4>
              <span class="plugins-total mono">3,900+ public downloads</span>
            </div>

            <div class="plugins-scroll" role="region" aria-label="Public DevOps plugins" tabindex="0">
              <table class="plugins-table">
                <caption class="sr-only">
                  Public DevOps plugins, supported languages, registry platforms and download counts
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Plugin</th>
                    <th scope="col">Language</th>
                    <th scope="col">Platform</th>
                    <th scope="col" class="align-right">Downloads</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="plug in featuredJob.plugins" :key="plug.name">
                    <td class="plugin-name">{{ plug.name }}</td>
                    <td><span class="tag">{{ plug.language }}</span></td>
                    <td>
                      <a
                        v-if="plug.url"
                        :href="plug.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="registry-link"
                      >
                        {{ plug.platform }} <span aria-hidden="true">↗</span>
                      </a>
                      <span v-else class="text-muted">{{ plug.platform }}</span>
                    </td>
                    <td class="align-right mono">{{ plug.downloads }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </article>

      <div class="prior">
        <div class="prior-head" data-reveal>
          <h3 class="prior-title">Earlier roles</h3>
          <span class="mono prior-span">2021 — 2024</span>
        </div>

        <div class="prior-list">
          <article v-for="job in priorJobs" :key="job.company" class="prior-row" data-reveal>
            <div class="prior-years mono">{{ job.period }}</div>

            <div class="prior-body">
              <h4 class="prior-job">
                {{ job.title }}
                <span class="prior-sep" aria-hidden="true">·</span>
                <a
                  v-if="job.companyUrl"
                  :href="job.companyUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="prior-company"
                >
                  {{ job.company }} <span aria-hidden="true">↗</span>
                </a>
                <span v-else class="prior-company">{{ job.company }}</span>
              </h4>

              <p class="prior-meta mono">
                <span v-if="job.employmentType">{{ job.employmentType }}</span>
                <span v-if="job.employmentType && job.location" aria-hidden="true">/</span>
                <span v-if="job.location">{{ job.location }}</span>
              </p>

              <p v-if="job.description" class="prior-desc">{{ job.description }}</p>

              <ul class="prior-achievements">
                <li v-for="(achievement, i) in job.achievements" :key="i">{{ achievement }}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { experience } from '../data/content';

export default {
  name: 'ExperienceSection',
  components: { SectionHeading },
  computed: {
    featuredJob() {
      return experience.jobs[0];
    },
    priorJobs() {
      return experience.jobs.slice(1);
    },
  },
};
</script>

<style scoped>
/* --------------------------------------------------------------- Featured -- */

.featured {
  display: grid;
  grid-template-columns: minmax(0, 190px) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  padding-bottom: clamp(3rem, 6vw, 4.5rem);
}

.featured-aside {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  position: sticky;
  top: calc(var(--header-h) + 2rem);
  align-self: start;
}

.featured-period {
  font-family: var(--font-display);
  font-size: 1.15rem;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin-top: 0.35rem;
}

.meta-line {
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.featured-main {
  min-width: 0;
}

.role-head {
  margin-bottom: 1.1rem;
}

.role-title {
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.role-company-line {
  margin-top: 0.5rem;
}

.role-company {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.15rem;
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-fast);
}

a.role-company:hover {
  border-bottom-color: var(--accent);
}

.role-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--muted);
  padding-bottom: 1.5rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid var(--line);
}

/* ----------------------------------------------------------- Achievements -- */

.achievements {
  display: flex;
  flex-direction: column;
}

.achievement {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.95rem 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--ink-2);
}

.achievement-index {
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  color: var(--accent);
  padding-top: 0.35rem;
}

/* ---------------------------------------------------------------- Plugins -- */

.plugins {
  margin-top: clamp(2rem, 4vw, 2.75rem);
}

.plugins-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--line-2);
}

.plugins-title {
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}

.plugins-total {
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  color: var(--brass);
}

.plugins-scroll {
  overflow-x: auto;
  overscroll-behavior-x: contain;
}

.plugins-scroll:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.plugins-table {
  width: 100%;
  min-width: 480px;
  border-collapse: collapse;
  font-size: 0.82rem;
}

.plugins-table th {
  padding: 0.7rem 0.75rem 0.6rem 0;
  text-align: left;
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  border-bottom: 1px solid var(--line);
}

.plugins-table td {
  padding: 0.7rem 0.75rem 0.7rem 0;
  border-bottom: 1px solid var(--line);
  color: var(--ink-2);
  vertical-align: middle;
}

.plugins-table tr:last-child td {
  border-bottom: 0;
}

.plugins-table tbody tr {
  transition: background-color var(--transition-fast);
}

.plugins-table tbody tr:hover {
  background: var(--accent-soft);
}

.plugin-name {
  font-weight: 500;
  color: var(--ink);
}

.align-right {
  text-align: right;
  padding-right: 0 !important;
}

.plugins-table .tag {
  padding: 0.18rem 0.4rem;
  font-size: 0.6rem;
}

.registry-link {
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-fast);
}

.registry-link:hover {
  border-bottom-color: var(--accent);
}

/* ------------------------------------------------------------------ Prior -- */

.prior-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--line-2);
}

.prior-title {
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  letter-spacing: -0.02em;
}

.prior-span {
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.prior-row {
  display: grid;
  grid-template-columns: minmax(0, 190px) minmax(0, 1fr);
  gap: clamp(1rem, 5vw, 4.5rem);
  padding: clamp(1.5rem, 3vw, 2.25rem) 0;
  border-bottom: 1px solid var(--line);
  transition: background-color var(--transition-fast);
}

.prior-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.prior-years {
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  line-height: 1.6;
  color: var(--muted);
  padding-top: 0.4rem;
}

.prior-job {
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  line-height: 1.25;
  letter-spacing: -0.015em;
}

.prior-sep {
  color: var(--muted);
  margin-inline: 0.15rem;
}

.prior-company {
  color: var(--accent);
  text-decoration: none;
  font-style: italic;
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-fast);
}

a.prior-company:hover {
  border-bottom-color: var(--accent);
}

.prior-meta {
  display: flex;
  gap: 0.5rem;
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-top: 0.45rem;
}

.prior-desc {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--muted);
  margin-top: 0.6rem;
}

.prior-achievements {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-top: 0.85rem;
}

.prior-achievements li {
  position: relative;
  padding-left: 1.1rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--ink-2);
}

.prior-achievements li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 6px;
  height: 1px;
  background: var(--accent);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 900px) {
  .featured {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .featured-aside {
    position: static;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--line);
  }

  .featured-period {
    font-size: 1rem;
    margin-top: 0;
  }
}

@media (max-width: 720px) {
  .prior-row {
    grid-template-columns: 1fr;
    gap: 0.6rem;
  }

  .prior-years {
    padding-top: 0;
  }

  .plugins-table {
    min-width: 440px;
  }
}
</style>
