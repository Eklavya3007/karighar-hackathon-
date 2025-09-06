// Karighar JavaScript - Interactive Functionality

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const mobileButtons = document.querySelectorAll('.mobile-btn');
const craftCards = document.querySelectorAll('.craft-card');
const uploadButtons = document.querySelectorAll('.upload-btn, .btn-primary');

// Navigation functionality
function setActiveNav(targetHref) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetHref) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for navigation
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Handle navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            smoothScroll(href);
            setActiveNav(href);
        }
    });
});

// Mobile menu functionality
mobileButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const routes = ['#', '#upload', '#dashboard'];
        const targetRoute = routes[index];
        
        if (targetRoute.startsWith('#') && document.querySelector(targetRoute)) {
            smoothScroll(targetRoute);
        } else {
            showNotification('Feature coming soon!', 'info');
        }
    });
});

// Craft card interactions
function showCraft(craftId) {
    const craftData = {
        1: {
            title: 'Traditional Pottery',
            artist: 'Ravi Kumar',
            image: 'src/assets/pottery-craft.jpg',
            story: 'This exquisite pottery piece represents generations of traditional craftsmanship from the heart of Rajasthan. Ravi Kumar, a third-generation potter, uses ancient techniques passed down through his family to create vessels that are both functional and beautiful.',
            heritage: 'Rajasthani pottery dates back over 4,000 years and is known for its distinctive blue pottery glazing technique.'
        },
        2: {
            title: 'Handwoven Textiles',
            artist: 'Meera Devi',
            image: 'src/assets/textile-craft.jpg',
            story: 'Meera Devis handwoven textiles showcase the intricate art of traditional Indian weaving. Each thread is carefully selected and woven using time-honored techniques that have been preserved for centuries in her village.',
            heritage: 'Handloom weaving is one of India\'s oldest industries, supporting millions of artisans across the country.'
        },
         3:  {
            title: 'Wood Carving',
            artist: 'Arjun Singh',
            image: 'src/assets/wood-craft.jpg',
            story: 'Arjun Singh\'s wood carvings are masterpieces of precision and artistry. Using traditional tools and techniques, he transforms raw wood into intricate sculptures that tell stories of Indian mythology and culture.',
            heritage: 'Wood carving in India is an ancient art form, with different regions developing their own distinctive styles and motifs.'
        }
    };
    
    const craft = craftData[craftId];
    if (craft) {
        showCraftModal(craft);
    }
}

// Show craft in modal/popup
function showCraftModal(craft) {
    const modal = createModal(craft);
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Create modal for craft details
function createModal(craft) {
    const modal = document.createElement('div');
    modal.className = 'craft-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal(this.parentElement)"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal(this.closest('.craft-modal'))">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="modal-header">
                <img src="${craft.image}" alt="${craft.title}" class="modal-image">
                <div class="modal-info">
                    <h2 class="modal-title">${craft.title}</h2>
                    <p class="modal-artist">by ${craft.artist}</p>
                </div>
            </div>
            
            <div class="modal-body">
                <div class="story-section">
                    <h3>Artisan's Story</h3>
                    <p>${craft.story}</p>
                </div>
                
                <div class="heritage-section">
                    <h3>Cultural Heritage</h3>
                    <p>${craft.heritage}</p>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="downloadCertificate('${craft.title}')">
                        <i class="fas fa-download"></i>
                        Download Certificate
                    </button>
                    <button class="btn btn-outline" onclick="tryInRoom()">
                        <i class="fas fa-cube"></i>
                        Try in My Room (AR)
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

// Close modal
function closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// Download certificate functionality
function downloadCertificate(craftTitle) {
    showNotification(`Heritage certificate for "${craftTitle}" is being prepared for download!`, 'success');
    
    // Simulate certificate generation
    setTimeout(() => {
        showNotification('Certificate download started!', 'info');
    }, 2000);
}

// AR functionality placeholder
function tryInRoom() {
    showNotification('AR view is launching... Point your camera at a flat surface!', 'info');
    
    // Simulate AR initialization
    setTimeout(() => {
        showNotification('AR feature coming soon! This will use WebXR for immersive placement.', 'info');
    }, 1500);
}

// Upload functionality
uploadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!btn.closest('a')) {
            e.preventDefault();
            showUploadDialog();
        }
    });
});

// Show upload dialog
function showUploadDialog() {
    const modal = createUploadModal();
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Create upload modal
function createUploadModal() {
    const modal = document.createElement('div');
    modal.className = 'upload-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal(this.parentElement)"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal(this.closest('.upload-modal'))">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="upload-header">
                <h2>Upload Your Craft</h2>
                <p>Share your beautiful creation with the world</p>
            </div>
            
            <form class="upload-form" onsubmit="handleUpload(event)">
                <div class="form-group">
                    <label for="craftImage">Craft Image</label>
                    <div class="file-upload">
                        <input type="file" id="craftImage" accept="image/*" required>
                        <div class="upload-placeholder">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <span>Click to upload or drag and drop</span>
                        </div>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="artisanName">Artisan Name</label>
                    <input type="text" id="artisanName" placeholder="Enter your name" required>
                </div>
                
                <div class="form-group">
                    <label for="craftTitle">Craft Title</label>
                    <input type="text" id="craftTitle" placeholder="Name your creation" required>
                </div>
                
                <div class="form-group">
                    <label for="craftStory">Your Craft Story</label>
                    <textarea id="craftStory" placeholder="Tell us about your craft, technique, and inspiration..." rows="4" required></textarea>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" onclick="closeModal(this.closest('.upload-modal'))">
                        Cancel
                    </button>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-sparkles"></i>
                        Generate AI Story
                    </button>
                </div>
            </form>
        </div>
    `;
    
    return modal;
}

// Handle upload form submission
function handleUpload(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const craftData = {
        image: document.getElementById('craftImage').files[0],
        name: document.getElementById('artisanName').value,
        title: document.getElementById('craftTitle').value,
        story: document.getElementById('craftStory').value
    };
    
    showNotification('Processing your craft with AI...', 'info');
    
    // Simulate AI processing
    setTimeout(() => {
        showNotification('AI story generated successfully!', 'success');
        closeModal(event.target.closest('.upload-modal'));
        
        setTimeout(() => {
            showNotification('Heritage certificate created! Check your dashboard.', 'success');
        }, 1000);
    }, 3000);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .craft-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Add any additional initialization here
    console.log('Karighar app initialized successfully!');
});

// Export functions for global access
window.showCraft = showCraft;
window.closeModal = closeModal;
window.downloadCertificate = downloadCertificate;
window.tryInRoom = tryInRoom;
window.handleUpload = handleUpload;