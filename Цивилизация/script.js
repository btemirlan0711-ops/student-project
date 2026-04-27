document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const typesSection = document.getElementById('types');
            if (typesSection) {
                typesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Interactive Timeline Logic
    const timelineItems = document.querySelectorAll('.timeline-node, .trigger');
    const tooltip = document.getElementById('tooltip');
    const container = document.querySelector('.diagram-section .container');

    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            const info = item.getAttribute('data-info');
            if (info) {
                tooltip.textContent = info;
                tooltip.classList.remove('hidden');
                
                // Position tooltip
                const rect = item.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                
                let top = rect.top - containerRect.top - tooltip.offsetHeight - 15;
                let left = rect.left - containerRect.left + (rect.width / 2);

                // Adjust if top is negative
                if (top < 0) {
                    top = rect.bottom - containerRect.top + 15;
                    tooltip.style.transform = 'translate(-50%, 0)';
                } else {
                    tooltip.style.transform = 'translate(-50%, -10px)';
                }

                tooltip.style.top = `${top}px`;
                tooltip.style.left = `${left}px`;
            }
        });

        item.addEventListener('mouseleave', () => {
            tooltip.classList.add('hidden');
        });
        
        item.addEventListener('mousemove', (e) => {
             // Optional: make tooltip follow mouse slightly, but static positioning above item is usually better for mobile
        });
    });
});
