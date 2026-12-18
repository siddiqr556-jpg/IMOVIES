
import { useState } from "react";
import "./UpcomingMovies.css";

const upcomingMovies = [
  {
    id: 1,
    title: "Salaar: Part 2",
    subtitle: "Shouryaanga Parvam",
    image: "https://assets.telegraphindia.com/telegraph/2026/Oct/1792833982_salaar-2.jpg",
    genre: "Action • Drama • Thriller",
    language: "Telugu",
    releaseDate: "Not announced",
    director: "Prashanth Neel",
    cast: "Prabhas, Prithviraj Sukumaran, Shruti Haasan",
    producer: "Hombale Films",
    description: "The next chapter of Deva and Varadha's story returns to the world of Khansaar. The sequel is expected to continue the conflict and friendship established in Salaar: Part 1 – Ceasefire.",
    status: "Coming Soon",
  },
  {
    id: 2,
    title: "Kalki 2898 AD: Part 2",
    subtitle: "The epic continues",
    image: "https://m.media-amazon.com/images/M/MV5BMTM3ZGUwYTEtZTI5NS00ZmMyLTk2YmQtMWU4YjlhZTI3NjRjXkEyXkFqcGc%40._V1_.jpg",
    genre: "Science Fiction • Action • Fantasy",
    language: "Telugu",
    releaseDate: "Expected 2028",
    director: "Nag Ashwin",
    cast: "Prabhas and returning cast members",
    producer: "Vyjayanthi Movies",
    description: "The continuation of the futuristic mythological saga. The next chapter is expected to explore the conflict involving Bhairava, Supreme Yaskin and Ashwatthama.",
    status: "Coming Soon",
  },
  {
    id: 3,
    title: "Prabhas × Jithu Madhavan",
    subtitle: "#PxJM — Familiar face. Unfamiliar madness.",
    image: "https://www.hindustantimes.com/ht-img/img/2026/12/16/400x225/Prabhas_Jithu_1797399865893_tKdA_1797399873412_7onM_01fd9293-3032-4713-a688-340265b52e37_Biiv.jpg",
    genre: "Official genre not announced",
    language: "Pan-India",
    releaseDate: "Not announced",
    director: "Jithu Madhavan",
    cast: "Prabhas",
    producer: "UV Creations",
    description: "Prabhas has officially announced his collaboration with Malayalam filmmaker Jithu Madhavan. The announcement carries the tagline 'Familiar face. Unfamiliar madness.' The official title, full cast, storyline and release date have not yet been revealed.",
    status: "New Announcement",
  },
  {
    id: 4,
    title: "Spirit",
    subtitle: "A Sandeep Reddy Vanga film",
    image: "https://media.indulgexpress.com/indulgexpress%2F2026-01-17%2F9qlug0vs%2FHP.jpg?auto=format%2Ccompress&fit=crop&h=1200&rect=0%2C0%2C450%2C450&w=1200",
    genre: "Action • Crime • Drama",
    language: "Pan-India",
    releaseDate: "29 October 2027",
    director: "Sandeep Reddy Vanga",
    cast: "Prabhas, Triptii Dimri, Vivek Oberoi",
    producer: "T-Series",
    description: "An intense action drama featuring Prabhas in the lead role. The film is directed by Sandeep Reddy Vanga and features Triptii Dimri and Vivek Oberoi.",
    status: "Coming Soon",
  },
  {
    id: 5,
    title: "Fauzi",
    subtitle: "A Battalion Who Fights Alone",
    image: "https://www.hindustantimes.com/ht-img/img/2025/10/23/original/prabhas_1761199967683_1761200000717.jpg",
    genre: "Period • Action • Drama",
    language: "Telugu",
    releaseDate: "2027",
    director: "Hanu Raghavapudi",
    cast: "Prabhas, Imanvi, Mithun Chakraborty, Anupam Kher",
    producer: "Mythri Movie Makers",
    description: "A period action drama set around India's freedom struggle, featuring Prabhas as a soldier. The first-look poster presents the tagline 'A Battalion Who Fights Alone'.",
    status: "Coming Soon",
  },
  {
    id: 6,
    title: "Varanasi",
    subtitle: "The Arrival",
    image: "https://images.filmibeat.com/ph-big/2026/01/ss-rajamouli-varanasi-release-date-poster1769776636_6.jpg",
    genre: "Adventure • Action • Mythology",
    language: "Telugu",
    releaseDate: "7 April 2027",
    director: "S. S. Rajamouli",
    cast: "Mahesh Babu, Priyanka Chopra, Prithviraj Sukumaran",
    producer: "Sri Durga Arts • Showing Business",
    description: "A large-scale cinematic adventure directed by S. S. Rajamouli, starring Mahesh Babu as Rudhra, Priyanka Chopra as Mandakini and Prithviraj Sukumaran as Kumbha.",
    status: "Coming Soon",
  },
  {
    id: 7,
    title: "Dragon",
    subtitle: "Jr NTR × Prashanth Neel",
    image: "https://images.moneycontrol.com/static-mcnews/2026/05/20260521052921_dragon-jrntr.png?height=900&impolicy=website&width=1600",
    genre: "Action • Drama • Thriller",
    language: "Telugu",
    releaseDate: "11 June 2027",
    director: "Prashanth Neel",
    cast: "Jr NTR, Rukmini Vasanth, Anil Kapoor, Biju Menon",
    producer: "Mythri Movie Makers • NTR Arts",
    description: "An intense pan-India action film starring Jr NTR and directed by Prashanth Neel. The film marks their first collaboration and features NTR in a powerful new avatar.",
    status: "Coming Soon",
  },
  {
    id: 8,
    title: "Raaka",
    subtitle: "An Atlee film",
    image: "https://akm-img-a-in.tosshub.com/indiatoday/styles/medium_crop_simple/public/2026-07/allu_arjun_raaka_2_parts.jpg?VersionId=SOsZgrlhUbdnpJq9EVFKtVXHWRIr8rdB&size=750%3A%2A",
    genre: "Action • Fantasy",
    language: "Pan-India",
    releaseDate: "Not announced",
    director: "Atlee",
    cast: "Allu Arjun and announced cast members",
    producer: "Sun Pictures",
    description: "An upcoming large-scale film starring Allu Arjun and directed by Atlee. The first-look artwork reveals a striking, intense character design.",
    status: "Coming Soon",
  },
  {
    id: 9,
    title: "Sambarala Yeti Gattu",
    subtitle: "SYG",
    image: "https://cdn.district.in/movies-assets/images/cinema/SYG-366aaf50-bb94-11ef-b7ba-d38d54c71b9f.jpg",
    genre: "Action • Drama",
    language: "Telugu",
    releaseDate: "Not announced",
    director: "Rohith KP",
    cast: "Sai Dharam Tej",
    producer: "To be announced",
    description: "An upcoming Telugu action drama starring Sai Dharam Tej. Its first-look poster presents the actor in an intense warrior appearance.",
    status: "Coming Soon",
  },
  {
    id: 10,
    title: "Mysaa",
    subtitle: "Rashmika Mandanna",
    image: "https://www.hindustantimes.com/ht-img/img/2025/06/27/optimize/rashmika_mysaa_1751016236343_1751016236610_1751016242359.jpg",
    genre: "Action • Drama",
    language: "Pan-India",
    releaseDate: "Not announced",
    director: "Rawindra Pulle",
    cast: "Rashmika Mandanna",
    producer: "Unformula Films",
    description: "A female-led action drama starring Rashmika Mandanna in a fierce warrior role. The film is written and directed by Rawindra Pulle.",
    status: "Coming Soon",
  },
  {
    id: 11,
    title: "Mahakali",
    subtitle: "The Prasanth Varma Cinematic Universe",
    image: "https://www.hindustantimes.com/ht-img/img/2024/10/10/original/Mahakali_1728551360689.jpg",
    genre: "Fantasy • Superhero",
    language: "Telugu",
    releaseDate: "Check latest release update",
    director: "Puja Aparna Kolluru",
    cast: "Bhoomi Shetty",
    producer: "Riwaz Ramesh Duggal",
    description: "A female superhero film from the Prasanth Varma Cinematic Universe. The first poster features a young woman and a tiger in a dramatic golden setting.",
    status: "Movie Update",
  },
  {
    id: 12,
    title: "King",
    subtitle: "A Siddharth Anand film",
    image: "https://media.assettype.com/prajavani%2F2025-11-03%2Fojbvm6fv%2Ffile833lng9yckn1jek479g9.jpeg?auto=format%2Ccompress&fit=max&q=70&w=undefined",
    genre: "Action • Thriller",
    language: "Hindi",
    releaseDate: "2026",
    director: "Siddharth Anand",
    cast: "Shah Rukh Khan and ensemble cast",
    producer: "Red Chillies Entertainment • Marflix",
    description: "An action thriller starring Shah Rukh Khan and directed by Siddharth Anand. Its first-look poster presents a dark and intense appearance.",
    status: "Movie Update",
  },
  {
    id: 13,
    title: "Dada",
    subtitle: "Nandamuri Balakrishna • King of Chaos",
    image: "https://cf-images.assettype.com/cinemaexpress/2026-09-06/2vizkmyo/Balakrishnagopichand.jpg?auto=format%2Ccompress&fit=max&w=1200",
    genre: "Action • Crime • Suspense",
    language: "Telugu",
    releaseDate: "24 December 2026",
    director: "Gopichand Malineni",
    cast: "Nandamuri Balakrishna, Kajal Aggarwal, Manchu Manoj, Samuthirakani, R. Sarathkumar",
    producer: "Vriddhi Cinemas",
    description: "Nandamuri Balakrishna stars in this action entertainer directed by Gopichand Malineni. The first-look poster presents Balakrishna in a retro mass avatar.",
    status: "Coming Soon",
  },
  {
    id: 14,
    title: "Irandu Vaanam",
    subtitle: "Vishnu Vishal • Mamitha Baiju",
    image: "https://media.dinamani.com/dinamani/2026-04-06/6adeyj09/HFOOh5WbwAA7Ftv.jpg",
    genre: "Drama",
    language: "Tamil",
    releaseDate: "Already released",
    director: "Ram Kumar",
    cast: "Vishnu Vishal, Mamitha Baiju",
    producer: "Sathya Jyothi Films",
    description: "A Tamil film starring Vishnu Vishal and Mamitha Baiju, directed by Ram Kumar. The poster features a colourful illustrated setting.",
    status: "Released",
  },
  {
    id: 15,
    title: "Reality",
    subtitle: "Movie information awaiting confirmation",
    image: "",
    genre: "Not confirmed",
    language: "Not confirmed",
    releaseDate: "Not announced",
    director: "Not confirmed",
    cast: "Not confirmed",
    producer: "Not confirmed",
    description: "A matching upcoming movie poster and reliable film details could not be verified. This listing is retained temporarily until the correct movie is identified.",
    status: "Details Awaited",
  },
];

function MovieCard({ movie, onSelect }) {
  return (
    <article className="upcoming-card">
      <div className="upcoming-poster">
        {movie.image ? (
          <img
            src={movie.image}
            alt={`${movie.title} poster`}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement.classList.add("poster-image-error");
            }}
          />
        ) : (
          <div className="upcoming-poster-fallback">
            <span>🎬</span>
            <h3>{movie.title}</h3>
            <p>CINENOVA</p>
          </div>
        )}
        <span className="upcoming-status">{movie.status}</span>
      </div>

      <div className="upcoming-card-content">
        <p className="upcoming-genre">{movie.genre}</p>
        <h3>{movie.title}</h3>
        <p className="upcoming-subtitle">{movie.subtitle}</p>
        <div className="upcoming-release">
          <span>Release</span>
          <strong>{movie.releaseDate}</strong>
        </div>
        <button className="upcoming-details-button" onClick={() => onSelect(movie)}>
          View Movie Details
        </button>
      </div>
    </article>
  );
}

function MovieDetailsView({ movie, onBack }) {
  return (
    <section className="upcoming-details-page">
      <button className="upcoming-back-button" onClick={onBack}>
        ← Back to Upcoming Movies
      </button>

      <div className="upcoming-details-layout">
        <div className="upcoming-details-poster">
          {movie.image ? (
            <img src={movie.image} alt={`${movie.title} poster`} />
          ) : (
            <div className="upcoming-poster-fallback">
              <span>🎬</span>
              <h2>{movie.title}</h2>
              <p>CINENOVA</p>
            </div>
          )}
        </div>

        <div className="upcoming-details-info">
          <span className="upcoming-details-tag">{movie.status}</span>
          <h1>{movie.title}</h1>
          <h3>{movie.subtitle}</h3>
          <p className="upcoming-details-description">{movie.description}</p>

          <div className="upcoming-info-list">
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p><strong>Language:</strong> {movie.language}</p>
            <p><strong>Release:</strong> {movie.releaseDate}</p>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Cast:</strong> {movie.cast}</p>
            <p><strong>Production:</strong> {movie.producer}</p>
          </div>

          <p className="upcoming-note">
            Movie information will be updated when the makers announce
            further official details.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function UpcomingMovies() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  if (selectedMovie) {
    return (
      <MovieDetailsView
        movie={selectedMovie}
        onBack={() => setSelectedMovie(null)}
      />
    );
  }

  return (
    <section className="upcoming-section" id="upcoming-movies">
      <div className="upcoming-heading">
        <div>
          <p className="upcoming-eyebrow">COMING SOON TO CINENOVA</p>
          <h2>Upcoming Movies</h2>
          <p className="upcoming-intro">
            Discover movies arriving on the big screen.
          </p>
        </div>
      </div>

      <div className="upcoming-grid">
        {upcomingMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={setSelectedMovie}
          />
        ))}
      </div>
    </section>
  );
}
