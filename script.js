const menuData = [
    {
        category: "Starters",
        icon: "fa-utensils",
        items: [
            { name: "Poulet Caragué", price: 75, image: "assets/dishes img/Poulet Caragué.png" },
            { name: "Tempuras (4 pcs)", price: 70, image: "assets/dishes img/Tempuras (4 pcs).png" },
            { name: "Crevettes Panées Shiitake", price: 65 },
            { name: "Crevettes Panées", price: 65 },
            { name: "Rouleaux de Printemps (6 pcs)", price: 60 },
            { name: "Nems (4 pcs)", price: 60 },
            { name: "Boulettes de Poulet", price: 60 },
            { name: "Spicy Edamame", price: 55 }
        ]
    },
    {
        category: "Sushi & Assortments",
        icon: "fa-fish",
        items: [
            { name: "Bateau 60 pcs", price: 599 },
            { name: "Assortiment 48 pcs", price: 429 },
            { name: "Bateau D-delice Thaï", price: 399 },
            { name: "Assortiment Saumon 100%", price: 390 },
            { name: "Sushi Bateau Royal", price: 369 },
            { name: "Assortiment 21 pcs", price: 199 },
            { name: "Assortiment 20 pcs", price: 163 }
        ]
    },
    {
        category: "Classic Rolls",
        icon: "fa-circle-dot",
        items: [
            { name: "Cream Cheese", price: 60 },
            { name: "Bling Salmon", price: 49 },
            { name: "Bling Tuna", price: 49 },
            { name: "Raimbow", price: 49 },
            { name: "Red Roll", price: 39 },
            { name: "Saumon Avocat", price: 35 },
            { name: "Saumon Cuit", price: 35 },
            { name: "Ebi Fry", price: 35 },
            { name: "Veggie Roll", price: 35 },
            { name: "Classic Roll", price: 30 }
        ]
    },
    {
        category: "Spring Rolls",
        icon: "fa-leaf",
        items: [
            { name: "Saumon Mangue", price: 65 },
            { name: "Crevette Avocat", price: 55 },
            { name: "Saumon Avocat", price: 50 }
        ]
    },
    {
        category: "Crunchy Rolls",
        icon: "fa-fire",
        items: [
            { name: "Anguille Surimi", price: 60 },
            { name: "Saumon", price: 55 },
            { name: "Ebi Avocat", price: 55 },
            { name: "Maki Gratiné", price: 55 },
            { name: "Ebi Tempura", price: 55 },
            { name: "Tartare Gratiné", price: 55 },
            { name: "Chouga Tartare", price: 55 },
            { name: "Ebi Fry", price: 50 },
            { name: "Crunchy Crunchy", price: 45 }
        ]
    },
    {
        category: "Salads",
        icon: "fa-bowl-food",
        items: [
            { name: "Goma Wakamé", price: 98 },
            { name: "Udon Salade", price: 59 },
            { name: "Umi Salade", price: 55 },
            { name: "Exotique Salade", price: 55 },
            { name: "Wakamé Spécial", price: 55 },
            { name: "Salade de Choux", price: 30 }
        ]
    },
    {
        category: "Soups & Steam",
        icon: "fa-mug-hot",
        items: [
            { name: "Soupe Royale", price: 156 },
            { name: "Vapeurs (4 pcs)", price: 120 },
            { name: "Soupe Poulet Coco Galanga", price: 95 },
            { name: "Soupe Fruits de Mer", price: 95 },
            { name: "Soupe Miso", price: 85 }
        ]
    },
    {
        category: "Main Dishes",
        icon: "fa-bowl-rice",
        items: [
            { name: "Pad Thaï Crevettes", price: 175 },
            { name: "Pad Thaï Poulet", price: 165 },
            { name: "Saté (with rice)", price: 96 },
            { name: "Wok (with rice)", price: 67 },
            { name: "Curry Thaï", price: 65 },
            { name: "Riz Cantonais", price: 51 },
            { name: "Extras (rice)", price: 15 }
        ]
    },
    {
        category: "Gunkan & Nigiris",
        icon: "fa-sushi",
        items: [
            { name: "Gunkan Crabe", price: 39 },
            { name: "Gunkan Saumon", price: 35 },
            { name: "Nigiri Thon", price: 60 },
            { name: "Nigiri Saumon Braisé", price: 49 },
            { name: "Nigiri Saumon", price: 39 },
            { name: "Nigiri Avocat", price: 35 },
            { name: "Nigiri Ebi Kamikaze", price: 35 }
        ]
    },
    {
        category: "Drinks & Juices",
        icon: "fa-glass-water",
        items: [
            { name: "Jus Kiwi & Gingembre", price: 30 },
            { name: "Jus Citron Gingembre", price: 25 },
            { name: "Jus Citron & Menthe", price: 25 },
            { name: "Jus Mangue", price: 25 },
            { name: "Soda", price: 24 },
            { name: "Eau Gazeuse", price: 12 },
            { name: "Eau Minérale", price: 10 }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Hide Loader - Set to exactly 6 seconds as requested
    const hideLoader = () => {
        const loader = document.getElementById('loader-overlay');
        if (!loader || loader.style.display === 'none') return;

        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        document.body.classList.add('loaded'); // Trigger entrance animations
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    };

    // Set a fixed timeout of 6 seconds
    setTimeout(hideLoader, 6000);

    // Translations
    const translations = {
        en: {
            welcome: "WELCOME",
            rate: "Rate Us on Google",
            share: "Share Menu",
            categories: {
                "Starters": "Starters",
                "Sushi & Assortments": "Sushi & Assortments",
                "Classic Rolls": "Classic Rolls",
                "Spring Rolls": "Spring Rolls",
                "Crunchy Rolls": "Crunchy Rolls",
                "Salads": "Salads",
                "Soups & Steam": "Soups & Steam",
                "Main Dishes": "Main Dishes",
                "Gunkan & Nigiris": "Gunkan & Nigiris",
                "Drinks & Juices": "Drinks & Juices"
            }
        },
        fr: {
            welcome: "BIENVENUE",
            rate: "Notez-nous sur Google",
            share: "Partager le Menu",
            categories: {
                "Starters": "Entrées",
                "Sushi & Assortments": "Sushis et Assortiments",
                "Classic Rolls": "Rolls Classiques",
                "Spring Rolls": "Rouleaux de Printemps",
                "Crunchy Rolls": "Rolls Croustillants",
                "Salads": "Salades",
                "Soups & Steam": "Soupes & Vapeurs",
                "Main Dishes": "Plats Principaux",
                "Gunkan & Nigiris": "Gunkan et Nigiris",
                "Drinks & Juices": "Boissons & Jus"
            }
        },
        es: {
            welcome: "BIENVENIDO",
            rate: "Califícanos en Google",
            share: "Compartir Menú",
            categories: {
                "Starters": "Entrantes",
                "Sushi & Assortments": "Sushi y Surtidos",
                "Classic Rolls": "Rolls Clásicos",
                "Spring Rolls": "Rollitos de Primavera",
                "Crunchy Rolls": "Rolls Crujientes",
                "Salads": "Ensaladas",
                "Soups & Steam": "Sopas y Vapor",
                "Main Dishes": "Platos Principales",
                "Gunkan & Nigiris": "Gunkan y Nigiris",
                "Drinks & Juices": "Bebidas y Zumos"
            }
        }
    };

    let currentLang = 'en';

    function updateLanguage(lang) {
        currentLang = lang;
        const t = translations[lang];

        // Update UI Text
        document.querySelector('[data-key="welcome"]').textContent = t.welcome;
        const rateHeader = document.querySelector('.rate-us-section h3');
        if (rateHeader) rateHeader.textContent = t.rate;
        const shareBtn = document.querySelector('.share-btn span');
        if (shareBtn) shareBtn.textContent = t.share;

        // Update Nav Buttons
        document.querySelectorAll('.nav-btn').forEach((btn, index) => {
            const originalCategory = menuData[index].category;
            btn.textContent = t.categories[originalCategory];
        });

        // Update Section Headers
        document.querySelectorAll('.menu-section').forEach((section, index) => {
            const originalCategory = menuData[index].category;
            section.querySelector('h2').textContent = t.categories[originalCategory];
        });

        // Update Active Buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    // Language Switcher Events
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            updateLanguage(btn.dataset.lang);
        });
    });

    const menuContainer = document.getElementById('menu-container');
    const navContainer = document.querySelector('.category-nav');

    function getImageForItem(itemName, category) {
        const name = itemName.toLowerCase();
        const cat = category.toLowerCase();

        // Using LoremFlickr as Unsplash Source is decommissioned
        if (name.includes('soupe') || name.includes('miso') || cat.includes('soup'))
            return `https://loremflickr.com/300/300/soup,asian`;

        if (name.includes('pad') || name.includes('wok') || name.includes('curry') || name.includes('riz'))
            return `https://loremflickr.com/300/300/thailand,food`;

        if (name.includes('saté') || name.includes('boulettes'))
            return `https://loremflickr.com/300/300/satay,meat`;

        if (name.includes('salade') || name.includes('wakame') || name.includes('goma'))
            return `https://loremflickr.com/300/300/salad,healthy`;

        if (name.includes('spring') || name.includes('nems') || name.includes('tempura') || name.includes('rouleaux') || name.includes('crevettes panées') || name.includes('fry'))
            return `https://loremflickr.com/300/300/springrolls,fried`;

        if (name.includes('jus') || name.includes('soda') || name.includes('eau') || cat.includes('drink'))
            return `https://loremflickr.com/300/300/juice,drink`;

        // Default sushi image
        return `https://loremflickr.com/300/300/sushi,japanese`;
    }

    menuData.forEach((section, index) => {
        // Render Nav Button
        const navBtn = document.createElement('button');
        navBtn.className = 'nav-btn';
        navBtn.textContent = section.category;
        navBtn.onclick = () => {
            document.getElementById(`section-${index}`).scrollIntoView({ behavior: 'smooth' });
            // Update active state
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            navBtn.classList.add('active');
        };
        navContainer.appendChild(navBtn);

        // Render Section
        const sectionEl = document.createElement('section');
        sectionEl.className = 'menu-section';
        sectionEl.id = `section-${index}`;

        const gridHtml = section.items.map(item => {
            const imgPath = item.image || getImageForItem(item.name, section.category);

            // Adjust fit for drinks if needed, or keeping it uniform cover looks better usually
            return `
            <div class="menu-item-card">
                <div class="item-img-container">
                    <img src="${imgPath}" alt="${item.name}" class="item-img" loading="lazy">
                </div>
                <div class="item-content-card">
                    <div class="item-header-card">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">${item.price} <small>DHS</small></span>
                    </div>
                </div>
            </div>
            `;
        }).join('');

        sectionEl.innerHTML = `
            <div class="section-header">
                <i class="fa-solid ${section.icon} section-icon"></i>
                <h2>${section.category}</h2>
            </div>
            <div class="menu-grid-cards">
                ${gridHtml}
            </div>
        `;

        menuContainer.appendChild(sectionEl);
    });

    // Intersection Observer for Active Nav
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                const index = id.split('-')[1];
                document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
                navContainer.children[index]?.classList.add('active');

                // Add highlight to header
                entry.target.querySelector('.section-header').classList.add('active-highlight');
            } else {
                // Remove highlight when out of view
                entry.target.querySelector('.section-header').classList.remove('active-highlight');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.menu-section').forEach(section => {
        observer.observe(section);
    });
    // Share Functionality
    document.querySelector('.share-btn').addEventListener('click', async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'D-Delice Thaï Menu',
                    text: 'Check out the delicious menu at D-Delice Thaï!',
                    url: window.location.href
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            // Fallback: Copy link to clipboard
            const dummy = document.createElement('input');
            document.body.appendChild(dummy);
            dummy.value = window.location.href;
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);
            alert('Menu link copied to clipboard!');
        }
    });

});
