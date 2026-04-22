<script>
  import { onMount } from 'svelte';

  let mounted = $state(false);
  let scrollY = $state(0);

  // Lightbox / modal state
  let lightboxOpen = $state(false);
  let lightboxSrc = $state('');
  let videoModalOpen = $state(false);

  function openLightbox(src) {
    lightboxSrc = src;
    lightboxOpen = true;
  }
  function closeLightbox() {
    lightboxOpen = false;
    lightboxSrc = '';
  }
  function openVideoModal() {
    videoModalOpen = true;
  }
  function closeVideoModal() {
    videoModalOpen = false;
  }

  onMount(() => {
    setTimeout(() => (mounted = true), 100);
  });

  const projects = [
    {
      id: 1,
      name: 'Fradomos',
      description: 'Diplomarbeit ',
      tags: ['Diplomarbeit', 'JavaScript', 'HTML & CSS'],
      emoji: null,
      screenshot: null,
      color: '#2563EB',
      colorLight: '#EFF6FF',
      colorText: '#1E3A8A',
      colorDark: '#1D4ED8',
      colorAccent: '#93C5FD',
      url: 'https://fradomos.al/',
      isDiploma: true,
    },
    {
      id: 2,
      name: 'ITP Project',
      description: 'Full-stack web project built during my studies',
      tags: ['JavaScript', 'HTML & CSS', 'Node.js'],
      emoji: null,
      screenshot: null,
      color: '#7F77DD',
      colorLight: '#EEEDFE',
      colorText: '#3C3489',
      colorDark: '#534AB7',
      colorAccent: '#AFA9EC',
      url: 'https://itpproject-two.vercel.app/',
    },
    {
      id: 3,
      name: 'Projekt Web',
      description: 'A polished web application showcasing my front-end skills — responsive, fast and carefully designed.',
      tags: ['HTML & CSS', 'JavaScript', 'Responsive'],
      emoji: null,
      screenshot: null,
      color: '#1D9E75',
      colorLight: '#E1F5EE',
      colorText: '#085041',
      colorDark: '#0F6E56',
      colorAccent: '#5DCAA5',
      url: 'https://projekt-web-flax.vercel.app/',
    },
    {
      id: 4,
      name: 'DiceShake',
      description: 'Fun interactive dice roller app — smooth animations, instant results and a satisfying user experience.',
      tags: ['JavaScript', 'CSS Animations', 'HTML'],
      emoji: null,
      screenshot: null,
      color: '#D85A30',
      colorLight: '#FAECE7',
      colorText: '#712B13',
      colorDark: '#993C1D',
      colorAccent: '#F0997B',
      url: 'https://diceshake.vercel.app/',
    },
    {
      id: 5,
      name: 'KanbanMedia',
      description: 'A Kanban-style task and media manager — drag, drop, organise.',
      tags: ['JavaScript', 'Drag & Drop', 'HTML & CSS'],
      emoji: null,
      screenshot: null,
      color: '#D4537E',
      colorLight: '#FBEAF0',
      colorText: '#72243E',
      colorDark: '#993556',
      colorAccent: '#ED93B1',
      url: 'https://kanbanmedia.vercel.app/',
    },
    {
      id: 6,
      name: 'Island in Blender',
      description: 'A 3D island scene modelled and rendered entirely in Blender',
      tags: ['Blender', '3D Modelling', 'Rendering'],
      emoji: null,
      screenshot: '/island_in_blender.png',
      color: '#0F6E56',
      colorLight: '#E1F5EE',
      colorText: '#085041',
      colorDark: '#085041',
      colorAccent: '#5DCAA5',
      url: null,
      isBlender: true,
    },
  ];

  const skills = ['React', 'SvelteKit', 'JavaScript', 'HTML & CSS', 'Adobe', 'MySQL', 'Node.js', 'Java', 'C', 'Blender 3D', 'Videobearbeitung', 'Fotografie'];
  const languages = ['🇩🇪 Deutsch — Fließend', '🇬🇧 English — Fluent', '🇦🇱 Shqip — Muttersprache'];

  const creativeSkills = [
    { icon: '🎬', label: 'Videobearbeitung' },
    { icon: '📷', label: 'Fotografie' },
    { icon: '🏝️', label: 'Blender 3D' },
  ];
</script>

<svelte:window bind:scrollY />

<!-- LIGHTBOX -->
{#if lightboxOpen}
  <div
    class="lightbox-overlay"
    role="button"
    tabindex="0"
    onclick={closeLightbox}
    onkeydown={(e) => e.key === 'Escape' && closeLightbox()}
  >
    <button class="modal-close" onclick={closeLightbox} aria-label="Close">✕</button>
    <img
      src={lightboxSrc}
      alt="Zoomed view"
      class="lightbox-img"
      onclick={(e) => e.stopPropagation()}
      onkeydown={() => {}}
      role="img"
    />
  </div>
{/if}

<!-- VIDEO MODAL -->
{#if videoModalOpen}
  <div
    class="lightbox-overlay"
    role="button"
    tabindex="0"
    onclick={closeVideoModal}
    onkeydown={(e) => e.key === 'Escape' && closeVideoModal()}
  >
    <button class="modal-close" onclick={closeVideoModal} aria-label="Close">✕</button>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="video-modal-wrap" onclick={(e) => e.stopPropagation()}>
      <video
        src="/0001-0250.mkv"
        autoplay
        controls
        class="lightbox-video"
      >
        <track kind="captions" />
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
{/if}

<div class="page" class:mounted>

  <!-- NAV -->
  <nav class:scrolled={scrollY > 40}>
    <span class="nav-logo">HV<span class="dot">.</span></span>
    <div class="nav-links">
      <a href="#work">Projekte</a>
      <a href="#about">Über mich</a>
      <a href="#contact" class="nav-cta">Kontakt</a>
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-lines"></div>
    </div>

    <div class="hero-content">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        Offen für neue Projekte & Stellen
      </div>

      <h1 class="hero-title">
        Hera Valikaj<span class="dot">.</span><br />
        <span class="gradient-text">Full-Stack Developer.</span>
      </h1>

      <p class="hero-sub">
       
      </p>

      <div class="hero-actions">
        <a href="#work" class="btn-primary">Meine Projekte</a>
        <a href="#contact" class="btn-ghost">Schreib mir ↗</a>
      </div>

      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">19</span>
          <span class="stat-label">Jahre alt</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat-num">4+</span>
          <span class="stat-label">Jahre Erfahrung</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat-num">3</span>
          <span class="stat-label">Sprachen</span>
        </div>
      </div>
    </div>

    <div class="hero-photo-wrap">
      <div class="photo-frame">
        <img src="/hera_hd.PNG" alt="Hera Valikaj" class="photo-placeholder" style="object-fit: cover; object-position: center top;" />
        <div class="photo-ring"></div>
        <div class="photo-card card-stack-1">
          <span></span> 
        </div>
        <div class="photo-card card-stack-2">
          <span></span> 
        </div>
      </div>
    </div>
  </section>


  <div class="ticker-wrap">
    <div class="ticker">
      {#each [...skills, ...skills, ...skills] as skill}
        <span class="ticker-item">{skill}</span>
        <span class="ticker-dot">·</span>
      {/each}
    </div>
  </div>


  <section class="projects" id="work">
    <div class="section-header">
      <p class="section-label">Ausgewählte Projekte</p>
      <h2 class="section-title">Was ich gebaut habe.</h2>
    </div>

    <div class="projects-grid">
      {#each projects as project, i}
        <button
          class="proj-card"
          class:no-link={!project.url && !project.isBlender}
          class:diploma-card={project.isDiploma}
          style="--card-color: {project.color}; --card-dark: {project.colorDark}; --card-accent: {project.colorAccent}; animation-delay: {i * 80}ms"
          onclick={() => {
            if (project.isBlender) {
            
            } else if (project.url) {
              window.open(project.url, '_blank', 'noopener,noreferrer');
            }
          }}
        >
        
          {#if project.isDiploma}
            <div class="diploma-ribbon"> Diplomarbeit</div>
          {/if}

          <div class="proj-banner">
            {#if project.screenshot}
       
              <img src={project.screenshot} alt={project.name} class="proj-screenshot" />
              <div class="proj-overlay blender-overlay">
                <div class="blender-actions">
                  <button
                    class="blender-btn"
                    onclick={(e) => { e.stopPropagation(); openLightbox(project.screenshot); }}
                  >
                    Bild vergrößern
                  </button>
                  <button
                    class="blender-btn blender-btn-video"
                    onclick={(e) => { e.stopPropagation(); openVideoModal(); }}
                  >
                     Video ansehen
                  </button>
                </div>
              </div>
            {:else}
              <div class="proj-blob b1"></div>
              <div class="proj-blob b2"></div>
              <div class="proj-blob b3"></div>
              {#if project.isDiploma}
                <div class="diploma-globe">
                  <div class="globe-ring"></div>
                  <div class="globe-ring r2"></div>
                  <span class="globe-icon"></span>
                </div>
              {/if}
              {#if project.url}
                <div class="proj-overlay">
                  <span class="proj-open">Projekt öffnen ↗</span>
                </div>
              {/if}
            {/if}
          </div>

          <div class="proj-body">
            <div class="proj-header">
              <p class="proj-name">{project.name}</p>
              {#if project.isDiploma}
                <span class="proj-badge diploma-badge" style="background:{project.colorLight}; color:{project.colorText}">Diplomarbeit ↗</span>
              {:else if project.url}
                <span class="proj-badge" style="background:{project.colorLight}; color:{project.colorText}"></span>
              {:else}
                <span class="proj-badge creative-badge">Kreativ</span>
              {/if}
            </div>
            <p class="proj-desc">{project.description}</p>
            <div class="proj-tags">
              {#each project.tags as tag}
                <span class="proj-tag">{tag}</span>
              {/each}
            </div>
            {#if project.isBlender}
              <div class="blender-card-actions">
                <button class="blender-card-btn" onclick={(e) => { e.stopPropagation(); openLightbox(project.screenshot); }}>
                   Screenshot
                </button>
                <button class="blender-card-btn blender-card-btn-video" onclick={(e) => { e.stopPropagation(); openVideoModal(); }}>
                   Video
                </button>
              </div>
            {/if}
          </div>
        </button>
      {/each}
    </div>
  </section>

  <section class="creative" id="creative">
    <div class="creative-inner">
      <div class="creative-text">
        <p class="section-label">Mehr als nur Code</p>
        <h2 class="section-title">Kreativität trifft<br /><span class="gradient-text">Technik.</span></h2>
        <p class="about-text">
          Neben meiner Arbeit als Entwicklerin habe ich ein starkes kreatives Auge.
          Ich arbeite mit Blender für 3D-Modellierung und -Rendering, schneide Videos
          und fotografiere — diese Kombination aus technischem und kreativem Denken
          macht meine Arbeit einzigartig.
        </p>
        <div class="creative-pills">
          {#each creativeSkills as cs}
            <div class="creative-pill">
              <span class="creative-icon">{cs.icon}</span>
              <span>{cs.label}</span>
            </div>
          {/each}
        </div>
      </div>
      <div class="creative-preview">
        <div class="creative-img-wrap">
          <img
            src="/island_in_blender.png"
            alt="3D Island in Blender by Hera Valikaj"
            class="creative-img"
          />
          <div class="creative-img-actions">
            <button class="creative-action-btn" onclick={() => openLightbox('/island_in_blender.png')}>
               Vergrößern
            </button>
            <button class="creative-action-btn creative-action-video" onclick={openVideoModal}>
               Video
            </button>
          </div>
          <div class="creative-img-label">
            <span></span> Island — Blender 3D
          </div>
        </div>
      </div>
    </div>
  </section>


  <section class="about" id="about">
    <div class="about-left">
      <p class="section-label">Über mich</p>
      <h2 class="section-title">Über mich<br />About me</h2>

      <p class="about-text">
        Mit 19 Jahren habe ich bereits während meiner Schulzeit an der HTL Shkoder viel Erfahrung mit Datenbanken gesammelt und meine Diplomarbeit in JavaScript geschrieben. Ich entwickle Full-Stack-Webanwendungen, von der Datenbank bis zur Benutzeroberfläche. Mein Fokus liegt auf Websites und Webshops, meist mit JavaScript und React.
      </p>
      <p class="about-text">
        Ich bin eine kommunikative Person, die sich vollständig in jede Aufgabe hineinstürzt.
        Wachstum am Arbeitsplatz ist mir wichtig. Ich lerne schnell, arbeite gewissenhaft
        und bringe echte Leidenschaft mit.
      </p>

      <div class="languages">
        {#each languages as lang}
          <span class="lang-pill">{lang}</span>
        {/each}
      </div>

      <div class="skills-wrap">
        {#each skills as skill}
          <span class="skill-pill">{skill}</span>
        {/each}
      </div>
    </div>
    <div class="about-right">
      <div class="about-card">
        <div class="about-card-inner">
    
          <img src="/hera_hd.PNG" alt="Hera Valikaj" class="about-photo-placeholder" style="object-fit: cover; object-position: center top;" />
          <div class="about-card-detail">
            <span class="about-name">Hera Valikaj</span>
            <span class="about-role">Full-Stack Developer · 19</span>
          </div>
        </div>
        <div class="about-floating f1"> Databases</div>
        <div class="about-floating f2"> React</div>
        <div class="about-floating f3"> Offen für Stellen</div>
      </div>
    </div>
  </section>


  <section class="contact" id="contact">
    <div class="contact-inner">
      <div class="contact-orb"></div>
      <p class="section-label" style="color: rgba(255,255,255,0.5);">Lass uns reden</p>
      <h2 class="contact-title">Let´s Talk<br />Ich hab den Code.</h2>
      <p class="contact-sub">
        Ich bin offen für Freelance-Projekte, Werkstudentenstellen und Vollzeitrollen —
        auf Deutsch oder Englisch.
      </p>
      <a href="mailto:hera@email.com" class="contact-btn">Nachricht schreiben ↗</a>
    </div>
  </section>


  <footer>
    <span class="nav-logo">HV<span class="dot">.</span></span>
    <p>Gebaut mit SvelteKit · Hera Valikaj · 2025</p>
  </footer>

</div>

<style>
  :global(*) { box-sizing: border-box; margin: 0; padding: 0; }
  :global(html) { scroll-behavior: smooth; }
  :global(body) {
    background: #09090b;
    color: #f0f0f0;
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
    overflow-x: hidden;
  }


  .lightbox-overlay {
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,0.9); backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .modal-close {
    position: fixed; top: 1.5rem; right: 1.5rem;
    background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
    color: #fff; font-size: 16px; width: 40px; height: 40px;
    border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
    z-index: 10000;
  }
  .modal-close:hover { background: rgba(255,255,255,0.2); }
  .lightbox-img {
    max-width: 90vw; max-height: 88vh; border-radius: 12px;
    box-shadow: 0 40px 120px rgba(0,0,0,0.7);
    animation: zoomIn 0.25s cubic-bezier(0.34,1.56,0.64,1);
    cursor: default;
  }
  @keyframes zoomIn { from{transform:scale(0.88);opacity:0} to{transform:scale(1);opacity:1} }
  .video-modal-wrap {
    max-width: 90vw; max-height: 88vh;
    border-radius: 12px; overflow: hidden;
    box-shadow: 0 40px 120px rgba(0,0,0,0.7);
    animation: zoomIn 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
  .lightbox-video {
    width: 90vw; max-width: 960px; max-height: 80vh;
    display: block; border-radius: 12px;
  }

  .page { opacity: 0; transform: translateY(12px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .page.mounted { opacity: 1; transform: translateY(0); }

  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.25rem 2.5rem;
    transition: background 0.3s ease, border-color 0.3s ease;
    border-bottom: 1px solid transparent;
  }
  nav.scrolled { background: rgba(9,9,11,0.88); backdrop-filter: blur(20px); border-color: rgba(255,255,255,0.07); }
  .nav-logo { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -0.5px; }
  .dot { color: #7F77DD; }
  .nav-links { display: flex; align-items: center; gap: 2rem; }
  .nav-links a { color: rgba(255,255,255,0.55); text-decoration: none; font-size: 14px; transition: color 0.2s; }
  .nav-links a:hover { color: #fff; }
  .nav-cta { background: #fff !important; color: #09090b !important; padding: 8px 20px; border-radius: 100px; font-weight: 600; font-size: 13px !important; }
  .nav-cta:hover { opacity: 0.85; }

  .hero {
    min-height: 100vh; display: flex; align-items: center; justify-content: space-between;
    padding: 8rem 2.5rem 4rem; position: relative; overflow: hidden;
    max-width: 1200px; margin: 0 auto; gap: 4rem;
  }
  .hero-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
  .orb { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.25; }
  .orb-1 { width: 520px; height: 520px; background: #7F77DD; top: -160px; left: -120px; animation: float1 13s ease-in-out infinite; }
  .orb-2 { width: 420px; height: 420px; background: #1D9E75; bottom: -60px; right: -120px; animation: float2 16s ease-in-out infinite; }
  .orb-3 { width: 280px; height: 280px; background: #D4537E; top: 50%; left: 50%; animation: float3 11s ease-in-out infinite; }
  .grid-lines {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  @keyframes float1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(45px,35px) scale(1.06)} }
  @keyframes float2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-35px,-45px) scale(1.08)} }
  @keyframes float3 { 0%,100%{transform:translate(-50%,-50%) scale(1)} 50%{transform:translate(-50%,-50%) scale(1.18)} }

  .hero-content { position: relative; z-index: 1; flex: 1; max-width: 580px; }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    padding: 6px 16px; border-radius: 100px; font-size: 13px;
    color: rgba(255,255,255,0.65); margin-bottom: 1.5rem; backdrop-filter: blur(10px);
  }
  .badge-dot { width: 7px; height: 7px; background: #1D9E75; border-radius: 50%; animation: pulse 2s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(29,158,117,0.6)} 50%{box-shadow:0 0 0 5px rgba(29,158,117,0)} }

  .hero-title { font-size: clamp(38px,5vw,66px); font-weight: 700; line-height: 1.08; letter-spacing: -2.5px; color: #fff; margin-bottom: 1.25rem; }
  .gradient-text { background: linear-gradient(135deg,#7F77DD 0%,#5DCAA5 45%,#ED93B1 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
  .hero-sub { font-size: 16px; color: rgba(255,255,255,0.5); line-height: 1.75; margin-bottom: 2.5rem; max-width: 500px; }
  .hero-actions { display: flex; gap: 12px; margin-bottom: 3rem; flex-wrap: wrap; }
  .btn-primary { background: #fff; color: #09090b; padding: 13px 26px; border-radius: 100px; text-decoration: none; font-size: 14px; font-weight: 600; transition: opacity 0.2s, transform 0.2s; }
  .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); }
  .btn-ghost { border: 1px solid rgba(255,255,255,0.15); color: rgba(255,255,255,0.65); padding: 13px 26px; border-radius: 100px; text-decoration: none; font-size: 14px; font-weight: 500; transition: border-color 0.2s, color 0.2s, transform 0.2s; }
  .btn-ghost:hover { border-color: rgba(255,255,255,0.35); color: #fff; transform: translateY(-2px); }
  .hero-stats { display: flex; align-items: center; gap: 1.5rem; }
  .stat { display: flex; flex-direction: column; gap: 2px; }
  .stat-num { font-size: 22px; font-weight: 700; color: #fff; letter-spacing: -0.5px; }
  .stat-label { font-size: 12px; color: rgba(255,255,255,0.38); }
  .stat-divider { width: 1px; height: 32px; background: rgba(255,255,255,0.1); }

  .hero-photo-wrap { position: relative; z-index: 1; flex-shrink: 0; }
  .photo-frame { position: relative; width: 320px; height: 390px; }


  .photo-placeholder {
    width: 100%; height: 100%; border-radius: 24px;
    display: block;
    border: 1px solid rgba(255,255,255,0.07);
  }

  .photo-ring { position: absolute; inset: -10px; border-radius: 32px; border: 1px solid rgba(127,119,221,0.25); animation: ringPulse 3.5s ease-in-out infinite; pointer-events: none; }
  @keyframes ringPulse { 0%,100%{opacity:0.25;transform:scale(1)} 50%{opacity:0.55;transform:scale(1.015)} }
  .photo-card { position: absolute; background: rgba(18,18,22,0.92); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 9px 15px; font-size: 12px; font-weight: 500; color: #fff; display: flex; align-items: center; gap: 7px; white-space: nowrap; }
  .card-stack-1 { bottom: 36px; left: -32px; animation: cardFloat1 4s ease-in-out infinite; }
  .card-stack-2 { top: 44px; right: -28px; animation: cardFloat2 5.5s ease-in-out infinite; }
  @keyframes cardFloat1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
  @keyframes cardFloat2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(9px)} }

  .ticker-wrap { border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); overflow: hidden; padding: 14px 0; background: rgba(255,255,255,0.015); }
  .ticker { display: flex; animation: ticker 28s linear infinite; width: max-content; }
  .ticker-item { font-size: 13px; color: rgba(255,255,255,0.3); font-weight: 500; padding: 0 1rem; letter-spacing: 0.02em; }
  .ticker-dot { color: rgba(255,255,255,0.12); font-size: 13px; }
  @keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-33.333%)} }

  .projects { max-width: 1200px; margin: 0 auto; padding: 7rem 2.5rem; position: relative; z-index: 1; }
  .section-header { margin-bottom: 3rem; }
  .section-label { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.3); margin-bottom: 0.5rem; }
  .section-title { font-size: clamp(28px,3.5vw,46px); font-weight: 700; color: #fff; letter-spacing: -1.5px; line-height: 1.1; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px,1fr)); gap: 1.25rem; }

  .proj-card {
    all: unset; display: block;
    background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px; overflow: hidden; cursor: pointer;
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    animation: fadeUp 0.5s ease both;
    position: relative;
  }
  .proj-card.no-link { cursor: default; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  .proj-card:hover { transform: translateY(-7px); border-color: rgba(255,255,255,0.14); box-shadow: 0 24px 64px rgba(0,0,0,0.45); }
  .proj-card.no-link:hover { transform: translateY(-3px); }
  .proj-card:hover .proj-overlay { opacity: 1; }


  .diploma-card { border-color: rgba(37,99,235,0.3); }
  .diploma-card:hover { border-color: rgba(37,99,235,0.6); box-shadow: 0 24px 64px rgba(37,99,235,0.2); }
  .diploma-ribbon {
    position: absolute; top: 14px; left: 14px; z-index: 10;
    background: rgba(37,99,235,0.85); backdrop-filter: blur(8px);
    color: #fff; font-size: 11px; font-weight: 600;
    padding: 4px 12px; border-radius: 100px;
    border: 1px solid rgba(147,197,253,0.3);
    letter-spacing: 0.03em;
  }
  .diploma-badge { font-weight: 600 !important; }
  .diploma-globe {
    position: absolute; display: flex; align-items: center; justify-content: center;
    width: 80px; height: 80px;
  }
  .globe-ring {
    position: absolute; width: 70px; height: 70px; border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.15);
    animation: spin 8s linear infinite;
  }
  .globe-ring.r2 {
    width: 50px; height: 50px;
    border-color: rgba(255,255,255,0.1);
    animation-direction: reverse; animation-duration: 5s;
  }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  .globe-icon { font-size: 26px; position: relative; z-index: 1; }

  .proj-banner { height: 190px; background: var(--card-color); position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .proj-screenshot { width: 100%; height: 100%; object-fit: cover; display: block; }
  .proj-blob { position: absolute; border-radius: 50%; opacity: 0.5; }
  .b1 { width: 200px; height: 200px; background: var(--card-dark); top: -60px; right: -50px; }
  .b2 { width: 100px; height: 100px; background: var(--card-accent); bottom: -30px; left: 20px; opacity: 0.35; }
  .b3 { width: 60px; height: 60px; background: var(--card-dark); top: 20px; left: 40px; opacity: 0.3; }

  .proj-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; backdrop-filter: blur(6px); }
  .blender-overlay { opacity: 0; }
  .proj-card:hover .blender-overlay { opacity: 1; }
  .blender-actions { display: flex; flex-direction: column; gap: 10px; align-items: center; }
  .blender-btn {
    all: unset; cursor: pointer;
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);
    color: #fff; font-size: 13px; font-weight: 600;
    padding: 9px 20px; border-radius: 100px; white-space: nowrap;
    transition: background 0.2s, transform 0.15s;
    backdrop-filter: blur(10px);
  }
  .blender-btn:hover { background: rgba(255,255,255,0.22); transform: scale(1.04); }
  .blender-btn-video { background: rgba(29,158,117,0.35); border-color: rgba(93,202,165,0.4); }
  .blender-btn-video:hover { background: rgba(29,158,117,0.55); }

  .proj-open { color: #fff; font-size: 14px; font-weight: 600; letter-spacing: 0.03em; }

  .proj-body { padding: 1.1rem 1.25rem 1.3rem; }
  .proj-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .proj-name { font-size: 15px; font-weight: 600; color: #fff; flex: 1; }
  .proj-badge { font-size: 11px; font-weight: 500; padding: 3px 10px; border-radius: 20px; }
  .creative-badge { background: rgba(29,158,117,0.15); color: #5DCAA5; border: 1px solid rgba(29,158,117,0.25); }
  .proj-desc { font-size: 13px; color: rgba(255,255,255,0.42); line-height: 1.62; margin-bottom: 14px; }
  .proj-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .proj-tag { font-size: 11px; color: rgba(255,255,255,0.38); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.07); padding: 3px 9px; border-radius: 4px; }

  .blender-card-actions { display: flex; gap: 8px; margin-top: 12px; }
  .blender-card-btn {
    all: unset; cursor: pointer;
    flex: 1; text-align: center;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.65); font-size: 12px; font-weight: 500;
    padding: 7px 12px; border-radius: 8px;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }
  .blender-card-btn:hover { background: rgba(255,255,255,0.1); color: #fff; border-color: rgba(255,255,255,0.2); }
  .blender-card-btn-video { background: rgba(29,158,117,0.1); border-color: rgba(93,202,165,0.2); color: #5DCAA5; }
  .blender-card-btn-video:hover { background: rgba(29,158,117,0.2); border-color: rgba(93,202,165,0.4); }

  .creative { max-width: 1200px; margin: 0 auto; padding: 2rem 2.5rem 7rem; position: relative; z-index: 1; }
  .creative-inner { display: flex; gap: 5rem; align-items: center; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 24px; padding: 3.5rem; }
  .creative-text { flex: 1; }
  .about-text { font-size: 15px; color: rgba(255,255,255,0.48); line-height: 1.82; margin-top: 1.25rem; }
  .creative-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 2rem; }
  .creative-pill { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); padding: 8px 16px; border-radius: 100px; font-size: 13px; color: rgba(255,255,255,0.65); font-weight: 500; }
  .creative-icon { font-size: 16px; }
  .creative-preview { flex-shrink: 0; }
  .creative-img-wrap { position: relative; width: 340px; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); }
  .creative-img { width: 100%; display: block; aspect-ratio: 4/3; object-fit: cover; }
  .creative-img-label { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.75), transparent); padding: 3rem 1rem 0.75rem; font-size: 12px; color: rgba(255,255,255,0.75); font-weight: 500; display: flex; align-items: center; gap: 6px; pointer-events: none; }
  .creative-img-actions {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 0.75rem 0.75rem 2.5rem;
    display: flex; gap: 8px; z-index: 2;
  }
  .creative-action-btn {
    all: unset; cursor: pointer; flex: 1; text-align: center;
    background: rgba(0,0,0,0.55); backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.15);
    color: #fff; font-size: 12px; font-weight: 600;
    padding: 8px 12px; border-radius: 8px;
    transition: background 0.2s;
  }
  .creative-action-btn:hover { background: rgba(0,0,0,0.75); }
  .creative-action-video { background: rgba(29,158,117,0.4); border-color: rgba(93,202,165,0.3); }
  .creative-action-video:hover { background: rgba(29,158,117,0.6); }


  .about { max-width: 1200px; margin: 0 auto; padding: 7rem 2.5rem; display: flex; gap: 6rem; align-items: center; position: relative; z-index: 1; }
  .about-left { flex: 1; }
  .languages { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2rem; }
  .lang-pill { font-size: 12px; color: rgba(255,255,255,0.75); background: rgba(127,119,221,0.12); border: 1px solid rgba(127,119,221,0.25); padding: 6px 14px; border-radius: 100px; font-weight: 500; }
  .skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 1rem; }
  .skill-pill { font-size: 12px; color: rgba(255,255,255,0.55); background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); padding: 5px 12px; border-radius: 100px; transition: background 0.2s, color 0.2s, border-color 0.2s; }
  .skill-pill:hover { background: rgba(127,119,221,0.15); color: #AFA9EC; border-color: rgba(127,119,221,0.3); }
  .about-right { flex-shrink: 0; }
  .about-card { position: relative; width: 280px; height: 350px; }
  .about-card-inner { width: 100%; height: 100%; background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 22px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 1.4rem; gap: 4px; }


  .about-photo-placeholder {
    position: absolute; inset: 0; bottom: 85px;
    width: 100%; height: calc(100% - 85px);
    display: block;
  }

  .about-card-detail { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; }
  .about-name { font-size: 15px; font-weight: 600; color: #fff; }
  .about-role { font-size: 12px; color: rgba(255,255,255,0.38); }
  .about-floating { position: absolute; background: rgba(14,14,18,0.92); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.09); border-radius: 10px; padding: 7px 13px; font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.78); white-space: nowrap; }
  .f1 { top: 18px; left: -44px; animation: cardFloat1 4s ease-in-out infinite; }
  .f2 { bottom: 70px; right: -44px; animation: cardFloat2 5.5s ease-in-out infinite; }
  .f3 { bottom: 14px; left: -34px; font-size: 11px; animation: cardFloat1 6.5s ease-in-out infinite; }

  .contact { margin: 2rem 2.5rem 0; position: relative; z-index: 1; }
  .contact-inner { background: linear-gradient(135deg,rgba(127,119,221,0.13) 0%,rgba(212,83,126,0.08) 100%); border: 1px solid rgba(255,255,255,0.07); border-radius: 28px; padding: 5.5rem 3rem; text-align: center; position: relative; overflow: hidden; max-width: 1150px; margin: 0 auto; }
  .contact-orb { position: absolute; width: 500px; height: 500px; background: rgba(127,119,221,0.15); border-radius: 50%; filter: blur(100px); top: -150px; left: 50%; transform: translateX(-50%); pointer-events: none; }
  .contact-title { font-size: clamp(28px,4vw,54px); font-weight: 700; color: #fff; letter-spacing: -2px; line-height: 1.1; margin-bottom: 1rem; position: relative; }
  .contact-sub { font-size: 16px; color: rgba(255,255,255,0.42); margin-bottom: 2.5rem; position: relative; max-width: 500px; margin-left: auto; margin-right: auto; line-height: 1.65; }
  .contact-btn { display: inline-flex; align-items: center; background: #fff; color: #09090b; padding: 15px 34px; border-radius: 100px; text-decoration: none; font-size: 14px; font-weight: 600; position: relative; transition: opacity 0.2s, transform 0.2s; }
  .contact-btn:hover { opacity: 0.88; transform: translateY(-2px); }

  footer { max-width: 1200px; margin: 3rem auto 0; padding: 2rem 2.5rem; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.05); position: relative; z-index: 1; }
  footer p { font-size: 13px; color: rgba(255,255,255,0.22); }

  @media (max-width: 768px) {
    nav { padding: 1rem 1.25rem; }
    .nav-links a:not(.nav-cta) { display: none; }
    .hero { flex-direction: column; padding: 6rem 1.25rem 3rem; min-height: auto; gap: 2.5rem; }
    .hero-photo-wrap { order: -1; }
    .photo-frame { width: 260px; height: 310px; }
    .card-stack-1 { left: -10px; }
    .card-stack-2 { right: -10px; }
    .projects { padding: 4rem 1.25rem; }
    .creative { padding: 1rem 1.25rem 4rem; }
    .creative-inner { flex-direction: column; padding: 2rem; gap: 2rem; }
    .creative-img-wrap { width: 100%; }
    .about { flex-direction: column; padding: 4rem 1.25rem; gap: 3rem; }
    .about-right { display: none; }
    .contact { margin: 2rem 1rem 0; }
    .contact-inner { padding: 3rem 1.5rem; }
    footer { padding: 1.5rem 1.25rem; }
    .lightbox-video { width: 95vw; }
  }
</style>