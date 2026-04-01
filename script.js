// ==============================
// 🔥 ADVANCED FEATURES UPGRADE
// ==============================

// -----------------------------
// FADE-IN ANIMATION
// -----------------------------
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

function observeFadeIn() {
    document.querySelectorAll('.fade-in-effect').forEach(el => observer.observe(el));
}

// -----------------------------
// IMAGE MODAL (CLICK TO ENLARGE)
// -----------------------------
const modal = document.createElement('div');
modal.className = 'image-modal';
modal.innerHTML = '<span class="close">&times;</span><img class="modal-content">';
document.body.appendChild(modal);

const modalImg = modal.querySelector('.modal-content');
const closeBtn = modal.querySelector('.close');

function enableImageModal() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = img.src;
        });
    });
}

closeBtn.onclick = () => modal.style.display = 'none';
modal.onclick = () => modal.style.display = 'none';

// -----------------------------
// AUTO IMAGE SLIDER
// -----------------------------
function createSlider(images) {
    let index = 0;

    const container = document.createElement('div');
    container.className = 'slider';

    const img = document.createElement('img');
    img.src = images[0];
    container.appendChild(img);

    setInterval(() => {
        index = (index + 1) % images.length;
        img.src = images[index];
    }, 3000);

    return container;
}

// -----------------------------
// CREATE CARDS WITH SLIDER
// -----------------------------
function createAdvancedCards(containerSelector, items, showDescription = true) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = '';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'department-card fade-in-effect';

        const title = document.createElement('h3');
        title.textContent = item.name;
        card.appendChild(title);

        if (showDescription) {
            const p = document.createElement('p');
            p.textContent = item.description;
            card.appendChild(p);
        }

        if (item.images) {
            const slider = createSlider(item.images);
            card.appendChild(slider);
        }

        container.appendChild(card);
    });
}

// -----------------------------
// LIVE SERVICE STATUS
// -----------------------------
function updateLiveService() {
    const now = new Date();
    const hours = now.getHours();

    const banner = document.createElement('div');
    banner.className = 'live-banner';

    if (hours >= 18 && hours <= 21) {
        banner.textContent = '🔴 LIVE SERVICE HAPPENING NOW';
    } else {
        banner.textContent = '🕊️ Next Service: Sunday 10AM';
    }

    document.body.prepend(banner);
}

// -----------------------------
// DARK MODE TOGGLE
// -----------------------------
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙';
toggleBtn.className = 'dark-toggle';
document.body.appendChild(toggleBtn);

toggleBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
};

// -----------------------------
// FULL DEPARTMENTS DATA
// -----------------------------
const departments = [
    {
        name: "Ushering",
        description: "Ensures smooth flow of services and welcomes members.",
        images: ["assets/usher1.jpg", "assets/usher2.jpg", "assets/usher3.jpg"]
    },
    {
        name: "Hospitality",
        description: "Provides care and makes everyone feel at home.",
        images: ["assets/hospitality1.jpg", "assets/hospitality2.jpg", "assets/hospitality3.jpg"]
    },
    {
        name: "Media",
        description: "Handles sound, video and live streaming.",
        images: ["assets/media1.jpg", "assets/media2.jpg", "assets/media3.jpg"]
    },
    {
        name: "Intercession",
        description: "Dedicated to prayer and spiritual covering.",
        images: ["assets/intercession1.jpg", "assets/intercession2.jpg", "assets/intercession3.jpg"]
    },
    {
        name: "Worship",
        description: "Leads the church into powerful worship.",
        images: ["assets/worship1.jpg", "assets/worship2.jpg", "assets/worship3.jpg"]
    }
];

// -----------------------------
// FULL SERVICES DATA
// -----------------------------
const services = [
    { name: "All Night Services", images: ["assets/allnight.jpg"] },
    { name: "Ladies Conference", images: ["assets/ladies.jpg"] },
    { name: "TOF Snaps", images: ["assets/tofsnaps.jpg"] },
    { name: "Sunday Services", images: ["assets/sunday.jpg"] }
];

// -----------------------------
// INIT
// -----------------------------
createAdvancedCards('#departments .grid-container', departments, true);
createAdvancedCards('#services-container', services, false);

observeFadeIn();
enableImageModal();
updateLiveService();
