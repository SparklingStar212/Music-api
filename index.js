const express = require('express')
const cors = require('cors')
const app = express()
const PORT = 3000
app.use(cors())

const musicApi = [
  {id: 1, artistName: "Anthem Worship, Genavevei Linkowski, Mass Anthem", albumName: "Praise", songTitle: "Gratitude", SongURL: "https://open.spotify.com/track/4C2kRAcdL001H9Wid1iFiH?si=44024084b1ea4e8a", songLength: "4:21", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 2, artistName: "Genavevei Linkowski", albumName: "Way Maker", songTitle: "Way Maker", SongURL: "https://open.spotify.com/track/1rgnBhdG2JDFTbYkYRZAku?si=9f0e8https://open.spotify.com/track/2zrT43h4PM4e2OVGA8nUAU?si=05fd298c664f4ed9", songLength: "6:40", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 3, artistName: "Don Moen", albumName: "Hiding Place", songTitle: "He Never Sleeps", SongURL: "https://open.spotify.com/track/6eU3tNAFg6s84VtlimW65E?si=0c7df09e25844598", songLength: "4:04", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 4, artistName: "Chris Tomlin", albumName: "Holy Roar", songTitle: "Resurrection Power", SongURL: "https://open.spotify.com/track/2zrT43h4PM4e2OVGA8nUAU?si=05fd298c664f4ed9", songLength: "4:25", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 5, artistName: "Hillsong Worship", albumName: "What A Beautiful Name", songTitle: "What A Beautiful Name", SongURL: "https://open.spotify.com/track/1m3Pq4jv1k1bq8W6dXhS9s?si=3c2f6e2f6b6c4e2b", songLength: "5:41", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 6, artistName: "Elevation Worship", albumName: "Graves Into Gardens", songTitle: "Graves Into Gardens", SongURL: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=a1b2c3d4e5f60708", songLength: "5:00", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 7, artistName: "Bethel Music", albumName: "The Blessing", songTitle: "The Blessing", SongURL: "https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P?si=abcdef1234567890", songLength: "4:50", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 8, artistName: "Lauren Daigle", albumName: "Look Up Child", songTitle: "You Say", SongURL: "https://open.spotify.com/track/7ouMYWpwJ422jRcDASZB7P?si=0987654321fedcba", songLength: "4:35", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 9, artistName: "Tasha Cobbs Leonard", albumName: "Heart. Passion. Pursuit.", songTitle: "Break Every Chain", SongURL: "https://open.spotify.com/track/5Z9h3j3p4X1bq8W6dXhS9s?si=1122334455667788", songLength: "6:15", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 10, artistName: "Kari Jobe", albumName: "The Blessing (Live)", songTitle: "The Blessing", SongURL: "https://open.spotify.com/track/4VqPOruhp5EdPBeR92t6lQ?si=8877665544332211", songLength: "5:20", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 11, artistName: "Phil Wickham", albumName: "Living Hope", songTitle: "Living Hope", SongURL: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=a1b2c3d4e5f60708", songLength: "4:45", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 12, artistName: "Jesus Culture", albumName: "Living With A Fire", songTitle: "Living With A Fire", SongURL: "https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P?si=abcdef1234567890", songLength: "5:30", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 13, artistName: "Matt Redman", albumName: "10,000 Reasons", songTitle: "10,000 Reasons (Bless the Lord)", SongURL: "https://open.spotify.com/track/1rgnBhdG2JDFTbYkYRZAku?si=9f0e8d7c6b5a4e3f", songLength: "5:00", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"},
  {id: 14, artistName: "Cory Asbury", albumName: "Reckless Love", songTitle: "Reckless Love", SongURL: "https://open.spotify.com/track/2VxeLyX666F8uXCJ0dZF8B?si=abcdef1234567890", songLength: "5:20", albumCover: "https://img.freepik.com/free-vector/hand-drawn-music-notes-illustration_23-2151320661.jpg?semt=ais_incoming&w=740&q=80"}
]

app.get('/api/music', (req, res) => {
  res.send(musicApi)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})