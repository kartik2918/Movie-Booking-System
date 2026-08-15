export const movies = [
  {
    id: '1',
    title: 'Dune: Part Two',
    image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?auto=format&fit=crop&w=800&q=80',
    poster: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=80',
    synopsis: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    rating: '8.8',
    duration: '166 min',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    director: 'Denis Villeneuve',
    status: 'now_showing',
    trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
    pricing: { silver: 250, gold: 400, platinum: 600 }
  },
  {
    id: '2',
    title: 'Oppenheimer',
    image: 'https://images.unsplash.com/photo-1440407876336-62333a6f010f?auto=format&fit=crop&w=800&q=80',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
    synopsis: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    rating: '8.4',
    duration: '180 min',
    genre: ['Biography', 'Drama', 'History'],
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
    director: 'Christopher Nolan',
    status: 'now_showing',
    trailerUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
    pricing: { silver: 200, gold: 350, platinum: 500 }
  },
  {
    id: '3',
    title: 'Spider-Man: Across the Spider-Verse',
    image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=800&q=80',
    poster: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&w=800&q=80',
    synopsis: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    rating: '8.7',
    duration: '140 min',
    genre: ['Animation', 'Action', 'Adventure'],
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac'],
    director: 'Joaquim Dos Santos',
    status: 'now_showing',
    trailerUrl: 'https://www.youtube.com/watch?v=shW9i6k8cB0',
    pricing: { silver: 150, gold: 250, platinum: 400 }
  },
  {
    id: '4',
    title: 'The Dark Knight',
    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
    synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    rating: '9.0',
    duration: '152 min',
    genre: ['Action', 'Crime', 'Drama'],
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    director: 'Christopher Nolan',
    status: 'now_showing',
    trailerUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    pricing: { silver: 200, gold: 300, platinum: 450 }
  },
  {
    id: '5',
    title: 'Deadpool & Wolverine',
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&w=800&q=80',
    poster: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?auto=format&fit=crop&w=800&q=80',
    synopsis: 'Wolverine is recovering from his injuries when he crosses paths with the loudmouth, Deadpool. They team up to defeat a common enemy.',
    rating: 'NR',
    duration: '127 min',
    genre: ['Action', 'Comedy', 'Sci-Fi'],
    cast: ['Ryan Reynolds', 'Hugh Jackman', 'Emma Corrin'],
    director: 'Shawn Levy',
    status: 'coming_soon',
    trailerUrl: 'https://www.youtube.com/watch?v=73_1biulkYk',
    pricing: { silver: 250, gold: 350, platinum: 500 }
  }
];

export const showtimes = [
  '10:30 AM', '01:15 PM', '04:00 PM', '07:30 PM', '10:45 PM'
];

export const generateSeats = (pricing = { silver: 200, gold: 300, platinum: 500 }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  const layout = [];

  for (let r = 0; r < rows.length; r++) {
    const row = [];
    
    let seatClass = 'silver';
    let seatPrice = pricing.silver;
    
    if (r >= 3 && r <= 5) { // D, E, F
      seatClass = 'gold';
      seatPrice = pricing.gold;
    } else if (r >= 6) { // G, H
      seatClass = 'platinum';
      seatPrice = pricing.platinum;
    }

    for (let s = 1; s <= seatsPerRow; s++) {
      // Create a gap in the middle
      if (s === 6 || s === 7) {
        row.push(null); // Pathway
        continue;
      }
      
      const isOccupied = Math.random() < 0.3; // 30% chance of being occupied
      
      row.push({
        id: `${rows[r]}${s}`,
        row: rows[r],
        number: s,
        status: isOccupied ? 'occupied' : 'available',
        price: seatPrice,
        seatClass
      });
    }
    layout.push(row);
  }
  
  return layout;
};
