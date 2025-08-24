// Modal YouTube player for portfolio items
function openVideoModal(videoId) {
    var modal = document.getElementById('video-modal');
    var iframe = document.getElementById('modal-youtube-iframe');
    if (modal && iframe) {
        iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0&modestbranding=1';
        modal.style.display = 'block';
    }
}

function closeVideoModal() {
    var modal = document.getElementById('video-modal');
    var iframe = document.getElementById('modal-youtube-iframe');
    if (modal && iframe) {
        iframe.src = '';
        modal.style.display = 'none';
    }
}

// Optional: Close modal on outside click
window.onclick = function(event) {
    var modal = document.getElementById('video-modal');
    if (event.target === modal) {
        closeVideoModal();
    }
}
// Global variables for YouTube player
let player;
let isPlaying = false;

// YouTube API ready function
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'JGwWNGJdvx8', // Ed Sheeran - Shape of You
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'showinfo': 0,
            'rel': 0,
            'loop': 1,
            'playlist': 'JGwWNGJdvx8'
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    console.log('YouTube player ready');
}

function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        isPlaying = true;
        updatePlayButtons(true);
    } else if (event.data == YT.PlayerState.PAUSED || event.data == YT.PlayerState.ENDED) {
        isPlaying = false;
        updatePlayButtons(false);
    }
}


// Play Shape of You YouTube Audio
function playShapeOfYou() {
    if (!player) {
        console.log('Player not ready yet');
        return;
    }
    try {
        // Set Shape of You video
        player.loadVideoById({
            videoId: 'JGwWNGJdvx8', // Ed Sheeran - Shape of You
            startSeconds: 0
        });
        player.playVideo();
    } catch (error) {
        console.log('YouTube player error:', error);
        location.reload();
    }
}

// Update play button states
function updatePlayButtons(playing) {
    const allButtons = document.querySelectorAll('.play-button i');
    const allWrappers = document.querySelectorAll('.image-wrapper');
    
    allButtons.forEach(button => {
        button.className = playing ? 'fas fa-pause' : 'fas fa-play';
    });
    
    allWrappers.forEach(wrapper => {
        if (playing) {
            wrapper.classList.add('playing');
        } else {
            wrapper.classList.remove('playing');
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Loading Screen
    const loadingScreen = document.querySelector('.loading-screen');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
        }, 1000);
    });
    
    // Navigation functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Portfolio filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach((item, index) => {
                setTimeout(() => {
                    if (filterValue === 'all') {
                        item.classList.remove('hidden');
                        item.style.display = 'block';
                    } else {
                        const itemCategory = item.getAttribute('data-category');
                        if (itemCategory === filterValue) {
                            item.classList.remove('hidden');
                            item.style.display = 'block';
                        } else {
                            item.classList.add('hidden');
                            setTimeout(() => {
                                if (item.classList.contains('hidden')) {
                                    item.style.display = 'none';
                                }
                            }, 600);
                        }
                    }
                }, index * 100);
            });
        });
    });

    // Video functionality for hero video
    const videoWrappers = document.querySelectorAll('.video-wrapper');
    
    videoWrappers.forEach(wrapper => {
        const video = wrapper.querySelector('video');
        const playOverlay = wrapper.querySelector('.play-overlay');
        
        if (video && playOverlay) {
            wrapper.addEventListener('click', function(e) {
                e.preventDefault();
                playOverlay.style.display = 'none';
                video.play();
            });
            
            video.addEventListener('pause', function() {
                if (!video.ended) {
                    playOverlay.style.display = 'flex';
                }
            });
            
            video.addEventListener('ended', function() {
                playOverlay.style.display = 'flex';
            });
        }
    });
    
    // Skill bar animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('skill-progress')) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width;
                }
                
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.skill-progress, .stat-number').forEach(el => {
        observer.observe(el);
    });
    
    function animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const suffix = element.textContent.replace(/[\d]/g, '');
        let current = 0;
        const increment = target / 100;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current) + suffix;
            
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            }
        }, 20);
    }
    
    // Contact form
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent successfully! We\'ll get back to you within 24 hours.');
            this.reset();
        });
    }
});

function scrollToPortfolio() {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
        portfolioSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}
