<template>
  <section id="terminal-section" class="section terminal-section">
    <div class="container">
      <SectionHeading
        eyebrow="CLI"
        :title="terminal.heading"
        :accent="terminal.accent"
        :subtitle="terminal.subtitle"
      />

      <InteractiveTerminal />
    </div>
  </section>
</template>

<script>
import SectionHeading from './SectionHeading.vue';
import InteractiveTerminal from './InteractiveTerminal.vue';
import { terminal } from '../data/content';

export default {
  name: 'TerminalSection',
  components: { SectionHeading, InteractiveTerminal },
  data() {
    return { terminal };
  },
};
</script>

<style scoped>
.terminal-section {
  position: relative;
  padding-block: var(--section-y);
}
</style>
