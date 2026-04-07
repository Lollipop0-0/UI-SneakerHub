document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main');
    const shoeArray = document.querySelectorAll('.shoe-wrapper');
    const title = document.querySelector('.shoe-text h1');
    const description = document.querySelector('.shoe-info');
    const shoeWheel = document.querySelector('.shoe-wheel');
    const fruitsWheel = document.querySelector('.fruits-wheel');
    const shoeText = document.querySelector('.shoe-text');

    const shoeData = [
        {
            name: 'Speedcat OG Sneakers Unisex',
            description: 'The PUMA Speedcat has been an icon of racing culture and street style for decades. The world first knew it as an ultra-slim driving shoe designed to shave milliseconds off lap times. Then it became a sleek streetwear staple seen on the streets of global fashion capitals. Its story is constantly evolving, as it\'s adopted by the trendsetters and pace-setters of every generation. Rewrite the classics with Speedcat.',
            backgroundColor: 'linear-gradient(90deg, rgba(167,162,244,1) 0%, rgba(112,112,143,1) 35%, rgba(166,149,13,1) 100%, rgba(0,212,255,1) 100%)'
        },
        {
            name: 'Nike Vomero 18',
            description: 'Maximum cushioning in the Vomero provides a comfortable ride for everyday runs. Our softest, most cushioned ride has lightweight ZoomX foam stacked on top of responsive ReactX foam in the midsole. Plus, a redesigned traction pattern offers a smooth heel-to-toe transition.',
            backgroundColor: 'linear-gradient(90deg, rgba(2,19,45,1) 4%, rgba(120,109,181,1) 49%, rgba(230,132,132,1) 100%, rgba(0,212,255,1) 100%)'
        },
        {
            name: 'Adizero EVO SL Shoes',
            description: 'Experience the feeling of fast in the Adizero Evo SL. Inspired by the innovation of record-breaking shoes in the Adizero running family and specifically the Pro Evo 1, the Evo SL is designed for you to run in it, or not. Combining Adizero technology with a bold and unique racing-inspired aesthetic, it\'s an evolution of speed in all aspects of life. A responsive layer of LIGHTSTRIKE PRO foam in the midsole provides comfort and cushioning for optimal energy return.',
            backgroundColor: 'linear-gradient(90deg, rgba(9,111,55,1) 0%, rgba(39,196,129,1) 49%, rgba(47,209,232,1) 100%, rgba(0,212,255,1) 100%)'
        },
        {
            name: 'ANTA Men PG7s Shoes',
            description: 'Trusted by professional athletes and sports enthusiasts alike, ANTA is the third largest sport group globally, with over 100 retail locations in the Philippines. ANTA is positioned to take over the local sports and athleisure scene with superior product technologies matched with great value at every price point.',
            backgroundColor: 'linear-gradient(90deg, rgba(101,18,18,1) 0%, rgba(186,44,44,1) 49%, rgba(235,134,80,1) 100%, rgba(0,212,255,1) 100%)'
        }
    ];

    if (main && shoeArray.length && title && description && shoeWheel && fruitsWheel && shoeText) {
        const baseRotation = -45;

        const setActiveShoe = (index) => {
            const selectedShoe = shoeArray[index];

            if (!selectedShoe || !shoeData[index]) {
                return;
            }

            main.style.background = shoeData[index].backgroundColor;
            shoeWheel.style.transform = `rotate(${baseRotation - (index * 90)}deg)`;
            fruitsWheel.style.transform = `rotate(${baseRotation - (index * 90)}deg)`;
            title.textContent = shoeData[index].name;
            description.textContent = shoeData[index].description;

            shoeArray.forEach((shoe) => shoe.classList.remove('activePhoto'));
            selectedShoe.classList.add('activePhoto');

            shoeText.classList.remove('fade-in');
            void shoeText.offsetWidth;
            shoeText.classList.add('fade-in');
        };

        shoeArray.forEach((element, index) => {
            element.addEventListener('click', () => {
                setActiveShoe(index);
            });
        });

        setActiveShoe(0);
    }

    const homeLogo = document.getElementById('homeLogo');
    const homeLink = document.getElementById('homeLink');
    const aboutLink = document.getElementById('aboutLink');
    const contactLink = document.getElementById('contactLink');
    const shopBtn = document.getElementById('shopBtn');
    const loginBtn = document.getElementById('loginBtn');
    const cartIcon = document.getElementById('cartIcon');
    const cartCount = document.querySelector('.cart-count');
    const navLinks = document.querySelectorAll('.menu-text a');
    const hamburger = document.getElementById('hamburger');
    const menuText = document.querySelector('.menu-text');
    const navButtons = document.querySelector('.nav-buttons');

    const setActiveLink = (link) => {
        if (!link) {
            return;
        }

        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
    };

    if (hamburger && menuText && navButtons) {
        let menuOpen = false;

        hamburger.addEventListener('click', () => {
            menuOpen = !menuOpen;
            menuText.classList.toggle('active', menuOpen);
            navButtons.classList.toggle('active', menuOpen);
            hamburger.innerHTML = menuOpen
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        document.querySelectorAll('.menu-text a').forEach((link) => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    menuText.classList.remove('active');
                    navButtons.classList.remove('active');
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                    menuOpen = false;
                }
            });
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Redirecting to login page...');
            window.location.href = 'login.html';
        });
    }

    if (homeLogo && homeLink) {
        homeLogo.addEventListener('click', () => {
            setActiveLink(homeLink);
            alert('Returning to homepage...');
        });
    }

    if (homeLink) {
        homeLink.addEventListener('click', () => {
            setActiveLink(homeLink);
            alert('Loading homepage content...');
        });
    }

    if (aboutLink) {
        aboutLink.addEventListener('click', () => {
            setActiveLink(aboutLink);
            alert('Loading about us information...');
        });
    }

    if (contactLink) {
        contactLink.addEventListener('click', () => {
            setActiveLink(contactLink);
            alert('Loading contact form...');
        });
    }

    if (shopBtn && cartCount) {
        shopBtn.addEventListener('click', () => {
            const count = parseInt(cartCount.textContent || '0', 10);
            cartCount.textContent = String(count + 1);
            alert('Added current shoe to cart!');
        });
    }

    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            alert('Opening shopping cart...');
        });
    }

    const regForm = document.getElementById('reg-form');

    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Register successful! Redirecting to portal...');
            window.location.href = 'login.html';
        });
    }

    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('email')?.value;
            const password = document.getElementById('password')?.value;

            if (email && password) {
                alert('Login successful! Redirecting...');
                window.location.href = 'index.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
});
