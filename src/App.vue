<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  PhArrowUpRight, PhArrowRight, PhArrowUp, PhDownloadSimple, PhSun, PhMoon,
  PhList, PhX, PhLinkedinLogo, PhCopy, PhMapPin,
  PhCheck, PhChecks, PhBug, PhStack, PhCode, PhUsers, PhGraduationCap,
  PhCaretDown, PhBracketsCurly, PhMagnifyingGlass, PhDatabase, PhShieldCheck,
} from '@phosphor-icons/vue'
import { profile, experience, projects, skillGroups, education, leadership, training } from './data/portfolio'

const copy = {
  id: {
    about: 'Tentang', experience: 'Pengalaman', projects: 'Proyek', skills: 'Keahlian', contact: 'Mari terhubung',
    skip: 'Langsung ke konten', menu: 'Buka navigasi', close: 'Tutup navigasi',
    heroFirst: 'Detail kecil.', heroSecond: 'Kualitas besar.',
    intro: 'Halo, saya Muhammad Indra Fata.',
    heroBody: 'QA Engineer yang membantu tim menghadirkan produk digital yang andal, satu pengujian pada satu waktu.',
    explore: 'Jelajahi pengalaman', download: 'Unduh CV', artAlt: 'Ilustrasi tiga dimensi tanda centang hijau mint dengan orbit metalik, melambangkan kualitas software.',
    currentWork: 'Saat ini di', educationLabel: 'Pendidikan', focusLabel: 'Fokus pengujian', focusValue: 'Manual & regression',
    aboutHeading: 'Di balik produk yang baik, ada perhatian pada detail.',
    aboutNote: 'Rasa ingin tahu, cara berpikir analitis, dan dokumentasi yang jelas menjadi dasar cara saya bekerja.',
    qaTitle: 'Quality is a process.', qaBody: 'Dari memahami kebutuhan sampai memastikan perbaikan bekerja sebagaimana mestinya.',
    process: ['Pahami kebutuhan', 'Rancang pengujian', 'Uji & dokumentasikan', 'Validasi perbaikan'],
    experienceHeading: 'Pengalaman yang membentuk cara saya bekerja.',
    experienceBody: 'Dari quality gate konten hingga pengujian aplikasi web dalam siklus Agile/Scrum.',
    current: 'Aktif', details: 'Lihat tanggung jawab', less: 'Tutup detail',
    projectHeading: 'Dari kebutuhan menjadi hasil.',
    projectBody: 'Proyek pengembangan web dan riset data yang memperkuat pemahaman sistem, validasi, dan ketelitian saya.',
    projectDetail: 'Cerita proyek', projectNote: 'Ringkasan proyek berdasarkan pengalaman di CV.',
    skillHeading: 'Cara berpikir yang teliti. Bekal yang relevan.',
    skillBody: 'Kemampuan yang saya gunakan untuk memahami sistem, menguji fungsionalitas, dan menyampaikan temuan.',
    learningHeading: 'Terus belajar. Terus berkembang.', educationTitle: 'Pendidikan & pelatihan', leadershipTitle: 'Organisasi & kepemimpinan',
    gpa: 'IPK', coursework: 'Mata kuliah relevan', language: 'Bahasa Indonesia (penutur asli) & Inggris (menengah)',
    contactLabel: 'MULAI PERCAKAPAN', contactFirst: 'Produk yang andal', contactSecond: 'dimulai dari kolaborasi.',
    contactBody: 'Punya kesempatan di bidang QA atau ingin berdiskusi tentang kualitas software? Saya senang mendengar dari Anda.',
    emailAction: 'Kirim email', copied: 'Email disalin', copyEmail: 'Salin alamat email', copyFailed: 'Salin manual: ',
    back: 'Kembali ke atas', footer: 'Dibuat dengan Vue. Dikerjakan dengan perhatian pada detail.',
    themeDark: 'Aktifkan mode gelap', themeLight: 'Aktifkan mode terang', projectDialog: 'Detail proyek',
    roleLabel: 'QUALITY ASSURANCE ENGINEER', projectContext: 'Konteks', projectContribution: 'Kontribusi saya',
  },
  en: {
    about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Let’s connect',
    skip: 'Skip to content', menu: 'Open navigation', close: 'Close navigation',
    heroFirst: 'Small details.', heroSecond: 'Better products.',
    intro: 'Hi, I’m Muhammad Indra Fata.',
    heroBody: 'A QA Engineer helping teams deliver reliable digital products, one thoughtful test at a time.',
    explore: 'Explore experience', download: 'Download CV', artAlt: 'Three-dimensional mint checkmark sculpture with metallic orbits, representing software quality.',
    currentWork: 'Currently at', educationLabel: 'Education', focusLabel: 'Testing focus', focusValue: 'Manual & regression',
    aboutHeading: 'Behind every good product is an eye for detail.',
    aboutNote: 'Curiosity, analytical thinking, and clear documentation are the foundations of how I work.',
    qaTitle: 'Quality is a process.', qaBody: 'From understanding requirements to verifying that a fix works as intended.',
    process: ['Understand requirements', 'Design test cases', 'Test & document', 'Validate fixes'],
    experienceHeading: 'Experience that shapes how I work.',
    experienceBody: 'From content quality gates to web application testing within Agile/Scrum development.',
    current: 'Current', details: 'View responsibilities', less: 'Close details',
    projectHeading: 'Turning requirements into results.',
    projectBody: 'Web development and data research projects that strengthen my understanding of systems, validation, and accuracy.',
    projectDetail: 'Explore project', projectNote: 'Project summaries drawn from my CV.',
    skillHeading: 'A careful mindset. A practical toolkit.',
    skillBody: 'The skills I use to understand systems, test functionality, and communicate findings.',
    learningHeading: 'Always learning. Always growing.', educationTitle: 'Education & training', leadershipTitle: 'Leadership & community',
    gpa: 'GPA', coursework: 'Relevant coursework', language: 'Indonesian (native) & English (intermediate)',
    contactLabel: 'START A CONVERSATION', contactFirst: 'Reliable products', contactSecond: 'start with collaboration.',
    contactBody: 'Have a QA opportunity or want to talk about software quality? I’d love to hear from you.',
    emailAction: 'Send an email', copied: 'Email copied', copyEmail: 'Copy email address', copyFailed: 'Copy manually: ',
    back: 'Back to top', footer: 'Built with Vue. Crafted with an eye for detail.',
    themeDark: 'Switch to dark mode', themeLight: 'Switch to light mode', projectDialog: 'Project details',
    roleLabel: 'QUALITY ASSURANCE ENGINEER', projectContext: 'Context', projectContribution: 'My contribution',
  },
}

const language = ref('id')
const theme = ref(document.documentElement.dataset.theme || 'light')
const menuOpen = ref(false)
const activeSection = ref('')
const expandedJobs = ref(new Set([experience[0].id]))
const projectDialog = ref(null)
const selectedProject = ref(null)
const toast = ref('')
const t = computed(() => copy[language.value])
const localize = (value) => typeof value === 'object' && value !== null ? value[language.value] : value
const skillIcons = { testing: PhBug, method: PhStack, tools: PhCode, people: PhUsers }
let revealObserver, sectionObserver, toastTimer, themeQuery
let lastProjectTrigger = null
const navSections = ['about', 'experience', 'projects', 'skills']

function toggleJob(id) {
  const updated = new Set(expandedJobs.value)
  updated.has(id) ? updated.delete(id) : updated.add(id)
  expandedJobs.value = updated
}
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('fata-theme', theme.value) } catch { /* Theme still works without storage. */ }
}
function handleSystemTheme(event) {
  try { if (localStorage.getItem('fata-theme')) return } catch { /* Fall back to system preference. */ }
  theme.value = event.matches ? 'dark' : 'light'
}
function showToast(message) {
  clearTimeout(toastTimer)
  toast.value = message
  toastTimer = setTimeout(() => { toast.value = '' }, 3500)
}
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    showToast(t.value.copied)
  } catch { showToast(t.value.copyFailed + profile.email) }
}
async function openProject(project, event) {
  selectedProject.value = project
  lastProjectTrigger = event.currentTarget
  await nextTick()
  projectDialog.value.showModal()
}
function closeProject() { projectDialog.value?.close() }
function onDialogClose() {
  selectedProject.value = null
  lastProjectTrigger?.focus()
}
function closeMenu() { menuOpen.value = false }
function onEscape(event) { if (event.key === 'Escape') closeMenu() }

watch(theme, (value) => {
  document.documentElement.dataset.theme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', value === 'dark' ? '#131716' : '#f5f6f2')
}, { immediate: true })
watch(language, (value) => {
  document.documentElement.lang = value
  try { localStorage.setItem('fata-language', value) } catch { /* Language works without storage. */ }
})

onMounted(() => {
  try {
    const saved = localStorage.getItem('fata-language')
    if (saved === 'id' || saved === 'en') language.value = saved
  } catch { /* Use Indonesian by default. */ }
  themeQuery = matchMedia('(prefers-color-scheme: dark)')
  themeQuery.addEventListener('change', handleSystemTheme)
  document.addEventListener('keydown', onEscape)
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('will-reveal')
      revealObserver.observe(el)
    })
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) activeSection.value = entry.target.id })
    }, { rootMargin: '-15% 0px -65% 0px' })
    document.querySelectorAll('main > section[id]').forEach((el) => sectionObserver.observe(el))
  }
})
onBeforeUnmount(() => {
  revealObserver?.disconnect()
  sectionObserver?.disconnect()
  themeQuery?.removeEventListener('change', handleSystemTheme)
  document.removeEventListener('keydown', onEscape)
  clearTimeout(toastTimer)
})
</script>

<template>
  <a href="#main" class="skip-link">{{ t.skip }}</a>
  <header class="site-header">
    <div class="container nav-shell">
      <a href="#home" class="brand" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true">f.</span><span>indra fata<span class="brand-period">.</span></span>
      </a>
      <nav class="desktop-nav" :aria-label="language === 'id' ? 'Navigasi utama' : 'Main navigation'">
        <a v-for="section in navSections" :key="section" :href="`#${section}`" :class="{ active: activeSection === section }" :aria-current="activeSection === section ? 'location' : undefined">{{ t[section] }}</a>
      </nav>
      <div class="nav-actions">
        <div class="language-control" aria-label="Language / Bahasa">
          <button :aria-pressed="language === 'id'" @click="language = 'id'">ID</button><span aria-hidden="true">/</span><button :aria-pressed="language === 'en'" @click="language = 'en'">EN</button>
        </div>
        <button class="icon-button theme-toggle" :aria-label="theme === 'dark' ? t.themeLight : t.themeDark" @click="toggleTheme"><PhSun v-if="theme === 'dark'" :size="19" /><PhMoon v-else :size="19" /></button>
        <a href="#contact" class="nav-contact">{{ t.contact }}<PhArrowUpRight :size="17" /></a>
        <button class="icon-button menu-toggle" :aria-label="menuOpen ? t.close : t.menu" :aria-expanded="menuOpen" aria-controls="mobile-nav" @click="menuOpen = !menuOpen"><PhX v-if="menuOpen" :size="23" /><PhList v-else :size="23" /></button>
      </div>
    </div>
    <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav" :aria-label="language === 'id' ? 'Navigasi seluler' : 'Mobile navigation'">
      <a v-for="section in [...navSections, 'contact']" :key="section" :href="`#${section}`" @click="closeMenu">{{ t[section] }}<PhArrowUpRight :size="18" /></a>
    </nav>
  </header>

  <main id="main">
    <section id="home" class="hero container">
      <div class="hero-copy">
        <p class="eyebrow hero-enter"><PhBracketsCurly :size="19" />{{ t.roleLabel }}</p>
        <h1 class="hero-enter">{{ t.heroFirst }}<span>{{ t.heroSecond }}</span></h1>
        <div class="hero-description hero-enter"><p class="hero-intro">{{ t.intro }}</p><p>{{ t.heroBody }}</p></div>
        <div class="hero-actions hero-enter">
          <a href="#experience" class="button button-primary">{{ t.explore }}<PhArrowUpRight :size="20" /></a>
          <a href="/CV-Muhammad-Indra-Fata-QA.pdf" download class="button button-quiet">{{ t.download }}<PhDownloadSimple :size="19" /></a>
        </div>
      </div>
      <div class="hero-visual hero-enter">
        <div class="art-backdrop" aria-hidden="true"></div>
        <img class="hero-art" src="/images/quality-sculpture.webp" :alt="t.artAlt" width="960" height="960" fetchpriority="high" />
      </div>
    </section>

    <div class="container context-strip" data-reveal>
      <div><PhShieldCheck :size="24" weight="duotone" /><span><small>{{ t.currentWork }}</small><strong>PERURI <span class="subtle">/ QA Intern</span></strong></span></div>
      <div><PhGraduationCap :size="25" weight="duotone" /><span><small>{{ t.educationLabel }}</small><strong>Telkom University</strong></span></div>
      <div><PhChecks :size="25" weight="duotone" /><span><small>{{ t.focusLabel }}</small><strong>{{ t.focusValue }}</strong></span></div>
    </div>

    <section id="about" class="section container about-section">
      <div class="about-heading" data-reveal><p class="section-label">{{ t.about }}</p><h2>{{ t.aboutHeading }}</h2></div>
      <div class="about-content" data-reveal><p class="body-large">{{ localize(profile.summary) }}</p><p>{{ t.aboutNote }}</p><span class="location"><PhMapPin :size="17" />{{ profile.location }}</span></div>
      <div class="process-panel" data-reveal>
        <div class="process-intro"><PhMagnifyingGlass :size="31" weight="duotone" /><h3>{{ t.qaTitle }}</h3><p>{{ t.qaBody }}</p></div>
        <ol class="process-steps"><li v-for="(step, index) in t.process" :key="index"><span class="process-node"><PhCheck v-if="index === 3" :size="19" /><span v-else>{{ String(index + 1).padStart(2, '0') }}</span></span><span>{{ step }}</span></li></ol>
      </div>
    </section>

    <section id="experience" class="section experience-section">
      <div class="container">
        <div class="section-heading" data-reveal><h2>{{ t.experienceHeading }}</h2><p>{{ t.experienceBody }}</p></div>
        <div class="experience-list">
          <article v-for="(job, index) in experience" :key="job.id" class="experience-item" :class="{ 'is-current': job.current }" data-reveal>
            <div class="job-date"><span class="mono">{{ localize(job.period) }}</span><span v-if="job.current" class="current-badge"><span aria-hidden="true"></span>{{ t.current }}</span></div>
            <div class="job-content">
              <div class="job-title-row"><div><h3>{{ job.company }}</h3><p class="job-role">{{ localize(job.role) }}</p></div><span class="company-monogram" aria-hidden="true">{{ ['P', 'dc', 'm', 'pg'][index] }}</span></div>
              <div class="tags"><span v-for="tag in job.tags" :key="tag">{{ tag }}</span></div>
              <button class="details-toggle" :aria-expanded="expandedJobs.has(job.id)" :aria-controls="`job-${job.id}`" @click="toggleJob(job.id)">{{ expandedJobs.has(job.id) ? t.less : t.details }}<PhCaretDown :size="15" :class="{ rotated: expandedJobs.has(job.id) }" /></button>
              <div v-show="expandedJobs.has(job.id)" :id="`job-${job.id}`" class="job-details"><ul><li v-for="(detail, detailIndex) in job.details" :key="detailIndex">{{ localize(detail) }}</li></ul></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="projects" class="section container project-section">
      <div class="section-heading" data-reveal><h2>{{ t.projectHeading }}</h2><p>{{ t.projectBody }}</p></div>
      <div class="project-grid">
        <article v-for="(project, index) in projects" :key="project.slug" class="project-card" data-reveal>
          <div class="project-art" :class="index === 0 ? 'laundry-art' : 'research-art'" aria-hidden="true">
            <div v-if="index === 0" class="laundry-graphic"><span class="laundry-word">mr.<br />laundry</span><div class="washer-drum"><div class="washer-center"><span></span><span></span><span></span></div></div><span class="project-art-caption">WEB DEVELOPMENT</span></div>
            <div v-else class="research-graphic"><div class="research-grid"><span v-for="n in 30" :key="n" :style="{ '--cell': n }"></span></div><PhDatabase class="research-icon" :size="108" weight="duotone" /><span class="research-word">Data.<br /><span>Validated.</span></span><span class="project-art-caption">FINANCIAL RESEARCH</span></div>
          </div>
          <div class="project-meta"><span class="mono">{{ localize(project.type) }}</span><span>{{ localize(project.period) }}</span></div>
          <h3>{{ localize(project.name) }}</h3><p class="project-description">{{ localize(project.description) }}</p>
          <div class="project-bottom"><div class="tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div><button class="project-link" :aria-label="`${t.projectDetail}: ${localize(project.name)}`" @click="openProject(project, $event)">{{ t.projectDetail }}<PhArrowUpRight :size="19" /></button></div>
        </article>
      </div>
      <p class="project-source-note">{{ t.projectNote }}</p>
    </section>

    <section id="skills" class="section skills-section">
      <div class="container skills-layout">
        <div class="skills-heading" data-reveal><h2>{{ t.skillHeading }}</h2><p>{{ t.skillBody }}</p><div class="skills-symbol" aria-hidden="true"><PhBracketsCurly :size="77" weight="thin" /><PhCheck :size="35" weight="bold" /></div></div>
        <div class="skill-grid"><article v-for="group in skillGroups" :key="group.icon" class="skill-group" data-reveal><component :is="skillIcons[group.icon] || PhCode" :size="27" weight="duotone" /><h3>{{ localize(group.title) }}</h3><ul><li v-for="(item, index) in group.items" :key="index">{{ localize(item) }}</li></ul></article></div>
      </div>
    </section>

    <section id="learning" class="section container learning-section">
      <div class="section-heading" data-reveal><h2>{{ t.learningHeading }}</h2></div>
      <div class="learning-grid">
        <div data-reveal><h3 class="learning-column-title"><PhGraduationCap :size="24" />{{ t.educationTitle }}</h3>
          <article class="education-card"><div class="education-top"><span class="university-mark" aria-hidden="true">T<span>U</span></span><span class="gpa"><small>{{ t.gpa }}</small>{{ education.gpa }}</span></div><h4>{{ education.institution }}</h4><p>{{ localize(education.degree) }}</p><p class="mono small muted">{{ localize(education.period) }}</p><h5>{{ t.coursework }}</h5><div class="coursework"><span v-for="(course, i) in education.coursework" :key="i">{{ localize(course) }}</span></div></article>
          <div class="training-list"><article v-for="(course, index) in training" :key="index"><PhCheck :size="17" /><div><h4>{{ localize(course.name) }}</h4><p>{{ course.provider }} <span>/ {{ course.year }}</span></p></div></article></div>
        </div>
        <div data-reveal><h3 class="learning-column-title"><PhUsers :size="24" />{{ t.leadershipTitle }}</h3><article v-for="(item, index) in leadership" :key="index" class="leadership-item"><p class="mono small muted">{{ localize(item.period) }}</p><h4>{{ localize(item.role) }}</h4><p class="leadership-org">{{ item.company }}</p><p v-for="(detail, detailIndex) in item.details" :key="detailIndex">{{ localize(detail) }}</p></article><p class="language-note"><PhBracketsCurly :size="19" />{{ t.language }}</p></div>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="container contact-content" data-reveal><p class="eyebrow">{{ t.contactLabel }}</p><h2>{{ t.contactFirst }}<span>{{ t.contactSecond }}</span></h2><p class="contact-description">{{ t.contactBody }}</p><div class="contact-actions"><a :href="`mailto:${profile.email}`" class="button button-primary">{{ t.emailAction }}<PhArrowUpRight :size="21" /></a><a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="button button-outline"><PhLinkedinLogo :size="20" />LinkedIn<PhArrowUpRight :size="17" /></a></div><div class="email-line"><a :href="`mailto:${profile.email}`">{{ profile.email }}</a><button class="icon-button" :aria-label="t.copyEmail" @click="copyEmail"><PhCopy :size="18" /></button></div><div class="contact-location"><PhMapPin :size="16" />{{ profile.location }}<span class="contact-separator" aria-hidden="true">/</span><a :href="profile.phoneHref">{{ profile.phone }}</a></div></div>
    </section>
  </main>

  <footer class="container footer"><a href="#home" class="footer-brand">indra fata.</a><p>© {{ new Date().getFullYear() }} <span>{{ t.footer }}</span></p><a href="#home" class="back-top">{{ t.back }}<PhArrowUp :size="17" /></a></footer>

  <dialog ref="projectDialog" class="project-dialog" :aria-label="t.projectDialog" @close="onDialogClose" @click="($event) => { if ($event.target === projectDialog) closeProject() }">
    <template v-if="selectedProject"><button class="icon-button dialog-close" :aria-label="t.close" @click="closeProject"><PhX :size="23" /></button><span class="dialog-type mono">{{ localize(selectedProject.type) }}</span><h2>{{ localize(selectedProject.name) }}</h2><p class="mono small muted">{{ localize(selectedProject.period) }}</p><h3>{{ t.projectContext }}</h3><p>{{ localize(selectedProject.description) }}</p><h3>{{ t.projectContribution }}</h3><ul><li v-for="(detail, index) in selectedProject.details" :key="index">{{ localize(detail) }}</li></ul><div class="tags"><span v-for="tag in selectedProject.tags" :key="tag">{{ tag }}</span></div></template>
  </dialog>
  <Transition name="toast"><div v-if="toast" class="toast-message" role="status"><PhCheck :size="19" />{{ toast }}</div></Transition>
  <span class="sr-only" aria-live="polite">{{ language === 'id' ? 'Bahasa Indonesia' : 'English' }}</span>
</template>
