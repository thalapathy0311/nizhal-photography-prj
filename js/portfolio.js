document.addEventListener('DOMContentLoaded', () => {
    // 1. Portfolio Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Slight delay for animation effect
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300); // match transition duration
                }
            });
        });
    });

    // 2. Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    let currentImageIndex = 0;
    // Get all visible images for lightbox navigation
    const getVisibleItems = () => Array.from(galleryItems).filter(item => item.style.display !== 'none');

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        item.addEventListener('click', () => {
            const visibleItems = getVisibleItems();
            currentImageIndex = visibleItems.indexOf(item);
            
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeLightbox);
    
    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navigation
    const showImage = (index) => {
        const visibleItems = getVisibleItems();
        if (index >= visibleItems.length) currentImageIndex = 0;
        else if (index < 0) currentImageIndex = visibleItems.length - 1;
        else currentImageIndex = index;

        const img = visibleItems[currentImageIndex].querySelector('img');
        lightboxImg.src = img.src;
    };

    nextBtn.addEventListener('click', () => showImage(currentImageIndex + 1));
    prevBtn.addEventListener('click', () => showImage(currentImageIndex - 1));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showImage(currentImageIndex + 1);
        if (e.key === 'ArrowLeft') showImage(currentImageIndex - 1);
    });
});
