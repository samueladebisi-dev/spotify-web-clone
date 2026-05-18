export const COLORS = [
  '#1DB954', '#E91429', '#509BF5', '#F037A5',
  '#FF6437', '#2D46B9', '#8400E7', '#C5005A',
]

export const artists = [
  { id: 'a1', name: 'The Weeknd', color: '#E91429', followers: '38.2M' },
  { id: 'a2', name: 'Dua Lipa', color: '#F037A5', followers: '29.1M' },
  { id: 'a3', name: 'Drake', color: '#509BF5', followers: '55.4M' },
  { id: 'a4', name: 'Billie Eilish', color: '#1DB954', followers: '44.3M' },
  { id: 'a5', name: 'Taylor Swift', color: '#8400E7', followers: '89.7M' },
  { id: 'a6', name: 'Post Malone', color: '#FF6437', followers: '32.6M' },
]

export const albums = [
  { id: 'al1', title: 'After Hours', artist: 'The Weeknd', artistId: 'a1', year: 2020, color: '#E91429', gradient: 'linear-gradient(135deg, #E91429, #6b0011)' },
  { id: 'al2', title: 'Future Nostalgia', artist: 'Dua Lipa', artistId: 'a2', year: 2020, color: '#F037A5', gradient: 'linear-gradient(135deg, #F037A5, #7a0052)' },
  { id: 'al3', title: 'Certified Lover Boy', artist: 'Drake', artistId: 'a3', year: 2021, color: '#509BF5', gradient: 'linear-gradient(135deg, #509BF5, #1a4fa0)' },
  { id: 'al4', title: 'Happier Than Ever', artist: 'Billie Eilish', artistId: 'a4', year: 2021, color: '#1DB954', gradient: 'linear-gradient(135deg, #1DB954, #0a5c27)' },
  { id: 'al5', title: 'Midnights', artist: 'Taylor Swift', artistId: 'a5', year: 2022, color: '#8400E7', gradient: 'linear-gradient(135deg, #8400E7, #3d0069)' },
  { id: 'al6', title: "Hollywood's Bleeding", artist: 'Post Malone', artistId: 'a6', year: 2019, color: '#FF6437', gradient: 'linear-gradient(135deg, #FF6437, #8a2400)' },
]

export const songs = [
  { id: 's1', title: 'Blinding Lights', artist: 'The Weeknd', albumId: 'al1', album: 'After Hours', duration: 200, color: '#E91429' },
  { id: 's2', title: 'Save Your Tears', artist: 'The Weeknd', albumId: 'al1', album: 'After Hours', duration: 215, color: '#E91429' },
  { id: 's3', title: 'In Your Eyes', artist: 'The Weeknd', albumId: 'al1', album: 'After Hours', duration: 238, color: '#E91429' },
  { id: 's4', title: 'After Hours', artist: 'The Weeknd', albumId: 'al1', album: 'After Hours', duration: 361, color: '#E91429' },
  { id: 's5', title: 'Levitating', artist: 'Dua Lipa', albumId: 'al2', album: 'Future Nostalgia', duration: 203, color: '#F037A5' },
  { id: 's6', title: "Don't Start Now", artist: 'Dua Lipa', albumId: 'al2', album: 'Future Nostalgia', duration: 183, color: '#F037A5' },
  { id: 's7', title: 'Physical', artist: 'Dua Lipa', albumId: 'al2', album: 'Future Nostalgia', duration: 193, color: '#F037A5' },
  { id: 's8', title: 'Prisoner', artist: 'Dua Lipa', albumId: 'al2', album: 'Future Nostalgia', duration: 214, color: '#F037A5' },
  { id: 's9', title: 'Champagne Poetry', artist: 'Drake', albumId: 'al3', album: 'Certified Lover Boy', duration: 340, color: '#509BF5' },
  { id: 's10', title: 'Way 2 Sexy', artist: 'Drake', albumId: 'al3', album: 'Certified Lover Boy', duration: 252, color: '#509BF5' },
  { id: 's11', title: 'Girls Want Girls', artist: 'Drake', albumId: 'al3', album: 'Certified Lover Boy', duration: 235, color: '#509BF5' },
  { id: 's12', title: 'TSU', artist: 'Drake', albumId: 'al3', album: 'Certified Lover Boy', duration: 196, color: '#509BF5' },
  { id: 's13', title: 'Getting Older', artist: 'Billie Eilish', albumId: 'al4', album: 'Happier Than Ever', duration: 244, color: '#1DB954' },
  { id: 's14', title: 'Happier Than Ever', artist: 'Billie Eilish', albumId: 'al4', album: 'Happier Than Ever', duration: 295, color: '#1DB954' },
  { id: 's15', title: 'NDA', artist: 'Billie Eilish', albumId: 'al4', album: 'Happier Than Ever', duration: 218, color: '#1DB954' },
  { id: 's16', title: 'Lost Cause', artist: 'Billie Eilish', albumId: 'al4', album: 'Happier Than Ever', duration: 200, color: '#1DB954' },
  { id: 's17', title: 'Lavender Haze', artist: 'Taylor Swift', albumId: 'al5', album: 'Midnights', duration: 202, color: '#8400E7' },
  { id: 's18', title: 'Anti-Hero', artist: 'Taylor Swift', albumId: 'al5', album: 'Midnights', duration: 200, color: '#8400E7' },
  { id: 's19', title: 'Snow on the Beach', artist: 'Taylor Swift', albumId: 'al5', album: 'Midnights', duration: 265, color: '#8400E7' },
  { id: 's20', title: 'Midnight Rain', artist: 'Taylor Swift', albumId: 'al5', album: 'Midnights', duration: 174, color: '#8400E7' },
  { id: 's21', title: 'Circles', artist: 'Post Malone', albumId: 'al6', album: "Hollywood's Bleeding", duration: 215, color: '#FF6437' },
  { id: 's22', title: 'Sunflower', artist: 'Post Malone', albumId: 'al6', album: "Hollywood's Bleeding", duration: 158, color: '#FF6437' },
  { id: 's23', title: 'Wow.', artist: 'Post Malone', albumId: 'al6', album: "Hollywood's Bleeding", duration: 149, color: '#FF6437' },
  { id: 's24', title: 'Goodbyes', artist: 'Post Malone', albumId: 'al6', album: "Hollywood's Bleeding", duration: 175, color: '#FF6437' },
]

export const playlists = [
  { id: 'p1', name: 'Chill Vibes', description: 'Perfect songs to unwind and relax.', color: '#1DB954', gradient: 'linear-gradient(135deg, #1DB954, #0a5c27)', songIds: ['s1','s5','s13','s17','s6'] },
  { id: 'p2', name: 'Late Night Drive', description: 'Music for those late night drives.', color: '#509BF5', gradient: 'linear-gradient(135deg, #509BF5, #1a4fa0)', songIds: ['s2','s4','s9','s21','s15'] },
  { id: 'p3', name: 'Pop Hits 2024', description: 'Top pop hits you cannot stop listening to.', color: '#F037A5', gradient: 'linear-gradient(135deg, #F037A5, #7a0052)', songIds: ['s5','s6','s7','s17','s18'] },
  { id: 'p4', name: 'Workout Mix', description: 'High energy tracks to fuel your workout.', color: '#FF6437', gradient: 'linear-gradient(135deg, #FF6437, #8a2400)', songIds: ['s23','s10','s22','s3','s7'] },
  { id: 'p5', name: 'Sad Hours', description: 'Emotional tracks for the feels.', color: '#8400E7', gradient: 'linear-gradient(135deg, #8400E7, #3d0069)', songIds: ['s4','s14','s19','s13','s2'] },
  { id: 'p6', name: 'R&B Essentials', description: 'The best R&B tracks, all in one place.', color: '#E91429', gradient: 'linear-gradient(135deg, #E91429, #6b0011)', songIds: ['s1','s2','s3','s11','s12'] },
]

export const featuredPlaylists = ['p1', 'p3', 'p4', 'p2']
export const recentlyPlayed = ['al1', 'al5', 'al2', 'al4', 'al3', 'al6']

export function getSongsByIds(ids) {
  return ids.map(id => songs.find(s => s.id === id)).filter(Boolean)
}
export function getAlbumById(id) { return albums.find(a => a.id === id) }
export function getPlaylistById(id) { return playlists.find(p => p.id === id) }
export function getSongsByAlbum(albumId) { return songs.filter(s => s.albumId === albumId) }
