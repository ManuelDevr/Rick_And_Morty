document.addEventListener('DOMContentLoaded', () => {
    const characterGrid = document.getElementById('character-grid');
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const sentinel = document.getElementById('sentinel');
    
    const navLinks = document.querySelectorAll('.nav-links a');
    const heroTitle = document.querySelector('.hero h1');
    const filtersContainer = document.querySelector('.filters');
    
    let currentSection = 'characters';
    let currentPage = 1;
    let isLoading = false;
    let hasMore = true;
    let currentFilters = {
        name: '',
        status: ''
    };

    // Initial Load
    loadData();

    // Intersection Observer for Infinite Scroll
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
            // Added a small delay to ensure requests don't overlap too fast
            setTimeout(() => {
                if (!isLoading && hasMore) {
                    loadData(++currentPage);
                }
            }, 300); 
        }
    }, {
        rootMargin: '50px' // Less aggressive margin
    });

    observer.observe(sentinel);

    // Navigation logic
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            if (section === currentSection) return;

            // Update UI
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            currentSection = section;
            heroTitle.textContent = `Rick & Morty ${section.charAt(0).toUpperCase() + section.slice(1)}`;
            
            // Show/Hide filters only for characters
            filtersContainer.style.display = section === 'characters' ? 'flex' : 'none';
            
            resetAndLoad();
        });
    });

    // Filter Listeners
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            currentFilters.name = e.target.value;
            resetAndLoad();
        }, 500);
    });

    statusFilter.addEventListener('change', (e) => {
        currentFilters.status = e.target.value;
        resetAndLoad();
    });

    async function loadData(page = 1) {
        if (isLoading) return;
        
        isLoading = true;
        sentinel.style.display = 'flex';

        // Add a safety pause before the actual fetch to respect the API limits
        await new Promise(resolve => setTimeout(resolve, 200));

        let data;
        try {
            if (currentSection === 'characters') {
                data = await RickAndMortyAPI.getCharacters(page, currentFilters);
            } else if (currentSection === 'locations') {
                data = await RickAndMortyAPI.getLocations(page);
            } else if (currentSection === 'episodes') {
                data = await RickAndMortyAPI.getEpisodes(page);
            }
            
            if (page === 1) {
                characterGrid.innerHTML = '';
            }

            if (data && data.results && data.results.length > 0) {
                renderData(data.results);
                hasMore = !!data.info.next;
            } else if (data && data.error === 'rate-limit') {
                handleError('⚠️ Too many requests. Please wait a moment.');
            } else {
                hasMore = false;
                if (page === 1) {
                    characterGrid.innerHTML = `<p class="no-results">No ${currentSection} found matching your criteria.</p>`;
                }
            }
        } catch (error) {
            console.error('Error loading data:', error);
            // CORS errors on 429 usually fall here as TypeError: Failed to fetch
            handleError('⚠️ Connection throttle detected. Please scroll slower.');
        } finally {
            isLoading = false;
            if (!hasMore) {
                sentinel.style.display = 'none';
            }
        }
    }

    function handleError(message) {
        hasMore = false; 
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-card';
        errorMsg.innerHTML = `
            <p>${message}</p>
            <button onclick="location.reload()" class="retry-btn">Retry</button>
        `;
        characterGrid.appendChild(errorMsg);
        sentinel.style.display = 'none';
    }

    function resetAndLoad() {
        currentPage = 1;
        hasMore = true;
        loadData(1);
    }

    function renderData(items) {
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            
            if (currentSection === 'characters') {
                const statusClass = `status-${item.status.toLowerCase()}`;
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy">
                    <div class="card-content">
                        <h2 class="card-title">${item.name}</h2>
                        <div class="card-status ${statusClass}">
                            <span class="status-dot"></span>
                            ${item.status} - ${item.species}
                        </div>
                        <div class="card-info">
                            <span class="info-label">Last known location:</span>
                            <span class="info-value">${item.location.name}</span>
                            <span class="info-label">First seen in:</span>
                            <span class="info-value">${item.origin.name}</span>
                        </div>
                    </div>
                `;
            } else if (currentSection === 'locations') {
                card.innerHTML = `
                    <div class="card-content">
                        <h2 class="card-title">${item.name}</h2>
                        <div class="card-info">
                            <span class="info-label">Type:</span>
                            <span class="info-value">${item.type || 'Unknown'}</span>
                            <span class="info-label">Dimension:</span>
                            <span class="info-value">${item.dimension || 'Unknown'}</span>
                            <span class="info-label">Residents:</span>
                            <span class="info-value">${item.residents.length} characters</span>
                        </div>
                    </div>
                `;
            } else if (currentSection === 'episodes') {
                card.innerHTML = `
                    <div class="card-content">
                        <h2 class="card-title">${item.name}</h2>
                        <div class="card-info">
                            <span class="info-label">Episode:</span>
                            <span class="info-value">${item.episode}</span>
                            <span class="info-label">Air Date:</span>
                            <span class="info-value">${item.air_date}</span>
                            <span class="info-label">Characters:</span>
                            <span class="info-value">${item.characters.length} characters</span>
                        </div>
                    </div>
                `;
            }
            characterGrid.appendChild(card);
        });
    }
});