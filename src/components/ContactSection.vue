<template>
  <section id="contact" class="section section--tint contact">
    <div class="container">
      <SectionHeading
        index="06"
        eyebrow="Contact"
        :title="contact.heading"
        :accent="contact.accent"
        :subtitle="contact.subtitle"
      />

      <div class="contact-grid">
        <div class="contact-form-panel" data-reveal>
          <div class="panel-head">
            <h3 class="panel-title">{{ contact.formHeading }}</h3>
            <p class="panel-sub">{{ contact.formSubheading }}</p>
          </div>

          <form v-if="!submitted" class="contact-form" @submit.prevent="handleSubmit">
            <div class="form-row">
              <div class="form-group">
                <label for="contact-name">Name</label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  required
                  placeholder="Alex Morgan"
                />
              </div>
              <div class="form-group">
                <label for="contact-email">Email</label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  required
                  placeholder="alex@example.com"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="contact-message">Message</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                name="message"
                rows="5"
                required
                placeholder="What are you building, and what would you like help with?"
              ></textarea>
            </div>

            <div class="form-foot">
              <button type="submit" class="btn btn-solid">
                Open mail draft
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </button>
              <p class="form-note mono">Opens your email client</p>
            </div>
          </form>

          <div v-else class="sent" role="status" aria-live="polite">
            <p class="sent-mark mono" aria-hidden="true">✓</p>
            <h4 class="sent-title">Draft ready</h4>
            <p class="sent-desc">
              Your email app should now be open with the message filled in. If nothing happened,
              use the link below.
            </p>
            <a :href="mailtoHref" class="btn btn-line btn-sm">Open draft again</a>
            <button type="button" class="btn-quiet btn" @click="resetForm">Write another</button>
          </div>
        </div>

        <aside class="contact-side" data-reveal>
          <p class="side-intro">{{ contact.intro }}</p>

          <ul class="methods">
            <li v-for="method in contact.methods" :key="method.name">
              <a
                :href="method.link"
                class="method"
                :target="method.link.startsWith('mailto:') ? undefined : '_blank'"
                :rel="method.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
              >
                <span class="method-name mono">{{ method.name }}</span>
                <span class="method-value">{{ method.value }}</span>
                <span class="method-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>

          <div class="availability">
            <span class="status status--live">{{ profile.availability }}</span>
            <p class="availability-loc mono">{{ profile.location }}</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import { contact, profile } from '../data/content';

export default {
  name: 'ContactSection',
  components: { SectionHeading },
  data() {
    return {
      contact,
      profile,
      form: { name: '', email: '', message: '' },
      submitted: false,
      mailtoHref: '',
    };
  },
  methods: {
    handleSubmit() {
      const subject = encodeURIComponent(
        `Portfolio enquiry from ${this.form.name || 'a visitor'}`
      );
      const body = encodeURIComponent(
        `${this.form.message}\n\n— ${this.form.name}\n${this.form.email}`
      );
      this.mailtoHref = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      window.location.href = this.mailtoHref;
      this.submitted = true;
    },
    resetForm() {
      this.form = { name: '', email: '', message: '' };
      this.submitted = false;
    },
  },
};
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

/* ----------------------------------------------------------------- Form -- */

.contact-form-panel {
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
}

.panel-head {
  padding-bottom: 1.35rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--line);
}

.panel-title {
  font-size: clamp(1.3rem, 2.2vw, 1.6rem);
  letter-spacing: -0.02em;
}

.panel-sub {
  font-size: 0.86rem;
  line-height: 1.65;
  color: var(--muted);
  margin-top: 0.4rem;
  max-width: 52ch;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.form-group label {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem 0.85rem;
  font-family: var(--font-body);
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--ink);
  background: var(--bg-2);
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  transition: border-color var(--transition-fast), background-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.form-group textarea {
  resize: vertical;
  min-height: 8rem;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--muted);
  opacity: 0.7;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--card);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.form-foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  margin-top: 0.35rem;
}

.form-note {
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ----------------------------------------------------------------- Sent -- */

.sent {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 1.25rem 0 0.5rem;
}

.sent-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--accent);
  border-radius: 50%;
  color: var(--accent);
  font-size: 0.85rem;
}

.sent-title {
  font-size: 1.25rem;
  letter-spacing: -0.015em;
}

.sent-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--muted);
  max-width: 46ch;
  margin-bottom: 0.35rem;
}

.sent .btn-quiet {
  padding: 0.65rem 0;
  font-size: 0.66rem;
}

/* ----------------------------------------------------------------- Side -- */

.contact-side {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  padding-left: clamp(0rem, 2vw, 1.75rem);
  border-left: 1px solid var(--line);
}

.side-intro {
  font-family: var(--font-display);
  font-size: 1.12rem;
  line-height: 1.55;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.methods {
  display: flex;
  flex-direction: column;
}

.method {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.95rem 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.methods li:first-child .method {
  border-top: 1px solid var(--line);
}

.method-name {
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.method-value {
  font-size: 0.9rem;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.method-arrow {
  font-size: 0.8rem;
  color: var(--muted);
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.method:hover .method-value,
.method:hover .method-arrow {
  color: var(--accent);
}

.method:hover .method-arrow {
  transform: translate(2px, -2px);
}

.availability {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.availability-loc {
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-side {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--line);
    padding-top: 1.75rem;
  }
}

@media (max-width: 560px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .form-foot {
    align-items: stretch;
    flex-direction: column;
  }

  .form-foot .btn {
    width: 100%;
  }

  .method {
    grid-template-columns: 1fr auto;
    gap: 0.15rem 0.75rem;
  }

  .method-name {
    grid-column: 1 / -1;
  }
}
</style>
