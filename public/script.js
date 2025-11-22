// ==========================================
// INTERACTIVITY SCRIPT
// Handles Navbar, Mobile Menu, and Lightboxes
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    setupNavbar();
    setupMobileMenu();
    
    // Image Lightbox (Project1)
    if (document.querySelector('.gallery-item')) {
        setupLightbox();
    }

    // Video Lightbox (Video1 & 3d1)
    if (document.querySelector('.video-item')) {
        setupVideoLightbox();
    }
});

function setupNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// ==========================================
// IMAGE LIGHTBOX LOGIC
// ==========================================
function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(img => img.src);

    function showLightbox(index) {
        currentIndex = index;
        lightboxImg.src = images[currentIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }

    function hideLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
    }

    // Event Listeners for Gallery Items
    galleryItems.forEach((img, index) => {
        img.parentElement.addEventListener('click', () => {
            showLightbox(index);
        });
    });

    // Controls
    if(closeBtn) closeBtn.addEventListener('click', hideLightbox);
    if(nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
    if(prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });

    // Close on click outside
    if(lightbox) lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            hideLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') hideLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
}

// ==========================================
// VIDEO LIGHTBOX LOGIC (Local & YouTube)
// ==========================================
function setupVideoLightbox() {
    const lightbox = document.getElementById('video-lightbox');
    const closeBtn = document.getElementById('video-close');
    const videoItems = document.querySelectorAll('.video-item');
    
    // References for both types of players (only one might exist on a page)
    const youtubeFrame = document.getElementById('youtube-frame');
    const localVideo = document.getElementById('local-video');

    if (!lightbox) return;

    function openVideo(item) {
        const youtubeId = item.getAttribute('data-youtube-id');
        const videoSrc = item.getAttribute('data-video-src');

        // Handle Local HTML5 Video
        if (videoSrc && localVideo) {
            if (youtubeFrame) youtubeFrame.style.display = 'none';
            
            localVideo.style.display = 'block';
            localVideo.src = videoSrc;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            localVideo.play().catch(err => console.log("Autoplay prevented", err));
        } 
        // Handle YouTube Embed
        else if (youtubeId && youtubeFrame) {
            if (localVideo) localVideo.style.display = 'none';
            
            youtubeFrame.style.display = 'block';
            youtubeFrame.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeVideo() {
        if (youtubeFrame) {
            youtubeFrame.src = ''; // Stops YouTube audio
        }
        
        if (localVideo) {
            localVideo.pause();
            localVideo.src = ''; // Stops local buffering
        }

        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    videoItems.forEach(item => {
        item.addEventListener('click', () => {
            openVideo(item);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeVideo);
    }

    lightbox.addEventListener('click', (e) => {
        // Close if clicking outside the content wrapper
        if (e.target === lightbox) {
            closeVideo();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeVideo();
        }
    });
}