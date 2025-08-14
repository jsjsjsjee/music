from flask import Flask, render_template, request, jsonify
from googleapiclient.discovery import build
import yt_dlp

app = Flask(__name__)

# Your YouTube API Key
YOUTUBE_API_KEY = "AIzaSyC_oOQtUxw1Yn4NLskejr1T8vnIUJZvVi4"
youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/search", methods=["GET"])
def search():
    query = request.args.get("q")
    request_api = youtube.search().list(
        part="snippet",
        q=query,
        maxResults=5,
        type="video"
    )
    response = request_api.execute()

    results = []
    for item in response["items"]:
        results.append({
            "title": item["snippet"]["title"],
            "videoId": item["id"]["videoId"],
            "thumbnail": item["snippet"]["thumbnails"]["medium"]["url"]
        })

    return jsonify(results)

@app.route("/get_audio", methods=["GET"])
def get_audio():
    video_id = request.args.get("id")
    url = f"https://www.youtube.com/watch?v={video_id}"

    ydl_opts = {
        'format': 'bestaudio/best',
        'quiet': True,
        'noplaylist': True
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)
        audio_url = info["url"]

    return jsonify({"audio_url": audio_url})

if __name__ == "__main__":
    app.run(debug=True)
