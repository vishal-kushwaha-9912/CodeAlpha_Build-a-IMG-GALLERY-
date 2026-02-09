const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const filterButtons = document.querySelectorAll('.filter-buttons button');

let currentIndex = 0;
let visibleItems = [];         // Track currently visible items

                         // Function to update visible items


function updateVisibleItems() {
  const allItems = document.querySelectorAll('.gallery-item img');
  visibleItems = Array.from(allItems).filter(img => {
    return img.closest('.gallery-item').style.display !== 'none';
  });
  
                                // Add click listeners to visible items


  visibleItems.forEach((img, index) => {
    img.onclick = () => {
      lightbox.style.display = 'block';
      lightboxImg.src = img.src;
      currentIndex = index;
    };
  });
}

             // Initialize visible items on page load

updateVisibleItems();

                         
 n           // Close Lightbox


closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

                // Navigation

nextBtn.addEventListener('click', () => {
  if (visibleItems.length > 0) {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    lightboxImg.src = visibleItems[currentIndex].src;
  }
});

prevBtn.addEventListener('click', () => {
  if (visibleItems.length > 0) {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    lightboxImg.src = visibleItems[currentIndex].src;
  }
});

                   // Filter by Category

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    
    // Add active class to clicked button (optional styling)

    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter gallery items


    document.querySelectorAll('.gallery-item').forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') .toLowerCase() === filter.toLowerCase()) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
    
    // Update visible items after filtering

    updateVisibleItems();
  });
});

// Optional: Close lightbox when clicking outside the image