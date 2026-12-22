<template>
  <div
    class="terminal"
    :class="{ 'is-modal': isModal }"
    role="region"
    aria-label="Interactive developer terminal"
  >
    <!-- Title bar -->
    <div class="terminal-bar">
      <div class="dots">
        <button
          type="button"
          class="dot dot-red"
          :aria-label="isModal ? 'Close terminal' : 'Reset terminal'"
          :title="isModal ? 'Close terminal' : 'Reset terminal'"
          @click="handleDotClose"
        ></button>
        <button
          type="button"
          class="dot dot-yellow"
          aria-label="Clear terminal output"
          title="Clear output"
          @click="clearTerminal"
        ></button>
        <button
          type="button"
          class="dot dot-green"
          aria-label="Focus command input"
          title="Focus command input"
          @click="focusInput"
        ></button>
      </div>
      <p class="bar-title mono">{{ terminal.user }}:{{ terminal.path }}</p>
      <p class="bar-status mono"><span class="bar-dot" aria-hidden="true"></span> ready</p>
    </div>

    <!-- Screen -->
    <div ref="screenRef" class="terminal-screen" @click="focusInput">
      <div class="welcome">
        <p class="welcome-name">Abishek</p>
        <p class="welcome-role mono">{{ terminal.welcomeSubtitle }}</p>
        <p class="welcome-hint mono">
          Type <span class="pill">help</span> for commands, or use a shortcut below.
        </p>
      </div>

      <div class="log" role="log" aria-live="polite" aria-label="Command output">
        <div v-for="(item, index) in history" :key="index" class="entry mono">
          <p class="cmd-line">
            <span class="prompt" aria-hidden="true">{{ terminal.user }}:{{ terminal.path }}$</span>
            <span class="sr-only">Command:</span>
            <span class="cmd-text">{{ item.command }}</span>
          </p>
          <div class="output" v-html="item.output"></div>
        </div>
      </div>

      <div class="input-line mono">
        <span class="prompt" aria-hidden="true">{{ terminal.user }}:{{ terminal.path }}$</span>
        <input
          ref="cmdInput"
          v-model="currentCommand"
          type="text"
          class="input"
          aria-label="Terminal command"
          placeholder="type a command…"
          spellcheck="false"
          autocomplete="off"
          autocapitalize="off"
          @keydown.enter="executeCommand"
          @keydown.up.prevent="navigateHistory('up')"
          @keydown.down.prevent="navigateHistory('down')"
        />
      </div>
    </div>

    <!-- Quick commands -->
    <div class="chips">
      <span class="chips-label mono">Quick actions</span>
      <button
        v-for="chip in quickChips"
        :key="chip.cmd"
        type="button"
        class="chip mono"
        @click="runChipCommand(chip.cmd)"
      >
        {{ chip.label }}
      </button>
    </div>
  </div>
</template>

<script>
import { terminal } from '../data/content';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default {
  name: 'InteractiveTerminal',
  emits: ['close'],
  props: {
    isModal: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      terminal,
      currentCommand: '',
      historyIndex: -1,
      pastCommands: [],
      history: [
        {
          command: 'whoami',
          output: `<span class="t-cyan">abishek</span> — Software Engineer at Securden · backend &amp; security · open to new roles`,
        },
      ],
      quickChips: [
        { label: 'whoami', cmd: 'whoami' },
        { label: 'experience', cmd: 'experience' },
        { label: 'plugins', cmd: 'plugins' },
        { label: 'projects', cmd: 'projects' },
        { label: 'contact', cmd: 'contact' },
        { label: 'clear', cmd: 'clear' },
      ],
    };
  },
  methods: {
    focusInput() {
      this.$refs.cmdInput?.focus();
    },
    runChipCommand(cmd) {
      this.currentCommand = cmd;
      this.executeCommand();
    },
    clearTerminal() {
      this.history = [];
    },
    handleDotClose() {
      if (this.isModal) {
        this.$emit('close');
      } else {
        this.clearTerminal();
      }
    },
    navigateHistory(dir) {
      if (!this.pastCommands.length) return;
      if (dir === 'up') {
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.currentCommand = this.pastCommands[this.historyIndex];
        }
      } else if (dir === 'down') {
        if (this.historyIndex < this.pastCommands.length - 1) {
          this.historyIndex++;
          this.currentCommand = this.pastCommands[this.historyIndex];
        } else {
          this.historyIndex = this.pastCommands.length;
          this.currentCommand = '';
        }
      }
    },
    executeCommand() {
      const rawCmd = this.currentCommand.trim();
      if (!rawCmd) return;

      this.pastCommands.push(rawCmd);
      this.historyIndex = this.pastCommands.length;

      const [command] = rawCmd.split(' ');
      const cmdKey = command.toLowerCase();

      if (cmdKey === 'clear') {
        this.history = [];
      } else {
        this.history.push({ command: rawCmd, output: this.handleCommand(cmdKey) });
      }

      this.currentCommand = '';
      this.$nextTick(this.scrollToBottom);
    },
    scrollToBottom() {
      const screen = this.$refs.screenRef;
      if (screen) screen.scrollTop = screen.scrollHeight;
    },
    handleCommand(cmd) {
      switch (cmd) {
        case 'help':
          return `
<div class="cmd-table">
  <div><span class="cmd-name">whoami</span> — Identity, target role &amp; current focus</div>
  <div><span class="cmd-name">experience</span> — Professional employment &amp; engineering milestones</div>
  <div><span class="cmd-name">plugins</span> — Public DevOps secrets plugins &amp; 3,900+ downloads</div>
  <div><span class="cmd-name">projects</span> — Live SaaS platforms &amp; academic builds</div>
  <div><span class="cmd-name">contact</span> — Email, LinkedIn, GitHub and contact details</div>
  <div><span class="cmd-name">clear</span> — Clear terminal output</div>
</div>`;

        case 'whoami':
          return `<span class="t-cyan">abishek</span> — Software Engineer at Securden · backend &amp; security · open to new roles`;

        case 'experience':
          return `
<div class="block">
  <p><strong class="t-green">Securden</strong> · Software Engineer (Full-time) · Mar 2024 – Present · Chennai</p>
  <p class="t-muted">Privileged Access Management · Identity · DevOps secrets</p>
  <p>- Built Self-Service Password Reset (SSPR) from scratch (Active Directory, Entra ID, Google Workspace).</p>
  <p>- Added delta sync for Microsoft Entra ID; built REST APIs for JIT privileged access in Password Vault.</p>
  <p>- Built secrets plugins for Terraform, Chef, Puppet, Jenkins and Ansible with 3,900+ public downloads.</p>
  <br />
  <p><strong class="t-green">DAAT</strong> · Software Engineer (Part-time) · May 2022 – Feb 2024</p>
  <p>- Rebuilt company brand website; built and delivered client web projects.</p>
  <p>- Built internal project management tool solo for task tracking and team collaboration.</p>
  <br />
  <p><strong class="t-green">Madras Defence Academy</strong> · Web Developer Intern · Nov 2021 – Jan 2022</p>
  <p>- Built learning portal in React for onboarding, materials and discussion forum.</p>
  <br />
  <p><strong class="t-green">ROOK</strong> · Web Developer (Part-time) · Aug 2021 – May 2022</p>
  <p>- Built websites with Python, Django, JavaScript and SQL; modernised brand interfaces.</p>
</div>`;

        case 'plugins':
          return `
<div class="block">
  <p><strong class="t-brass">Public DevOps secrets plugins</strong> (3,900+ total downloads):</p>
  <p>• <a href="https://registry.terraform.io/providers/SecurdenDevOps/securden/latest" target="_blank" rel="noopener noreferrer" class="t-link">Terraform provider</a> (Go, Terraform Registry): 2,526 downloads across 9 versions</p>
  <p>• <a href="https://forge.puppet.com/modules/securden/securden" target="_blank" rel="noopener noreferrer" class="t-link">Puppet module</a> (Puppet, Puppet Forge): 756 downloads</p>
  <p>• <a href="https://rubygems.org/gems/securden" target="_blank" rel="noopener noreferrer" class="t-link">Chef gem</a> (Ruby, RubyGems): 664 downloads</p>
  <p>• Jenkins plugin (Java, Maven): bundled with Securden</p>
  <p>• Ansible plugin (Python): bundled with Securden</p>
</div>`;

        case 'projects':
          return `
<div class="block">
  <p>• <strong class="t-cyan">Notify</strong> [Live] — One handle, multi-channel notification router. Consent-first delivery, group handles, quiet hours, interactive yes/no prompts, retries and delivery receipts. <a href="https://one-notifi.vercel.app/" target="_blank" rel="noopener noreferrer" class="t-link">one-notifi.vercel.app</a></p>
  <p>• <strong class="t-cyan">Family Finance</strong> [Live] — Shared &amp; private household ledgers with RBAC &amp; PWA. <a href="https://finance.abishek.in" target="_blank" rel="noopener noreferrer" class="t-link">finance.abishek.in</a> · <a href="https://github.com/abishekvp/family-finance" target="_blank" rel="noopener noreferrer" class="t-link">GitHub</a></p>
  <p>• <strong class="t-cyan">GrantBase</strong> [Academic · SIH 2022 winner] — Automated grant calls collection &amp; alerts. <a href="https://github.com/abishekvp/SIH_DR715" target="_blank" rel="noopener noreferrer" class="t-link">GitHub</a></p>
  <p>• <strong class="t-cyan">OASIS records automation</strong> [Academic] — Reads Excel records &amp; populates college OASIS portal. <a href="https://github.com/abishekvp/Web-Automation-Streamlining-OASIS-Web-Portal" target="_blank" rel="noopener noreferrer" class="t-link">GitHub</a></p>
  <p>• <strong class="t-cyan">LegalTech</strong> [Academic] — Digital case-record management for lawyers &amp; advocate discovery. <a href="https://github.com/abishekvp/legaltech" target="_blank" rel="noopener noreferrer" class="t-link">GitHub</a></p>
</div>`;

        case 'contact':
          return `
<div class="block">
  <p>• <strong>Email:</strong> <a href="mailto:abirajvikram@gmail.com" class="t-link">abirajvikram@gmail.com</a></p>
  <p>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/abishek-v-p/" target="_blank" rel="noopener noreferrer" class="t-link">linkedin.com/in/abishek-v-p</a></p>
  <p>• <strong>GitHub:</strong> <a href="https://github.com/abishekvp" target="_blank" rel="noopener noreferrer" class="t-link">github.com/abishekvp</a></p>
  <p>• <strong>Web form:</strong> jump to <a href="#contact" class="t-link">#contact</a> to send a message.</p>
</div>`;

        default:
          return `<span class="t-red">zsh: command not found: ${esc(cmd)}</span>. Type <span class="pill">help</span> for available commands.`;
      }
    },
  },
};
</script>

<style scoped>
.terminal {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  background: var(--term-bg);
  border: 1px solid var(--line-2);
  border-radius: var(--radius-sm);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

/* ------------------------------------------------------------- Titlebar -- */

.terminal-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.65rem 1rem;
  background: var(--term-bg-2);
  border-bottom: 1px solid var(--term-line);
}

.dots {
  display: flex;
  gap: 0.4rem;
  flex-shrink: 0;
}

.dot {
  position: relative;
  width: 9px;
  height: 9px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
  transition: transform var(--transition-fast);
}

.dot::after {
  content: "";
  position: absolute;
  inset: -7px;
}

.dot:hover {
  transform: scale(1.2);
}

.dot-red { background: #c46a5a; }
.dot-yellow { background: #c9a227; }
.dot-green { background: #6a9b7a; }

.bar-title {
  flex: 1;
  font-size: 0.66rem;
  letter-spacing: 0.04em;
  color: var(--term-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bar-status {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--term-muted);
  flex-shrink: 0;
}

.bar-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--term-accent);
}

/* --------------------------------------------------------------- Screen -- */

.terminal-screen {
  height: 380px;
  overflow-y: auto;
  padding: 1.25rem;
  font-size: 0.84rem;
  line-height: 1.7;
  color: var(--term-ink);
  scrollbar-width: thin;
}

.welcome {
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--term-line);
}

.welcome-name {
  font-family: var(--font-display);
  font-size: 1.15rem;
  letter-spacing: -0.01em;
  color: var(--term-ink);
}

.welcome-role {
  font-size: 0.72rem;
  color: var(--term-muted);
  margin-top: 0.2rem;
}

.welcome-hint {
  font-size: 0.72rem;
  color: var(--term-muted);
  margin-top: 0.6rem;
}

.pill {
  display: inline-block;
  padding: 0.05rem 0.35rem;
  border: 1px solid var(--term-line);
  border-radius: 2px;
  color: var(--term-accent);
}

.entry {
  margin-bottom: 0.85rem;
}

.cmd-line,
.input-line {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.prompt {
  color: var(--term-accent);
  flex-shrink: 0;
  font-size: 0.78rem;
}

.cmd-text {
  color: var(--term-ink);
  font-weight: 500;
}

.output {
  margin-top: 0.35rem;
  padding-left: 0.75rem;
  border-left: 1px solid var(--term-line);
  color: var(--term-ink);
  overflow-wrap: anywhere;
}

.input-line {
  margin-top: 0.5rem;
}

.input {
  flex: 1;
  min-width: 0;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--term-ink);
  caret-color: var(--term-accent);
  font-family: var(--font-mono);
  font-size: 0.84rem;
}

.input:focus-visible {
  outline: 2px solid var(--term-accent);
  outline-offset: 4px;
}

.input::placeholder {
  color: var(--term-muted);
  opacity: 0.7;
}

/* ---------------------------------------------------------------- Chips -- */

.chips {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem 0.5rem;
  padding: 0.7rem 1rem;
  background: var(--term-bg-2);
  border-top: 1px solid var(--term-line);
}

.chips-label {
  font-size: 0.56rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--term-muted);
  margin-right: 0.25rem;
}

.chip {
  padding: 0.25rem 0.6rem;
  background: transparent;
  border: 1px solid var(--term-line);
  border-radius: 2px;
  color: var(--term-muted);
  font-size: 0.66rem;
  cursor: pointer;
  transition: color var(--transition-fast), border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.chip:hover {
  color: var(--term-accent);
  border-color: var(--term-accent);
  background: rgba(169, 216, 189, 0.08);
}

/* --------------------------------------------------------------- Modal --- */

.is-modal .terminal-screen {
  height: 52vh;
}

.is-modal {
  border-color: rgba(233, 228, 214, 0.28);
}

/* --------------------------------------------------------- Output marks -- */

:deep(.t-cyan) { color: var(--term-accent-2); }
:deep(.t-green) { color: var(--term-accent); }
:deep(.t-brass) { color: #d6b667; }
:deep(.t-red) { color: #e08573; }
:deep(.t-muted) { color: var(--term-muted); }

:deep(.t-link) {
  color: var(--term-accent-2);
  text-decoration: underline;
  text-underline-offset: 2px;
}

:deep(.cmd-table) {
  display: grid;
  gap: 0.3rem;
}

:deep(.cmd-name) {
  display: inline-block;
  width: 92px;
  color: var(--term-accent);
}

:deep(.block p) {
  color: var(--term-ink);
}

@media (max-width: 640px) {
  .terminal-screen {
    height: 330px;
    padding: 1rem;
    font-size: 0.78rem;
  }

  .bar-title {
    display: none;
  }

  .chips {
    padding: 0.65rem 0.85rem;
  }

  .chip {
    padding: 0.35rem 0.6rem;
  }
}
</style>
