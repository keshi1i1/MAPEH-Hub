// Open lesson detail modal
function openLessonDetail(subject, lessonIndex) {
    const modal = document.getElementById('lessonModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    const lesson = lessonData[subject][lessonIndex];
    
    // Set title with icon based on subject
    const icons = {
        music: '<i class="fas fa-music"></i>',
        arts: '<i class="fas fa-palette"></i>',
        pe: '<i class="fas fa-running"></i>',
        health: '<i class="fas fa-heartbeat"></i>'
    };
    
    modalTitle.innerHTML = `${icons[subject]} ${lesson.title}`;
    
    // Build modal content
    let content = `
        <div class="lesson-detail">
            <div class="modal-badges">
                <span class="modal-badge modal-badge-grade">${lesson.grade}</span>
                <span class="modal-badge modal-badge-duration">
                    <i class="fas fa-clock"></i> ${lesson.duration}
                </span>
            </div>
            
            <h4><i class="fas fa-target"></i> Learning Objectives:</h4>
            <ul>
                ${lesson.objectives.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
            
            <h4><i class="fas fa-list"></i> Topics Covered:</h4>
            <ul>
                ${lesson.topics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>
            
            <h4><i class="fas fa-tasks"></i> Suggested Activities:</h4>
            <p>${lesson.activities}</p>
        </div>
    `;
    
    modalBody.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('lessonModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('lessonModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide back to top button and navbar effects
window.onscroll = function() {
    const backToTop = document.querySelector('.back-to-top');
    const navbar = document.querySelector('.navbar');
    
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTop.classList.add('show');
        navbar.classList.add('scrolled');
    } else {
        backToTop.classList.remove('show');
        navbar.classList.remove('scrolled');
    }
};

// Smooth scroll to sections when page loads with hash
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.hash) {
        setTimeout(function() {
            const target = document.querySelector(window.location.hash);
            if (target) {
                const offset = 100;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }, 100);
    }
});