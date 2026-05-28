/* ============================================================
   FICHIER JAVASCRIPT - PORTFOLIO MOHAMED TIDIANE BARRY
   Fonctionnalités :
   - Curseur personnalisé
   - Animation 3D Three.js en arrière-plan
   - Effet machine à écrire (typewriter)
   - Header qui change au scroll
   - Menu mobile hamburger
   - Animation des barres de compétences au scroll
   - Formulaire de contact
   COMMENTAIRES : Chaque fonction est expliquée pas à pas.
   ============================================================ */

// ========== CURSEUR PERSONNALISÉ ==========
// On récupère les deux éléments du curseur
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

// On écoute le mouvement de la souris
document.addEventListener('mousemove', (e) => {
    // Le petit point suit exactement la position de la souris
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    
    // Le cercle suit avec un léger retard (effet fluide grâce à la transition CSS)
    cursorOutline.style.left = e.clientX - 20 + 'px';  // -20 pour centrer (40px/2)
    cursorOutline.style.top = e.clientY - 20 + 'px';
});

// Au survol des liens et boutons, on agrandit le cercle
const hoverTargets = document.querySelectorAll('a, button, .btn, .project-card, .social-link, .hamburger');

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('hover');
    });
    target.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('hover');
    });
});

// ========== SCÈNE 3D THREE.JS ==========
// Cette section crée un arrière-plan animé avec des formes géométriques 3D.
// N'hésite pas à modifier les couleurs, la taille, la vitesse...

// On crée la scène (l'espace 3D)
const scene = new THREE.Scene();

// On crée la caméra (ce que l'utilisateur voit)
const camera = new THREE.PerspectiveCamera(
    75,                                         // Angle de vue
    window.innerWidth / window.innerHeight,     // Ratio largeur/hauteur
    0.1,                                        // Distance minimale visible
    1000                                        // Distance maximale visible
);
camera.position.z = 30;  // On recule la caméra pour voir les objets

// On crée le renderer (moteur de rendu) et on le branche sur le canvas HTML
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('bgCanvas'),
    alpha: true,          // Fond transparent (on voit le fond CSS derrière)
    antialias: true       // Lissage des bords
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));  // Limite pour les perfs

// ========== CRÉATION DES OBJETS 3D ==========

// --- Sphère principale au centre ---
const sphereGeometry = new THREE.SphereGeometry(5, 64, 64);
const sphereMaterial = new THREE.MeshStandardMaterial({
    color: 0x6c5ce7,       // Violet
    roughness: 0.3,
    metalness: 0.7,
    wireframe: false       // Pleine, pas filaire. Mets true pour voir le maillage
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.set(5, 2, -5);  // Position : x, y, z
scene.add(sphere);

// --- Tore (anneau) qui tourne autour ---
const torusGeometry = new THREE.TorusGeometry(8, 1.5, 32, 100);
const torusMaterial = new THREE.MeshStandardMaterial({
    color: 0x00cec9,       // Cyan
    roughness: 0.2,
    metalness: 0.8,
    wireframe: true        // Filaire pour un effet "hologramme"
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
torus.position.set(-8, -3, -8);
scene.add(torus);

// --- Petites particules flottantes ---
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 500;  // Nombre de particules

// On crée un tableau avec les positions de chaque particule
const positions = new Float32Array(particlesCount * 3);  // x, y, z pour chaque
for (let i = 0; i < particlesCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60;       // x aléatoire entre -30 et 30
    positions[i + 1] = (Math.random() - 0.5) * 40;   // y aléatoire
    positions[i + 2] = (Math.random() - 0.5) * 30;   // z aléatoire
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.1,
    color: 0xa29bfe,       // Violet clair
    transparent: true,
    blending: THREE.AdditiveBlending  // Effet lumineux
});
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// --- Éclairages ---
const ambientLight = new THREE.AmbientLight(0x404060, 0.6);  // Lumière ambiante douce
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x6c5ce7, 2, 50);  // Lumière violette
pointLight1.position.set(10, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x00cec9, 2, 50);  // Lumière cyan
pointLight2.position.set(-10, -5, -5);
scene.add(pointLight2);

// ========== ANIMATION 3D (boucle infinie) ==========
function animate3D() {
    requestAnimationFrame(animate3D);  // Rappelle cette fonction à chaque frame (60fps)
    
    // Faire tourner les objets sur eux-mêmes
    sphere.rotation.x += 0.003;
    sphere.rotation.y += 0.005;
    
    torus.rotation.x += 0.002;
    torus.rotation.y += 0.003;
    
    // Faire flotter les particules
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0003;
    
    // Faire bouger doucement la sphère avec la souris (effet parallaxe)
    // On utilise la position du curseur
    // mouseX et mouseY sont mis à jour plus bas
    sphere.position.x = 5 + mouseX * 3;
    sphere.position.y = 2 - mouseY * 2;
    
    // Rendu de la scène
    renderer.render(scene, camera);
}

// ========== SUIVI DE LA SOURIS POUR L'EFFET PARALLAXE 3D ==========
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    // On normalise la position entre -0.5 et 0.5
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// ========== REDIMENSIONNEMENT DE LA FENÊTRE ==========
// Si l'utilisateur redimensionne sa fenêtre, on adapte la 3D
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// On lance la boucle 3D
animate3D();

// ========== EFFET MACHINE À ÉCRIRE (TYPEWRITER) ==========
// Les différents "rôles" qui vont défiler dans le sous-titre
const roles = [
    'Développeur Web',
    'Étudiant en Génie Informatique',
    'Gestionnaire de Stock',
    'Passionné de Technologie'
];

const typewriterElement = document.getElementById('typewriter');
let roleIndex = 0;        // Quel rôle est en cours d'affichage
let charIndex = 0;        // Quel caractère du rôle est en cours
let isDeleting = false;   // Est-ce qu'on efface ou on écrit ?
let typeSpeed = 100;      // Vitesse de frappe (ms)

function typeWriter() {
    const currentRole = roles[roleIndex];
    
    if (!isDeleting) {
        // On est en train d'écrire
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentRole.length) {
            // On a fini d'écrire le mot, on fait une pause puis on efface
            isDeleting = true;
            typeSpeed = 1500;  // Pause avant d'effacer
        } else {
            typeSpeed = 100;   // Vitesse d'écriture
        }
    } else {
        // On est en train d'effacer
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            // On a tout effacé, on passe au rôle suivant
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;  // Boucle circulaire
            typeSpeed = 300;  // Petite pause avant de commencer le nouveau mot
        } else {
            typeSpeed = 50;   // Vitesse d'effacement (plus rapide)
        }
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// On lance l'animation typewriter après un petit délai
setTimeout(typeWriter, 1500);

// ========== HEADER QUI CHANGE AU SCROLL ==========
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ========== MENU MOBILE (HAMBURGER) ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ========== ANIMATION DES BARRES DE COMPÉTENCES AU SCROLL ==========
// Les barres de progression se remplissent quand on arrive dans la section compétences

const skillProgresses = document.querySelectorAll('.skill-progress');

// Fonction qui vérifie si un élément est visible à l'écran
function isElementInView(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
}

// Fonction qui anime les barres
function animateSkills() {
    skillProgresses.forEach(progress => {
        if (isElementInView(progress) && progress.style.width === '0px' || progress.style.width === '') {
            const targetWidth = progress.getAttribute('data-progress');
            progress.style.width = targetWidth + '%';
        }
    });
}

// On vérifie au scroll
window.addEventListener('scroll', animateSkills);

// On vérifie aussi au chargement (si la section est déjà visible)
animateSkills();

// ========== ANIMATION AU SCROLL DES CARTES PROJETS ==========
// Effet subtil : les cartes apparaissent avec un décalage quand on scrolle

const projectCards = document.querySelectorAll('.project-card');

function animateCards() {
    projectCards.forEach((card, index) => {
        if (isElementInView(card)) {
            // Ajoute un délai progressif pour un effet cascade
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}

// Initialisation : toutes les cartes commencent invisibles
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', animateCards);
animateCards();  // Vérifie au chargement

// ========== FORMULAIRE DE CONTACT ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();  // Empêche l'envoi réel du formulaire
    
    // Récupère les valeurs des champs
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Affiche les infos dans la console (pour debug)
    console.log('Formulaire soumis :', {
        firstName,
        lastName,
        email,
        subject,
        message
    });
    
    // Animation du bouton (effet de succès)
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '✅ Message envoyé !';
    submitBtn.style.background = '#00b894';
    
    // Affiche une alerte stylée (tu peux remplacer par un envoi réel plus tard)
    alert(`Merci ${firstName} ${lastName} !\nTon message a bien été envoyé.\nJe te répondrai à ${email} dès que possible.`);
    
    // Réinitialise le bouton après 3 secondes
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
    }, 3000);
    
    // Réinitialise le formulaire
    contactForm.reset();
});

// ========== DÉFILAGE FLUIDE POUR LES LIENS D'ANCRAGE ==========
// (déjà fait en CSS avec scroll-behavior: smooth, mais on renforce ici)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== MESSAGE DANS LA CONSOLE (fun) ==========
console.log(`
╔══════════════════════════════════════╗
║   Portfolio de Mohamed Tidiane Barry ║
║   Bienvenue dans la console ! 🚀     ║
║   N'hésite pas à explorer le code.  ║
╚══════════════════════════════════════╝
`);