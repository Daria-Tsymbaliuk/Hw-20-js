const API_KEY = '54743839-4037ed339ef3d65e3dfd14f22'; 
const BASE_URL = 'https://pixabay.com/api/';

const refs = {
    searchForm: document.getElementById('search-form'),
    gallery: document.querySelector('.gallery'),
    loadMoreBtn: document.getElementById('load-more'),
};

let searchQuery = '';
let page = 1;

async function fetchImages(query, pageNum) {
    const url = `${BASE_URL}?image_type=photo&orientation=horizontal&q=${query}&page=${pageNum}&per_page=12&key=${API_KEY}`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Помилка завантаження');
        const data = await response.json();
        return data.hits;
    } catch (error) {
        console.error("Fetch error: ", error);
        alert("Щось пішло не так при завантаженні зображень.");
        return [];
    }
}


function renderGallery(images) {
    const markup = images.map(({ webformatURL, largeImageURL, likes, views, comments, downloads, tags }) => {
        return `
        <li class="gallery-item">
            <div class="photo-card">
                <img src="${webformatURL}" alt="${tags}" data-source="${largeImageURL}" />
                <div class="stats">
                    <p class="stats-item"><i class="material-icons">thumb_up</i>${likes}</p>
                    <p class="stats-item"><i class="material-icons">visibility</i>${views}</p>
                    <p class="stats-item"><i class="material-icons">comment</i>${comments}</p>
                    <p class="stats-item"><i class="material-icons">cloud_download</i>${downloads}</p>
                </div>
            </div>
        </li>`;
    }).join('');

    refs.gallery.insertAdjacentHTML('beforeend', markup);
}


refs.searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    searchQuery = e.currentTarget.elements.query.value.trim();
    if (!searchQuery) return;


    page = 1;
    refs.gallery.innerHTML = '';
    refs.loadMoreBtn.classList.add('is-hidden');

    await loadAndRender();
});


refs.loadMoreBtn.addEventListener('click', async () => {
    page += 1;
    await loadAndRender();
    
    setTimeout(() => {
        refs.loadMoreBtn.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
        });
    }, 200);
});


async function loadAndRender() {
    try {
        const images = await fetchImages(searchQuery, page);
        
        if (images.length === 0) {
            alert("Нічого не знайдено.");
            return;
        }

        renderGallery(images);
        refs.loadMoreBtn.classList.remove('is-hidden');
    } catch (err) {
        console.error("Render error: ", err);
    }
}