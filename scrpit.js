const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('loadMore');
let imageCount = 40; // start with 40 images

// Function to create image cards
function createImageCard(id) {
    // Random height to simulate Pixabay-style variation
    const height = Math.floor(Math.random() * 150) + 250; // 250-400px height
    const imgUrl = `https://picsum.photos/300/${height}?random=${id}`;

    const wrapper = document.createElement('div');
    wrapper.classList.add('img-wrapper');

    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = `Random Image ${id}`;

    const overlay = document.createElement('div');
    overlay.classList.add('overlay');
    overlay.innerHTML = `
        <button onclick="likeImage(this)">❤️ Like</button>
        <button onclick="saveImage('${imgUrl}')">💾 Save</button>
        <button onclick="commentImage('${imgUrl}')">💬 Comment</button>
      `;

    wrapper.appendChild(img);
    wrapper.appendChild(overlay);
    gallery.appendChild(wrapper);
}

// Initial load of 40 images
for (let i = 1; i <= imageCount; i++) {
    createImageCard(i);
}

// Load more images on button click
loadMoreBtn.addEventListener('click', () => {
    for (let i = imageCount + 1; i <= imageCount + 12; i++) {
        createImageCard(i);
    }
    imageCount += 12;
});

// Button actions
function likeImage(btn) {
    btn.textContent = "❤️ Liked";
}

function saveImage(url) {
    alert("Image saved: " + url);
}

function commentImage(url) {
    const comment = prompt("Leave a comment for this image:");
    if (comment) {
        alert(`Your comment on this image:\n"${comment}"`);
    }
}
