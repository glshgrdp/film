const movies = [
    { id: 1, title: "Catch Me If You Can", cat: "Biyografi", imdb: 8.1, img: "catchmeifyoucan.jpg", vid: "https://www.youtube.com/embed/s-7pyIxz8Qg", desc: "Genç bir dolandırıcının FBI ile olan kovalamacası." },
    { id: 2, title: "The Dark Knight", cat: "Aksiyon", imdb: 9.0, img: "darkknight.jpg", vid: "https://www.youtube.com/embed/EXeTwQWrcwY", desc: "Batman, Joker'in yarattığı kaosla yüzleşiyor." },
    { id: 3, title: "Fast and Furious", cat: "Aksiyon", imdb: 6.8, img: "fastandfruious_.jpg", vid: "https://www.youtube.com/embed/2TAOizOnNPo", desc: "Hız, arabalar ve aile bağları." },
    { id: 4, title: "The Godfather", cat: "Suç", imdb: 9.2, img: "godfather.jpg", vid: "https://www.youtube.com/embed/sY1S34973zA", desc: "Bir mafya ailesinin epik hikayesi." },
    { id: 5, title: "Inception", cat: "Bilim Kurgu", imdb: 8.8, img: "inception.jpg", vid: "https://www.youtube.com/embed/YoHD9XEInc0", desc: "Zihin hırsızlığı ve rüya içinde rüya." },
    { id: 6, title: "Interstellar", cat: "Bilim Kurgu", imdb: 8.7, img: "Interstellar_poster.jpg", vid: "https://www.youtube.com/embed/zSWdZVtXT7E", desc: "İnsanlığın kurtuluşu için galaksiler arası yolculuk." },
    { id: 7, title: "The Matrix", cat: "Aksiyon", imdb: 8.7, img: "matrix_post_twitter.jpg", vid: "https://www.youtube.com/embed/vKQi3bBA1y8", desc: "Gerçeklik bir simülasyondur." },
    { id: 8, title: "Seven", cat: "Gizem", imdb: 8.6, img: "seven.jpg", vid: "https://www.youtube.com/embed/znmZoVkCjpI", desc: "Yedi ölümcül günahı işleyen bir seri katilin peşinde." },
    { id: 9, title: "Titanic", cat: "Dram", imdb: 7.9, img: "titanic.jpg", vid: "https://www.youtube.com/embed/CHekzSiZqhM", desc: "Batmayan gemide imkansız bir aşk." }
];

function addToFavorites(id) {
    // Mevcut favorileri al, yoksa boş dizi oluştur
    let favs = JSON.parse(localStorage.getItem('netflix_favs')) || [];
    
    // Eğer film zaten listede yoksa ekle
    if (!favs.includes(id)) {
        favs.push(id);
        localStorage.setItem('netflix_favs', JSON.stringify(favs));
        alert("Film listenize eklendi!");
    } else {
        alert("Bu film zaten listenizde mevcut.");
    }
}


function renderMovies() {
    const grid = document.getElementById('movie-grid');
    if (!grid) return;
    grid.innerHTML = ""; // Önce içini temizle

    movies.forEach(movie => {
        grid.innerHTML += `
            <div class="col">
                <div class="card movie-card text-white h-100" onclick="location.href='product.html?id=${movie.id}'">
                    <img src="${movie.img}" class="card-img-top" alt="${movie.title}">
                    <div class="card-body px-0">
                        <h6 class="fw-bold mb-0">${movie.title}</h6>
                        <small class="text-secondary">${movie.cat} | ⭐ ${movie.imdb}</small>
                    </div>
                </div>
            </div>
        `;
    });
}

document.addEventListener('DOMContentLoaded', renderMovies);