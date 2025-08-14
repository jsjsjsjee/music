function searchSong() {
    let query = document.getElementById("searchBox").value.trim();
    if (!query) return;

    fetch(`/search?q=${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
            let resultsDiv = document.getElementById("results");
            resultsDiv.innerHTML = "";

            if (data.length === 0) {
                resultsDiv.innerHTML = `<p class="text-center text-warning">No results found.</p>`;
                return;
            }

            data.forEach(song => {
                let div = document.createElement("div");
                div.className = "col-md-4 col-sm-6 col-12";
                div.innerHTML = `
                    <div class="card text-light shadow-sm h-100">
                        <img src="${song.thumbnail}" class="card-img-top" alt="${song.title}">
                        <div class="card-body d-flex flex-column">
                            <h6 class="card-title mb-3">${song.title}</h6>
                            <button class="btn btn-success mt-auto" onclick="playAudio('${song.videoId}')">
                                ▶ Play
                            </button>
                        </div>
                    </div>
                `;
                resultsDiv.appendChild(div);
            });
        })
        .catch(err => {
            console.error(err);
            document.getElementById("results").innerHTML = `<p class="text-danger">Error fetching results.</p>`;
        });
}

function playAudio(videoId) {
    fetch(`/get_audio?id=${videoId}`)
        .then(res => res.json())
        .then(data => {
            let player = document.getElementById("audioPlayer");
            player.src = data.audio_url;
            player.play().catch(err => console.error("Playback failed:", err));
        })
        .catch(err => console.error(err));
}
