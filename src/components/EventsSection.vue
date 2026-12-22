<template>
  <section id="talks" class="section section--tint talks">
    <div class="container">
      <SectionHeading
        index="04"
        eyebrow="Talks & community"
        title="Talks &"
        accent="community"
        subtitle="Guest lectures, hackathon juries and engineering community mentorship"
      />

      <div class="talk-list">
        <article
          v-for="(ev, i) in events"
          :key="ev.title"
          class="talk-row"
          :class="{ 'has-media': ev.images.length }"
          data-reveal
          :style="{ '--reveal-delay': `${(i % 2) * 60}ms` }"
        >
          <div class="talk-meta">
            <span class="talk-date mono">{{ ev.date }}</span>
            <span v-if="ev.highlight" class="talk-highlight mono">{{ ev.highlight }}</span>
            <span class="talk-role mono">{{ ev.role }}</span>
          </div>

          <div class="talk-body">
            <h3 class="talk-title">{{ ev.title }}</h3>
            <p v-if="ev.venue" class="talk-venue">
              {{ [ev.venue, ev.place].filter(Boolean).join(', ') }}
            </p>
            <p v-if="ev.host" class="talk-host">{{ ev.host }}</p>
            <p v-if="ev.description" class="talk-desc">{{ ev.description }}</p>
            <a
              v-if="ev.link"
              :href="ev.link"
              target="_blank"
              rel="noopener noreferrer"
              class="talk-link mono"
            >
              LinkedIn post <span aria-hidden="true">↗</span>
            </a>
          </div>

          <button
            v-if="ev.images.length"
            type="button"
            class="talk-media"
            :aria-label="`View photo from ${ev.title}`"
            @click="open(ev, 0, $event)"
          >
            <img
              :src="ev.images[0]"
              :alt="`${ev.role} — ${ev.title}, ${ev.venue}`"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            />
            <span class="talk-media-label mono">View photo</span>
          </button>
        </article>
      </div>
    </div>

    <div
      v-if="viewer"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Event photo viewer"
      @click.self="close"
    >
      <button ref="lightboxClose" type="button" class="lightbox-close" aria-label="Close photo viewer" @click="close">
        &times;
      </button>
      <img
        :src="viewer.ev.images[viewer.index]"
        :alt="`${viewer.ev.title} — photo ${viewer.index + 1}`"
      />
      <div v-if="viewer.ev.images.length > 1" class="lightbox-nav">
        <button type="button" @click="step(-1)">‹ Prev</button>
        <span class="mono" aria-live="polite">{{ viewer.index + 1 }} / {{ viewer.ev.images.length }}</span>
        <button type="button" @click="step(1)">Next ›</button>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { events } from '../data/content';

export default {
  name: 'EventsSection',
  components: { SectionHeading },
  data() {
    return { events, viewer: null, lastTrigger: null };
  },
  mounted() {
    window.addEventListener('keydown', this.onKey);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey);
  },
  methods: {
    open(ev, index, event) {
      this.lastTrigger = event?.currentTarget || null;
      this.viewer = { ev, index };
      this.$nextTick(() => this.$refs.lightboxClose?.focus());
    },
    close() {
      this.viewer = null;
      const trigger = this.lastTrigger;
      this.lastTrigger = null;
      if (trigger && document.contains(trigger)) {
        this.$nextTick(() => trigger.focus());
      }
    },
    step(dir) {
      const total = this.viewer.ev.images.length;
      this.viewer.index = (this.viewer.index + dir + total) % total;
    },
    onKey(event) {
      if (!this.viewer) return;
      if (event.key === 'Escape') this.close();
      if (event.key === 'ArrowRight') this.step(1);
      if (event.key === 'ArrowLeft') this.step(-1);
    },
  },
};
</script>

<style scoped>
.talk-list {
  border-top: 1px solid var(--line-2);
}

.talk-row {
  display: grid;
  grid-template-columns: minmax(0, 150px) minmax(0, 1fr);
  gap: clamp(1rem, 4vw, 3.5rem);
  align-items: start;
  padding: clamp(1.75rem, 3.5vw, 2.5rem) 0;
  border-bottom: 1px solid var(--line);
}

.talk-row.has-media {
  grid-template-columns: minmax(0, 150px) minmax(0, 1fr) minmax(0, 240px);
  align-items: center;
}

.talk-meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-top: 0.2rem;
}

.talk-date {
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  color: var(--ink);
}

.talk-highlight {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 0.18rem 0.45rem;
  font-size: 0.56rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid var(--accent);
  border-radius: var(--radius-xs);
}

.talk-role {
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}

.talk-body {
  min-width: 0;
}

.talk-title {
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  line-height: 1.24;
  letter-spacing: -0.015em;
  max-width: 40ch;
}

.talk-venue {
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--muted);
  margin-top: 0.5rem;
}

.talk-host {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 0.88rem;
  color: var(--ink-2);
  margin-top: 0.15rem;
}

.talk-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--ink-2);
  margin-top: 0.65rem;
  max-width: 62ch;
}

.talk-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.75rem;
  padding-bottom: 0.15rem;
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-2);
  text-decoration: none;
  border-bottom: 1px solid var(--line-2);
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.talk-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* ----------------------------------------------------------------- Media -- */

.talk-media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  background: var(--bg-3);
  overflow: hidden;
  cursor: pointer;
}

.talk-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.9);
  transition: transform var(--transition-slow), filter var(--transition-base);
}

.talk-media:hover img {
  transform: scale(1.035);
  filter: saturate(1);
}

.talk-media-label {
  position: absolute;
  left: 0;
  bottom: 0;
  right: 0;
  padding: 0.55rem 0.7rem;
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-align: left;
  color: #ffffff;
  background: linear-gradient(to top, rgba(10, 10, 8, 0.78), transparent);
}

/* --------------------------------------------------------------- Lightbox -- */

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  background: rgba(9, 9, 7, 0.94);
}

.lightbox-close {
  position: absolute;
  top: 1.25rem;
  right: 1.5rem;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: var(--radius-xs);
  color: #ffffff;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.12);
}

.lightbox img {
  max-width: min(92vw, 1100px);
  max-height: 78vh;
  object-fit: contain;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.lightbox-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  color: #ffffff;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}

.lightbox-nav button {
  padding: 0.5rem 0.95rem;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: var(--radius-xs);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.lightbox-nav button:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 900px) {
  .talk-row,
  .talk-row.has-media {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }

  .talk-meta {
    flex-direction: row;
    align-items: baseline;
    gap: 0.85rem;
    padding-top: 0;
  }

  .talk-media {
    max-width: 420px;
    margin-top: 0.5rem;
  }
}

@media (max-width: 520px) {
  .talk-media {
    max-width: 100%;
  }

  .lightbox {
    padding: 1rem;
  }
}
</style>
