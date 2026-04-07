const BASE_URL = 'https://rickandmortyapi.com/api';

const RickAndMortyAPI = {
    async getCharacters(page = 1, filters = {}) {
        let url = `${BASE_URL}/character/?page=${page}`;
        
        if (filters.name) url += `&name=${encodeURIComponent(filters.name)}`;
        if (filters.status) url += `&status=${filters.status}`;
        
        try {
            const response = await fetch(url);
            
            if (response.status === 429) {
                console.warn('Rate limit exceeded. Please wait a moment.');
                return { results: [], info: { next: null }, error: 'rate-limit' };
            }

            if (!response.ok) {
                if (response.status === 404) return { results: [], info: { next: null } };
                throw new Error(`API Error: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching characters:', error);
            return { results: [], info: { next: null }, error: 'network-error' };
        }
    },

    async getLocations(page = 1) {
        try {
            const response = await fetch(`${BASE_URL}/location/?page=${page}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching locations:', error);
            return { results: [], info: { next: null } };
        }
    },

    async getEpisodes(page = 1) {
        try {
            const response = await fetch(`${BASE_URL}/episode/?page=${page}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching episodes:', error);
            return { results: [], info: { next: null } };
        }
    }
};