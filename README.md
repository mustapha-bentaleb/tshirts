<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ThreadCraft — README</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0d0d0d;
    --paper: #f5f2ed;
    --accent: #ff4d1c;
    --accent2: #0057ff;
    --muted: #8a8680;
    --border: rgba(13,13,13,0.12);
    --card: #ffffff;
    --tag-bg: #0d0d0d;
    --tag-fg: #f5f2ed;
    --mono: 'DM Mono', monospace;
    --sans: 'Syne', sans-serif;
  }

  html { background: var(--paper); color: var(--ink); font-family: var(--sans); scroll-behavior: smooth; }

  body { max-width: 900px; margin: 0 auto; padding: 0 2rem 6rem; }

  /* ── HERO ── */
  .hero {
    padding: 5rem 0 3rem;
    border-bottom: 1.5px solid var(--ink);
    position: relative;
    overflow: hidden;
  }
  .hero-label {
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1.2rem;
  }
  .hero-title {
    font-size: clamp(3.5rem, 9vw, 7rem);
    font-weight: 800;
    line-height: 0.92;
    letter-spacing: -0.03em;
    text-transform: uppercase;
  }
  .hero-title .accent { color: var(--accent); }
  .hero-sub {
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--muted);
    margin-top: 1.8rem;
    max-width: 500px;
    line-height: 1.7;
    font-weight: 300;
  }
  .hero-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 2rem;
  }
  .badge {
    font-family: var(--mono);
    font-size: 0.7rem;
    font-weight: 500;
    padding: 0.3rem 0.75rem;
    border-radius: 2px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .badge-dark { background: var(--ink); color: var(--paper); }
  .badge-outline { background: transparent; border: 1px solid var(--ink); color: var(--ink); }
  .badge-accent { background: var(--accent); color: white; }
  .badge-blue { background: var(--accent2); color: white; }

  .hero-number {
    position: absolute;
    right: 0; top: 4rem;
    font-size: 14rem;
    font-weight: 800;
    color: rgba(13,13,13,0.04);
    line-height: 1;
    pointer-events: none;
    user-select: none;
    letter-spacing: -0.05em;
  }

  /* ── SECTION ── */
  section { padding: 3.5rem 0; border-bottom: 1px solid var(--border); }
  .section-tag {
    font-family: var(--mono);
    font-size: 0.68rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
  .section-tag::before {
    content: '';
    display: block;
    width: 18px;
    height: 1px;
    background: var(--muted);
  }
  h2 {
    font-size: 1.9rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    margin-bottom: 1.5rem;
  }

  /* ── TECH STACK ── */
  .stack-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--ink);
    border: 1.5px solid var(--ink);
    margin-top: 1.5rem;
  }
  .stack-cell {
    background: var(--paper);
    padding: 1.5rem 1.25rem;
    position: relative;
  }
  .stack-cell:hover { background: var(--ink); color: var(--paper); transition: 0.15s; }
  .stack-cell:hover .stack-sub { color: rgba(245,242,237,0.5); }
  .stack-name {
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .stack-icon { font-size: 1.3rem; }
  .stack-sub {
    font-family: var(--mono);
    font-size: 0.72rem;
    color: var(--muted);
    margin-top: 0.4rem;
    font-weight: 300;
  }
  .stack-tag {
    position: absolute;
    top: 1rem; right: 1rem;
    font-family: var(--mono);
    font-size: 0.6rem;
    padding: 0.2rem 0.5rem;
    border-radius: 1px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  /* ── FEATURES ── */
  .features-list { display: flex; flex-direction: column; gap: 0; margin-top: 1.5rem; }
  .feature-row {
    display: flex;
    align-items: flex-start;
    gap: 1.5rem;
    padding: 1.2rem 0;
    border-bottom: 1px solid var(--border);
    position: relative;
  }
  .feature-row:first-child { border-top: 1px solid var(--border); }
  .feature-num {
    font-family: var(--mono);
    font-size: 0.7rem;
    color: var(--muted);
    min-width: 28px;
    padding-top: 0.15rem;
  }
  .feature-icon-wrap {
    width: 40px; height: 40px;
    border: 1px solid var(--border);
    border-radius: 3px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem;
    flex-shrink: 0;
    background: white;
  }
  .feature-body { flex: 1; }
  .feature-title { font-size: 0.95rem; font-weight: 700; margin-bottom: 0.2rem; }
  .feature-desc { font-family: var(--mono); font-size: 0.75rem; color: var(--muted); font-weight: 300; line-height: 1.6; }
  .feature-tags { display: flex; gap: 0.4rem; margin-top: 0.5rem; flex-wrap: wrap; }
  .mini-tag {
    font-family: var(--mono);
    font-size: 0.6rem;
    padding: 0.15rem 0.5rem;
    border: 1px solid var(--border);
    border-radius: 2px;
    color: var(--muted);
    letter-spacing: 0.05em;
  }

  /* ── STRUCTURE ── */
  .file-tree {
    font-family: var(--mono);
    font-size: 0.8rem;
    line-height: 1.9;
    background: var(--ink);
    color: var(--paper);
    padding: 2rem;
    border-radius: 4px;
    margin-top: 1.5rem;
    position: relative;
  }
  .file-tree .dir { color: var(--accent); font-weight: 500; }
  .file-tree .file { color: #a8c4ff; }
  .file-tree .comment { color: rgba(245,242,237,0.35); }
  .tree-header {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(245,242,237,0.35);
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(245,242,237,0.1);
  }

  /* ── INSTALL ── */
  .steps { display: flex; flex-direction: column; gap: 1.5rem; margin-top: 1.5rem; }
  .step {
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
  }
  .step-num {
    font-family: var(--mono);
    font-size: 0.65rem;
    font-weight: 500;
    background: var(--ink);
    color: var(--paper);
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    letter-spacing: 0.05em;
  }
  .step-body { flex: 1; }
  .step-title { font-size: 0.9rem; font-weight: 700; margin-bottom: 0.5rem; }
  .code-block {
    font-family: var(--mono);
    font-size: 0.75rem;
    background: #f0ede6;
    border: 1px solid var(--border);
    border-left: 3px solid var(--accent);
    padding: 0.75rem 1rem;
    border-radius: 2px;
    line-height: 1.7;
    color: #2a2520;
    margin-top: 0.4rem;
    white-space: pre-wrap;
  }
  .code-block .cmd { color: var(--accent2); }
  .code-block .key { color: var(--muted); }

  /* ── ROADMAP ── */
  .roadmap-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-top: 1.5rem;
  }
  .roadmap-item {
    border: 1px solid var(--border);
    padding: 1.1rem 1.25rem;
    border-radius: 3px;
    position: relative;
    background: white;
  }
  .roadmap-item::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: var(--muted);
    border-radius: 3px 0 0 3px;
  }
  .roadmap-item.soon::before { background: var(--accent); }
  .roadmap-title { font-size: 0.85rem; font-weight: 700; }
  .roadmap-desc { font-family: var(--mono); font-size: 0.7rem; color: var(--muted); margin-top: 0.3rem; font-weight: 300; }
  .roadmap-status {
    font-family: var(--mono);
    font-size: 0.58rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-top: 0.6rem;
    color: var(--muted);
  }
  .roadmap-item.soon .roadmap-status { color: var(--accent); }

  /* ── AUTHOR ── */
  .author-card {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-top: 1.5rem;
    padding: 1.5rem;
    background: var(--ink);
    color: var(--paper);
    border-radius: 4px;
  }
  .author-avatar {
    width: 56px; height: 56px;
    border-radius: 50%;
    background: var(--accent);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem;
    font-weight: 800;
    flex-shrink: 0;
    letter-spacing: -0.02em;
  }
  .author-name { font-size: 1.05rem; font-weight: 700; }
  .author-title { font-family: var(--mono); font-size: 0.72rem; color: rgba(245,242,237,0.5); margin-top: 0.2rem; font-weight: 300; }
  .author-tags { display: flex; gap: 0.4rem; margin-top: 0.7rem; flex-wrap: wrap; }
  .author-tag {
    font-family: var(--mono);
    font-size: 0.6rem;
    padding: 0.2rem 0.55rem;
    border: 1px solid rgba(245,242,237,0.2);
    border-radius: 2px;
    letter-spacing: 0.06em;
    color: rgba(245,242,237,0.6);
  }

  /* ── FOOTER ── */
  .footer {
    padding: 2.5rem 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .footer-copy {
    font-family: var(--mono);
    font-size: 0.7rem;
    color: var(--muted);
    font-weight: 300;
  }
  .footer-copy strong { color: var(--ink); font-weight: 500; }

  @media (max-width: 600px) {
    .stack-grid { grid-template-columns: 1fr 1fr; }
    .roadmap-grid { grid-template-columns: 1fr; }
    .hero-number { display: none; }
  }
</style>
</head>
<body>

<!-- HERO -->
<div class="hero">
  <div class="hero-number">v1</div>
  <p class="hero-label">Open Source · Projet Full Stack · 2025</p>
  <h1 class="hero-title">Thread<br><span class="accent">Craft</span></h1>
  <p class="hero-sub">Plateforme moderne de personnalisation et de partage de T-Shirts. Créez, partagez, aimez — le tout en 3D.</p>
  <div class="hero-badges">
    <span class="badge badge-dark">React</span>
    <span class="badge badge-accent">Spring Boot</span>
    <span class="badge badge-blue">MySQL</span>
    <span class="badge badge-outline">JWT Auth</span>
    <span class="badge badge-outline">REST API</span>
    <span class="badge badge-outline">3D Preview</span>
  </div>
</div>

<!-- STACK -->
<section>
  <div class="section-tag">Stack technique</div>
  <h2>Technologies utilisées</h2>
  <div class="stack-grid">
    <div class="stack-cell">
      <span class="stack-tag badge badge-accent">Frontend</span>
      <div class="stack-name"><span class="stack-icon">⚛</span> React</div>
      <div class="stack-sub">Composants · Context · Router</div>
    </div>
    <div class="stack-cell">
      <span class="stack-tag badge badge-dark">Backend</span>
      <div class="stack-name"><span class="stack-icon">🍃</span> Spring Boot</div>
      <div class="stack-sub">REST API · Spring Security</div>
    </div>
    <div class="stack-cell">
      <span class="stack-tag badge badge-blue">Base de données</span>
      <div class="stack-name"><span class="stack-icon">🐬</span> MySQL</div>
      <div class="stack-sub">JPA · Hibernate · Migrations</div>
    </div>
    <div class="stack-cell">
      <div class="stack-name"><span class="stack-icon">🔐</span> JWT</div>
      <div class="stack-sub">Authentication · Token refresh</div>
    </div>
    <div class="stack-cell">
      <div class="stack-name"><span class="stack-icon">📡</span> Axios</div>
      <div class="stack-sub">HTTP Client · Intercepteurs</div>
    </div>
    <div class="stack-cell">
      <div class="stack-name"><span class="stack-icon">🧊</span> Three.js</div>
      <div class="stack-sub">Modèles 3D · Rendu WebGL</div>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section>
  <div class="section-tag">Fonctionnalités</div>
  <h2>Ce que la plateforme offre</h2>
  <div class="features-list">
    <div class="feature-row">
      <span class="feature-num">01</span>
      <div class="feature-icon-wrap">👤</div>
      <div class="feature-body">
        <div class="feature-title">Authentification complète</div>
        <div class="feature-desc">Inscription, connexion sécurisée, gestion de profil utilisateur avec JWT et Spring Security.</div>
        <div class="feature-tags">
          <span class="mini-tag">JWT</span>
          <span class="mini-tag">Spring Security</span>
          <span class="mini-tag">Protected Routes</span>
        </div>
      </div>
    </div>
    <div class="feature-row">
      <span class="feature-num">02</span>
      <div class="feature-icon-wrap">👕</div>
      <div class="feature-body">
        <div class="feature-title">Gestion des T-Shirts</div>
        <div class="feature-desc">Création, modification, suppression et affichage détaillé des designs avec aperçu 3D interactif.</div>
        <div class="feature-tags">
          <span class="mini-tag">CRUD complet</span>
          <span class="mini-tag">Upload image</span>
          <span class="mini-tag">3D viewer</span>
        </div>
      </div>
    </div>
    <div class="feature-row">
      <span class="feature-num">03</span>
      <div class="feature-icon-wrap">❤️</div>
      <div class="feature-body">
        <div class="feature-title">Interactions sociales</div>
        <div class="feature-desc">Système de likes, commentaires et historique des créations par utilisateur.</div>
        <div class="feature-tags">
          <span class="mini-tag">Likes</span>
          <span class="mini-tag">Commentaires</span>
          <span class="mini-tag">Feed</span>
        </div>
      </div>
    </div>
    <div class="feature-row">
      <span class="feature-num">04</span>
      <div class="feature-icon-wrap">🛠</div>
      <div class="feature-body">
        <div class="feature-title">Panneau d'administration</div>
        <div class="feature-desc">Gestion des utilisateurs, des contenus et tableau de bord statistiques pour les admins.</div>
        <div class="feature-tags">
          <span class="mini-tag">Dashboard</span>
          <span class="mini-tag">User management</span>
          <span class="mini-tag">Modération</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- STRUCTURE -->
<section>
  <div class="section-tag">Architecture</div>
  <h2>Structure du projet</h2>
  <div class="file-tree">
    <div class="tree-header">// project root</div>
<span class="dir">project/</span>
├── <span class="dir">frontend/</span>
│   ├── <span class="dir">components/</span>      <span class="comment"># UI réutilisables</span>
│   ├── <span class="dir">pages/</span>           <span class="comment"># Vues principales</span>
│   ├── <span class="dir">context/</span>         <span class="comment"># Auth & état global</span>
│   ├── <span class="dir">api/</span>             <span class="comment"># Couche Axios</span>
│   └── <span class="dir">assets/</span>          <span class="comment"># Images & styles</span>
│
├── <span class="dir">backend/</span>
│   ├── <span class="dir">controllers/</span>     <span class="comment"># Endpoints REST</span>
│   ├── <span class="dir">services/</span>        <span class="comment"># Logique métier</span>
│   ├── <span class="dir">repositories/</span>    <span class="comment"># Accès BDD</span>
│   ├── <span class="dir">entities/</span>        <span class="comment"># Modèles JPA</span>
│   └── <span class="dir">config/</span>          <span class="comment"># Security & JWT</span>
│
└── <span class="dir">database/</span>           <span class="comment"># Scripts SQL</span>
  </div>
</section>

<!-- INSTALL -->
<section>
  <div class="section-tag">Installation</div>
  <h2>Démarrage rapide</h2>
  <div class="steps">
    <div class="step">
      <div class="step-num">01</div>
      <div class="step-body">
        <div class="step-title">Cloner le dépôt</div>
        <div class="code-block"><span class="cmd">git</span> clone https://github.com/your-username/tshirt-platform.git
<span class="cmd">cd</span> tshirt-platform</div>
      </div>
    </div>
    <div class="step">
      <div class="step-num">02</div>
      <div class="step-body">
        <div class="step-title">Configurer et lancer le backend</div>
        <div class="code-block"><span class="comment"># Modifier application.properties</span>
<span class="key">spring.datasource.url</span>=jdbc:mysql://localhost:3306/projetdb
<span class="key">spring.datasource.username</span>=root
<span class="key">spring.datasource.password</span>=

<span class="comment"># Démarrer Spring Boot</span>
<span class="cmd">./mvnw</span> spring-boot:run</div>
      </div>
    </div>
    <div class="step">
      <div class="step-num">03</div>
      <div class="step-body">
        <div class="step-title">Lancer le frontend</div>
        <div class="code-block"><span class="cmd">cd</span> frontend
<span class="cmd">npm</span> install
<span class="cmd">npm</span> run dev</div>
      </div>
    </div>
  </div>
</section>

<!-- ROADMAP -->
<section>
  <div class="section-tag">Roadmap</div>
  <h2>Améliorations futures</h2>
  <div class="roadmap-grid">
    <div class="roadmap-item soon">
      <div class="roadmap-title">Génération AI de designs</div>
      <div class="roadmap-desc">Création automatique de motifs via intelligence artificielle.</div>
      <div class="roadmap-status">— Priorité haute</div>
    </div>
    <div class="roadmap-item soon">
      <div class="roadmap-title">Paiement en ligne</div>
      <div class="roadmap-desc">Intégration Stripe pour la commande et la livraison.</div>
      <div class="roadmap-status">— Priorité haute</div>
    </div>
    <div class="roadmap-item">
      <div class="roadmap-title">Marketplace</div>
      <div class="roadmap-desc">Vente de designs entre créateurs de la communauté.</div>
      <div class="roadmap-status">— Planifié</div>
    </div>
    <div class="roadmap-item">
      <div class="roadmap-title">Application mobile</div>
      <div class="roadmap-desc">React Native pour iOS et Android.</div>
      <div class="roadmap-status">— Planifié</div>
    </div>
    <div class="roadmap-item">
      <div class="roadmap-title">Chat en temps réel</div>
      <div class="roadmap-desc">Messagerie communautaire via WebSocket.</div>
      <div class="roadmap-status">— À venir</div>
    </div>
    <div class="roadmap-item">
      <div class="roadmap-title">Système de commandes</div>
      <div class="roadmap-desc">Suivi et gestion complète du cycle de commande.</div>
      <div class="roadmap-status">— À venir</div>
    </div>
  </div>
</section>

<!-- CONTRIBUTION -->
<section>
  <div class="section-tag">Contribution</div>
  <h2>Contribuer au projet</h2>
  <div class="code-block" style="margin-top:1.5rem"><span class="comment"># Fork → Clone → Branche → Commit → Push → Pull Request</span>
<span class="cmd">git</span> checkout -b feature/ma-feature
<span class="cmd">git</span> commit -m "feat: description claire"
<span class="cmd">git</span> push origin feature/ma-feature</div>
</section>

<!-- AUTHOR -->
<section style="border-bottom: none;">
  <div class="section-tag">Auteur</div>
  <h2>Développé par</h2>
  <div class="author-card">
    <div class="author-avatar">MB</div>
    <div>
      <div class="author-name">Mustapha Bentaleb</div>
      <div class="author-title">Étudiant · Développement Web, Mobile & AI</div>
      <div class="author-tags">
        <span class="author-tag">Full Stack</span>
        <span class="author-tag">React</span>
        <span class="author-tag">Spring Boot</span>
        <span class="author-tag">Passionné d'innovation</span>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<div class="footer">
  <div class="footer-copy">Projet développé à des fins <strong>éducatives</strong> et <strong>professionnelles</strong> — Licence libre</div>
  <div class="footer-copy" style="font-size:0.65rem">ThreadCraft · 2025</div>
</div>

</body>
</html>
