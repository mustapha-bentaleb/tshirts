<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

</head>
<body>

<hr>

<h1>👕 ThreadCraft</h1>
<p><strong>Plateforme moderne de personnalisation et de partage de T-Shirts</strong></p>
<p><em>Créez, personnalisez, partagez — le tout en 3D.</em></p>

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat&logo=springboot&logoColor=white" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white" alt="JWT">
  <img src="https://img.shields.io/badge/Licence-Éducative-orange?style=flat" alt="Licence">
</p>

<hr>

<h2>🚀 Présentation</h2>

<p>ThreadCraft est une application web full stack permettant aux utilisateurs de :</p>

<ul>
  <li>Créer et personnaliser des T-Shirts</li>
  <li>Publier leurs créations dans une communauté</li>
  <li>Aimer et commenter les designs des autres</li>
  <li>Visualiser les modèles en <strong>3D interactif</strong></li>
  <li>Gérer leur profil et leur historique</li>
</ul>

<hr>

<h2>🧰 Technologies utilisées</h2>

<h3>Frontend</h3>
<table>
  <thead>
    <tr><th>Technologie</th><th>Usage</th></tr>
  </thead>
  <tbody>
    <tr><td>React</td><td>Composants, Context, React Router</td></tr>
    <tr><td>Axios</td><td>Client HTTP &amp; intercepteurs</td></tr>
    <tr><td>React Hot Toast</td><td>Notifications UI</td></tr>
    <tr><td>Three.js</td><td>Rendu 3D WebGL</td></tr>
  </tbody>
</table>

<h3>Backend</h3>
<table>
  <thead>
    <tr><th>Technologie</th><th>Usage</th></tr>
  </thead>
  <tbody>
    <tr><td>Spring Boot</td><td>REST API, logique métier</td></tr>
    <tr><td>Spring Security</td><td>Sécurisation des routes</td></tr>
    <tr><td>JWT</td><td>Authentification stateless</td></tr>
    <tr><td>MySQL</td><td>Base de données relationnelle</td></tr>
  </tbody>
</table>

<hr>

<h2>🖼️ Fonctionnalités</h2>

<h3>👤 Authentification</h3>
<ul>
  <li>Inscription &amp; Connexion sécurisée</li>
  <li>JWT Authentication</li>
  <li>Gestion du profil utilisateur</li>
  <li>Protection des routes</li>
</ul>

<h3>👕 Gestion des T-Shirts</h3>
<ul>
  <li>Création, modification, suppression</li>
  <li>Affichage détaillé</li>
  <li>Aperçu 3D interactif</li>
</ul>

<h3>❤️ Interactions sociales</h3>
<ul>
  <li>Système de likes</li>
  <li>Commentaires</li>
  <li>Historique des créations par utilisateur</li>
</ul>

<h3>🛠️ Administration</h3>
<ul>
  <li>Gestion des utilisateurs</li>
  <li>Modération des contenus</li>
  <li>Tableau de bord admin</li>
</ul>

<hr>

<h2>⚙️ Installation</h2>

<h3>1️⃣ Cloner le projet</h3>
<pre><code>git clone https://github.com/your-username/tshirt-platform.git
cd tshirt-platform</code></pre>

<h3>2️⃣ Configurer le Backend</h3>
<p>Modifier <code>application.properties</code> :</p>
<pre><code>spring.datasource.url=jdbc:mysql://localhost:3306/projetdb
spring.datasource.username=root
spring.datasource.password=</code></pre>

<p>Lancer le serveur :</p>
<pre><code>./mvnw spring-boot:run</code></pre>

<h3>3️⃣ Lancer le Frontend</h3>
<pre><code>cd frontend
npm install
npm run dev</code></pre>

<hr>

<h2>🔐 Sécurité</h2>
<ul>
  <li>JWT Authentication (token stateless)</li>
  <li>Spring Security sur tous les endpoints</li>
  <li>Validation des données API</li>
  <li>Protection des routes côté frontend</li>
</ul>

<hr>

<h2>📈 Roadmap</h2>

<table>
  <thead>
    <tr><th>Fonctionnalité</th><th>Statut</th></tr>
  </thead>
  <tbody>
    <tr><td>Génération AI de designs</td><td>🔴 Priorité haute</td></tr>
    <tr><td>Paiement en ligne (Stripe)</td><td>🔴 Priorité haute</td></tr>
    <tr><td>Marketplace entre créateurs</td><td>🟡 Planifié</td></tr>
    <tr><td>Application mobile React Native</td><td>🟡 Planifié</td></tr>
    <tr><td>Chat en temps réel (WebSocket)</td><td>⚪ À venir</td></tr>
    <tr><td>Système de commandes complet</td><td>⚪ À venir</td></tr>
  </tbody>
</table>

<hr>

<h2>🤝 Contribution</h2>

<p>Les contributions sont les bienvenues !</p>
<pre><code>git checkout -b feature/ma-feature
git commit -m "feat: description claire"
git push origin feature/ma-feature</code></pre>
<p>Ensuite ouvrez une <strong>Pull Request</strong>.</p>

<hr>

<h2>📄 Licence</h2>
<p>Projet développé à des fins <strong>éducatives</strong> et <strong>professionnelles</strong>.</p>

<hr>

<h2>👨‍💻 Auteur</h2>

<blockquote>
  <p><strong>Mustapha Bentaleb</strong><br>
  Étudiant en développement Web, Mobile &amp; AI<br>
  Passionné par le développement Full Stack<br>
  Intéressé par les technologies modernes<br>
  Créateur de projets innovants</p>
</blockquote>

<hr>

<p><em>ThreadCraft · 2025</em></p>

</body>
</html>
