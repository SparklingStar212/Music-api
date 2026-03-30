const express = require('express')
const app = express()
const PORT = 3000
import cors from 'cors'

app.use(cors())

const musicApi = [
  {artistName: "Anthem Worship, Genavevei Linkowski, Mass Anthem", albumName: "Praise", songTitle: "Gratitude", SongURL: "https://open.spotify.com/track/4C2kRAcdL001H9Wid1iFiH?si=44024084b1ea4e8a", songLength: "4:21"},
  {artistName: "Genavevei Linkowski", albumName: "Way Maker", songTitle: "Way Maker", SongURL: "https://open.spotify.com/track/1rgnBhdG2JDFTbYkYRZAku?si=9f0e8https://open.spotify.com/track/2zrT43h4PM4e2OVGA8nUAU?si=05fd298c664f4ed9", songLength: "6:40"},
  {artistName: "Don Moen", albumName: "Hiding Place", songTitle: "He Never Sleeps", SongURL: "https://open.spotify.com/track/6eU3tNAFg6s84VtlimW65E?si=0c7df09e25844598", songLength: "4:04"},
  {artistName: "Chris Tomlin", albumName: "Holy Roar", songTitle: "Resurrection Power", SongURL: "https://open.spotify.com/track/2zrT43h4PM4e2OVGA8nUAU?si=05fd298c664f4ed9", songLength: "4:25"},
  {artistName: "Hillsong Worship", albumName: "What A Beautiful Name", songTitle: "What A Beautiful Name", SongURL: "https://open.spotify.com/track/1m3Pq4jv1k1bq8W6dXhS9s?si=3c2f6e2f6b6c4e2b", songLength: "5:41"},
  {artistName: "Elevation Worship", albumName: "Graves Into Gardens", songTitle: "Graves Into Gardens", SongURL: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=1234567890abcdef", songLength: "5:30"},
  {artistName: "Bethel Music", albumName: "The Blessing", songTitle: "The Blessing", SongURL: "https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P?si=abcdef1234567890", songLength: "4:50"},
  {artistName: "Lauren Daigle", albumName: "Look Up Child", songTitle: "You Say", SongURL: "https://open.spotify.com/track/7ouMYWpwJ422jRcDASZB7P?si=0987654321fedcba", songLength: "4:35"},
  {artistName: "Tasha Cobbs Leonard", albumName: "Heart. Passion. Pursuit.", songTitle: "Break Every Chain", SongURL: "https://open.spotify.com/track/5Z9h3j3p4X1bq8W6dXhS9s?si=1122334455667788", songLength: "6:15"},
  {artistName: "Kari Jobe", albumName: "The Blessing (Live)", songTitle: "The Blessing", SongURL: "https://open.spotify.com/track/4VqPOruhp5EdPBeR92t6lQ?si=8877665544332211", songLength: "5:20"},
  {artistName: "Phil Wickham", albumName: "Living Hope", songTitle: "Living Hope", SongURL: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=a1b2c3d4e5f60708", songLength: "4:45"},
  {artistName: "Jesus Culture", albumName: "Living With A Fire", songTitle: "Living With A Fire", SongURL: "https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp?si=0f1e2d3c4b5a6978", songLength: "7:10"},
  {artistName: "Matt Redman", albumName: "10,000 Reasons", songTitle: "10,000 Reasons (Bless the Lord)", SongURL: "https://open.spotify.com/track/1rgnBhdG2JDFTbYkYRZAku?si=9f0e8d7c6b5a4e3f", songLength: "5:00"},
  {artistName: "Cory Asbury", albumName: "Reckless Love", songTitle: "Reckless Love", SongURL: "https://open.spotify.com/track/6eU3tNAFg6s84VtlimW65E?si=0c7df09e25844598", songLength: "5:25"},
  {artistName: "Elevation Worship & Maverick City Music", albumName: "Jireh", songTitle: "Jireh", SongURL: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b?si=1234567890abcdef", songLength: "4:55"},
  {artistName: "Natalie Grant", albumName: "No Stranger", songTitle: "No Stranger", SongURL: "https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P?si=abcdef1234567890", songLength: "4:15"}
]

app.get('/api/music', (req, res) => {
  res.send(musicApi)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})