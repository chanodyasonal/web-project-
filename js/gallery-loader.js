document.addEventListener('DOMContentLoaded', () => {
    AOS.init();

    // Elements
    const photoTab = document.getElementById('photo-tab');
    const cinemaTab = document.getElementById('cinema-tab');
    const albumGalleryPhoto = document.getElementById('album-gallery-photo');
    const photoGallery = document.getElementById('photo-gallery');
    const albumGalleryVideo = document.getElementById('album-gallery-video');
    const videoGallery = document.getElementById('video-gallery');

    // Function to show photo albums
    const showPhotoAlbums = () => {
        albumGalleryPhoto.style.display = 'flex';
        photoGallery.style.display = 'none';
        albumGalleryVideo.style.display = 'none';
        videoGallery.style.display = 'none';

        fetch('gallery/photos/gallery-loader.php?photo_albums=true')
            .then(response => response.json())
            .then(data => {
                albumGalleryPhoto.innerHTML = '';
                if (data.albums) {
                    data.albums.forEach(album => {
                        const albumName = album.split('/').pop().replace(/-/g, ' ').toUpperCase();
                        const firstImage = `${album}/${data.images[album][0]}`;
                        let col = document.createElement('div');
                        col.className = 'col-md-4';
                        col.innerHTML = `
                            <div class="image-overlay-card album-card" data-album-path="${album}">
                                <img src="${firstImage}" class="img-fluid rounded shadow" alt="${albumName} album cover">
                                <div class="overlay-content">
                                    <h5 class="fw-bold">${albumName}</h5>
                                </div>
                            </div>
                        `;
                        albumGalleryPhoto.appendChild(col);
                    });
                }
                
                document.querySelectorAll('.album-card').forEach(card => {
                    card.addEventListener('click', (e) => {
                        const albumPath = e.currentTarget.getAttribute('data-album-path');
                        showAlbumPhotos(albumPath);
                    });
                });
            })
            .catch(err => console.error("Error loading photo albums:", err));
    };

    // Function to show individual photos from a specific album
    const showAlbumPhotos = (albumPath) => {
        albumGalleryPhoto.style.display = 'none';
        photoGallery.style.display = 'flex';
        photoGallery.innerHTML = '';

        fetch(`gallery/photos/gallery-loader.php?album_path=${albumPath}`)
            .then(response => response.json())
            .then(data => {
                const albumName = albumPath.split('/').pop().replace(/-/g, ' ').toUpperCase();
                // Add a back button
                const backButton = document.createElement('div');
                backButton.className = 'col-12 mb-4';
                backButton.innerHTML = `
                    <button class="btn btn-outline-dark" id="back-to-albums">← Back to Albums</button>
                    <h3 class="mt-3 fw-bold">${albumName}</h3>
                `;
                photoGallery.appendChild(backButton);
                
                document.getElementById('back-to-albums').addEventListener('click', showPhotoAlbums);

                if (data.photos) {
                    data.photos.forEach(photo => {
                        let col = document.createElement('div');
                        col.className = 'col-md-4';
                        col.innerHTML = `
                            <a href="${photo}" data-lightbox="photo-album">
                                <img src="${photo}" class="img-fluid rounded shadow" alt="Photo from ${albumName}">
                            </a>
                        `;
                        photoGallery.appendChild(col);
                    });
                }
            })
            .catch(err => console.error("Error loading album photos:", err));
    };

    // Function to show video albums
    const showVideoAlbums = () => {
        albumGalleryPhoto.style.display = 'none';
        photoGallery.style.display = 'none';
        albumGalleryVideo.style.display = 'flex';
        videoGallery.style.display = 'none';

        fetch('gallery/photos/gallery-loader.php?video_albums=true')
            .then(response => response.json())
            .then(data => {
                albumGalleryVideo.innerHTML = '';
                if (data.albums) {
                    data.albums.forEach(album => {
                        const albumName = album.split('/').pop().replace(/-/g, ' ').toUpperCase();
                        const thumbnail = `${album}/thumbnail.jpg`; // Assuming thumbnail.jpg exists
                        let col = document.createElement('div');
                        col.className = 'col-md-4';
                        col.innerHTML = `
                            <div class="image-overlay-card video-album-card" style="cursor:pointer;" data-album-path="${album}">
                                <img src="${thumbnail}" class="img-fluid rounded shadow" alt="${albumName} album thumbnail">
                                <div class="overlay-content">
                                    <h5 class="fw-bold">${albumName}</h5>
                                    <div class="play-overlay position-absolute top-50 start-50 translate-middle">
                                        <span class="text-white fs-2">&#9658;</span>
                                    </div>
                                </div>
                            </div>
                        `;
                        albumGalleryVideo.appendChild(col);
                    });
                }

                document.querySelectorAll('.video-album-card').forEach(card => {
                    card.addEventListener('click', (e) => {
                        const albumPath = e.currentTarget.getAttribute('data-album-path');
                        showAlbumVideos(albumPath);
                    });
                });
            })
            .catch(err => console.error("Error loading video albums:", err));
    };
    
    // Function to show individual videos from a specific album
    const showAlbumVideos = (albumPath) => {
        albumGalleryVideo.style.display = 'none';
        videoGallery.style.display = 'flex';
        videoGallery.innerHTML = '';

        fetch(`gallery/photos/gallery-loader.php?video_album_path=${albumPath}`)
            .then(response => response.json())
            .then(data => {
                const albumName = albumPath.split('/').pop().replace(/-/g, ' ').toUpperCase();
                const backButton = document.createElement('div');
                backButton.className = 'col-12 mb-4';
                backButton.innerHTML = `
                    <button class="btn btn-outline-dark" id="back-to-video-albums">← Back to Albums</button>
                    <h3 class="mt-3 fw-bold">${albumName}</h3>
                `;
                videoGallery.appendChild(backButton);
                
                document.getElementById('back-to-video-albums').addEventListener('click', showVideoAlbums);

                if (data.videos) {
                    data.videos.forEach(video => {
                        let col = document.createElement('div');
                        col.className = 'col-md-6';
                        col.innerHTML = `
                            <div class="video-thumbnail position-relative" style="cursor:pointer;">
                                <video class="w-100 rounded shadow" muted>
                                    <source src="${video}" type="video/mp4">
                                </video>
                                <div class="play-overlay position-absolute top-50 start-50 translate-middle">
                                    <span class="text-white fs-2">&#9658;</span>
                                </div>
                            </div>
                        `;
                        col.querySelector('.video-thumbnail').addEventListener('click', () => {
                            document.getElementById('modalVideo').src = video;
                            new bootstrap.Modal(document.getElementById('videoModal')).show();
                        });
                        videoGallery.appendChild(col);
                    });
                }
            })
            .catch(err => console.error("Error loading videos from album:", err));
    };

    // Event listeners for tabs
    photoTab.addEventListener('click', (e) => {
        e.preventDefault();
        showPhotoAlbums();
    });

    cinemaTab.addEventListener('click', (e) => {
        e.preventDefault();
        showVideoAlbums();
    });

    // Initial load
    showPhotoAlbums();

    // Stop video when modal closes
    document.getElementById('modalVideo').addEventListener('hidden.bs.modal', () => {
        document.getElementById('modalVideo').pause();
        document.getElementById('modalVideo').src = '';
    });
});