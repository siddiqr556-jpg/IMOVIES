
import { useEffect, useState } from "react";
import "./MovieDetails.css";

const movieDetails = {
  "Salaar": {
    cast: [
      ["Prabhas", "Deva"],
      ["Prithviraj Sukumaran", "Varadha"],
      ["Shruti Haasan", "Aadhya"],
      ["Jagapathi Babu", "Raja Mannar"],
      ["Easwari Rao", "Deva's mother"],
      ["Tinnu Anand", "Gaikwad"]
    ],
    crew: [
      ["Prashanth Neel", "Director"],
      ["Vijay Kiragandur", "Producer"],
      ["Ravi Basrur", "Music Director"],
      ["Bhuvan Gowda", "Cinematographer"],
      ["Ujwal Kulkarni", "Editor"]
    ]
  },

  "Kalki 2898 AD": {
    cast: [
      ["Prabhas", "Bhairava"],
      ["Amitabh Bachchan", "Ashwatthama"],
      ["Kamal Haasan", "Supreme Yaskin"],
      ["Deepika Padukone", "SUM-80"],
      ["Disha Patani", "Roxie"],
      ["Shobana", "Mariam"],
      ["Saswata Chatterjee", "Commander Manas"],
      ["Anna Ben", "Kyra"]
    ],
    crew: [
      ["Nag Ashwin", "Director"],
      ["C. Aswani Dutt", "Producer"],
      ["Santhosh Narayanan", "Music Director"],
      ["Djordje Stojiljkovic", "Cinematographer"],
      ["Kotagiri Venkateswara Rao", "Editor"]
    ]
  },

  "Leo": {
    cast: [
      ["Vijay", "Parthiban / Leo"],
      ["Sanjay Dutt", "Antony Das"],
      ["Trisha", "Sathya"],
      ["Arjun Sarja", "Harold Das"],
      ["Gautham Menon", "Joshy"],
      ["Mysskin", "Shanmugham"],
      ["Madonna Sebastian", "Elisa"],
      ["George Maryan", "Napoleon"]
    ],
    crew: [
      ["Lokesh Kanagaraj", "Director"],
      ["Lalit Kumar", "Producer"],
      ["Anirudh Ravichander", "Music Director"],
      ["Manoj Paramahamsa", "Cinematographer"],
      ["Philomin Raj", "Editor"]
    ]
  },

  "Raja Saab": {
    cast: [
      ["Prabhas", "Raja Saab"],
      ["Sanjay Dutt", "Supporting Role"],
      ["Nidhhi Agerwal", "Lead Actress"],
      ["Malavika Mohanan", "Lead Actress"],
      ["Riddhi Kumar", "Supporting Role"],
      ["Zarina Wahab", "Supporting Role"],
      ["Boman Irani", "Supporting Role"]
    ],
    crew: [
      ["Maruthi", "Director"],
      ["T. G. Vishwa Prasad", "Producer"],
      ["Thaman S", "Music Director"],
      ["Karthik Palani", "Cinematographer"],
      ["Kotagiri Venkateshwara Rao", "Editor"]
    ]
  },

  "Pushpa 2": {
    cast: [
      ["Allu Arjun", "Pushpa Raj"],
      ["Rashmika Mandanna", "Srivalli"],
      ["Fahadh Faasil", "Bhanwar Singh Shekhawat"],
      ["Jagadeesh Prathap Bandari", "Kesava"],
      ["Rao Ramesh", "Supporting Role"],
      ["Sunil", "Mangalam Srinu"],
      ["Anasuya Bharadwaj", "Dakshayani"],
      ["Sreeleela", "Special Appearance"]
    ],
    crew: [
      ["Sukumar", "Director"],
      ["Naveen Yerneni", "Producer"],
      ["Y. Ravi Shankar", "Producer"],
      ["Devi Sri Prasad", "Music Director"],
      ["Mirosław Kuba Brożek", "Cinematographer"],
      ["Naveen Nooli", "Editor"]
    ]
  },

  "Jailer 2": {
    cast: [
      ["Rajinikanth", "Muthuvel Pandian"],
      ["S. J. Suryah", "Supporting Role"],
      ["Suraj Venjaramoodu", "Supporting Role"],
      ["Ramya Krishnan", "Vijaya"],
      ["Vidya Balan", "Supporting Role"],
      ["Mohanlal", "Special Appearance"],
      ["Shiva Rajkumar", "Special Appearance"],
      ["Yogi Babu", "Supporting Role"]
    ],
    crew: [
      ["Nelson Dilipkumar", "Director"],
      ["Kalanithi Maran", "Producer"],
      ["Anirudh Ravichander", "Music Director"],
      ["Vijay Kartik Kannan", "Cinematographer"],
      ["R. Nirmal", "Editor"]
    ]
  },

  "Master": {
    cast: [
      ["Vijay", "JD"],
      ["Vijay Sethupathi", "Bhavani"],
      ["Malavika Mohanan", "Charulatha"],
      ["Arjun Das", "Das"],
      ["Andrea Jeremiah", "Vanathi"],
      ["Shanthnu Bhagyaraj", "Bhargav"],
      ["Gouri Kishan", "Savitha"],
      ["Nassar", "College Principal"]
    ],
    crew: [
      ["Lokesh Kanagaraj", "Director"],
      ["Xavier Britto", "Producer"],
      ["Anirudh Ravichander", "Music Director"],
      ["Sathyan Sooryan", "Cinematographer"],
      ["Philomin Raj", "Editor"]
    ]
  },

  "Vikram": {
    cast: [
      ["Kamal Haasan", "Vikram"],
      ["Vijay Sethupathi", "Santhanam"],
      ["Fahadh Faasil", "Amar"],
      ["Suriya", "Rolex"],
      ["Narain", "Bejoy"],
      ["Kalidas Jayaram", "Prabhanjan"],
      ["Chemban Vinod Jose", "Police Officer"]
    ],
    crew: [
      ["Lokesh Kanagaraj", "Director"],
      ["Kamal Haasan", "Producer"],
      ["Anirudh Ravichander", "Music Director"],
      ["Girish Gangadharan", "Cinematographer"],
      ["Philomin Raj", "Editor"]
    ]
  },

  "Avengers Dooms Day": {
    cast: [
      ["Robert Downey Jr.", "Doctor Doom"],
      ["Chris Evans", "Cast Member"],
      ["Chris Hemsworth", "Thor"],
      ["Pedro Pascal", "Cast Member"],
      ["Vanessa Kirby", "Cast Member"],
      ["Anthony Mackie", "Captain America"],
      ["Paul Rudd", "Ant-Man"],
      ["Florence Pugh", "Yelena Belova"],
      ["Tom Hiddleston", "Loki"],
      ["Patrick Stewart", "Professor X"],
      ["Ian McKellen", "Magneto"]
    ],
    crew: [
      ["Anthony Russo", "Director"],
      ["Joe Russo", "Director"],
      ["Stephen McFeely", "Writer"],
      ["Michael Waldron", "Writer"],
      ["Kevin Feige", "Producer"],
      ["Alan Silvestri", "Composer"]
    ]
  },

  "Mersal": {
    cast: [
      ["Vijay", "Vetri / Maaran"],
      ["S. J. Suryah", "Daniel Arockiyaraj"],
      ["Kajal Aggarwal", "Anu"],
      ["Samantha Ruth Prabhu", "Tara"],
      ["Nithya Menen", "Aishwarya"],
      ["Sathyaraj", "Rathnavel"],
      ["Vadivelu", "Vadivu"],
      ["Yogi Babu", "Supporting Role"]
    ],
    crew: [
      ["Atlee", "Director"],
      ["N. Ramasamy", "Producer"],
      ["Hema Rukmani", "Producer"],
      ["A. R. Rahman", "Music Director"],
      ["G. K. Vishnu", "Cinematographer"],
      ["Ruben", "Editor"]
    ]
  },

  "Khaidi": {
    cast: [
      ["Karthi", "Dilli"],
      ["Narain", "Bejoy"],
      ["George Maryan", "Napoleon"],
      ["Arjun Das", "Anbu"],
      ["Harish Uthaman", "Adaikalam"],
      ["Ramana", "Tips"],
      ["Dheena", "Kamatchi"]
    ],
    crew: [
      ["Lokesh Kanagaraj", "Director"],
      ["S. R. Prabhu", "Producer"],
      ["Sam C. S.", "Music Director"],
      ["Sathyan Sooryan", "Cinematographer"],
      ["Philomin Raj", "Editor"]
    ]
  },

  "Peddi": {
    cast: [
      ["Ram Charan", "Lead Role"],
      ["Janhvi Kapoor", "Lead Actress"],
      ["Shiva Rajkumar", "Supporting Role"],
      ["Jagapathi Babu", "Supporting Role"],
      ["Divyendu Sharma", "Supporting Role"]
    ],
    crew: [
      ["Buchi Babu Sana", "Director"],
      ["Venkata Satish Kilaru", "Producer"],
      ["A. R. Rahman", "Music Director"],
      ["R. Rathnavelu", "Cinematographer"],
      ["Naveen Nooli", "Editor"]
    ]
  },

  "Guntur Karam": {
    cast: [
      ["Mahesh Babu", "Ramana"],
      ["Sreeleela", "Amukta"],
      ["Meenakshi Chaudhary", "Raji"],
      ["Ramya Krishnan", "Vasundhara"],
      ["Jayaram", "Satyam"],
      ["Prakash Raj", "Venkata Swamy"],
      ["Jagapathi Babu", "Supporting Role"],
      ["Brahmanandam", "Supporting Role"]
    ],
    crew: [
      ["Trivikram Srinivas", "Director"],
      ["S. Radha Krishna", "Producer"],
      ["Thaman S", "Music Director"],
      ["Manoj Paramahamsa", "Cinematographer"],
      ["Naveen Nooli", "Editor"]
    ]
  },

  "OG": {
    cast: [
      ["Pawan Kalyan", "Ojas Gambheera"],
      ["Emraan Hashmi", "Omi Bhau"],
      ["Priyanka Arul Mohan", "Kanmani"],
      ["Arjun Das", "Supporting Role"],
      ["Prakash Raj", "Supporting Role"],
      ["Sriya Reddy", "Supporting Role"],
      ["Harish Uthaman", "Supporting Role"],
      ["Vennela Kishore", "Supporting Role"]
    ],
    crew: [
      ["Sujeeth", "Director"],
      ["D. V. V. Danayya", "Producer"],
      ["Thaman S", "Music Director"],
      ["Ravi K. Chandran", "Cinematographer"],
      ["Naveen Nooli", "Editor"]
    ]
  },

  "Devara": {
    cast: [
      ["N. T. Rama Rao Jr.", "Devara / Vara"],
      ["Saif Ali Khan", "Bhaira"],
      ["Janhvi Kapoor", "Thangam"],
      ["Prakash Raj", "Supporting Role"],
      ["Meka Srikanth", "Supporting Role"],
      ["Shine Tom Chacko", "Supporting Role"],
      ["Narain", "Supporting Role"],
      ["Murali Sharma", "Supporting Role"]
    ],
    crew: [
      ["Koratala Siva", "Director"],
      ["Sudhakar Mikkilineni", "Producer"],
      ["Nandamuri Kalyan Ram", "Producer"],
      ["Anirudh Ravichander", "Music Director"],
      ["R. Rathnavelu", "Cinematographer"],
      ["Sreekar Prasad", "Editor"]
    ]
  }
};

// Loads a public Wikipedia profile photograph without an API key.
function PersonPhoto({ name }) {
  const [photo, setPhoto] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadPhoto() {
      setLoading(true);
      setPhoto("");

      try {
        const url =
          "https://en.wikipedia.org/api/rest_v1/page/summary/" +
          encodeURIComponent(name.replaceAll(" ", "_"));

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Profile not found");
        }

        const data = await response.json();

        if (active && data.thumbnail?.source) {
          setPhoto(data.thumbnail.source);
        }
      } catch {
        if (active) setPhoto("");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPhoto();

    return () => {
      active = false;
    };
  }, [name]);

  return (
    <div className="cast-photo-placeholder">
      {photo ? (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          onError={() => setPhoto("")}
        />
      ) : (
        <span>{loading ? "Loading..." : name}</span>
      )}
    </div>
  );
}

function MovieDetails({ movie, details, onBookTickets, onClose }) {
  const movieInfo = details || movieDetails[movie?.title] || {};
  const cast = movieInfo.cast || [];
  const crew = movieInfo.crew || [];

  return (
    <div className="movie-details-page">
      <button className="details-back-button" onClick={onClose}>
        ← Back to Movies
      </button>

      <section className="movie-details-hero">
        <div className="movie-details-poster">
          <img
            src={movie?.poster}
            alt={`${movie?.title || "Movie"} poster`}
          />
        </div>

        <div className="movie-details-info">
          <p className="details-eyebrow">CINENOVA EXCLUSIVE</p>
          <h1>{movie?.title}</h1>
          <p className="details-genre">{movie?.genre || "Movie"}</p>
          <p className="details-theatre">
            <strong>Theatre:</strong>{" "}
            {movie?.theatre || "Check available theatres"}
          </p>

          <button
            className="details-book-button"
            onClick={onBookTickets}
          >
            Book Tickets
          </button>
        </div>
      </section>

      <section className="movie-details-section">
        <h2>About the Movie</h2>
        <p>
          Explore {movie?.title}, its cast, crew and movie information.
          Select Book Tickets to continue to the existing CineNova booking
          experience.
        </p>
      </section>

      <section className="movie-details-section">
        <h2>Trailer</h2>
        <p>
          Official trailer information will be added when a verified
          trailer is available.
        </p>
      </section>

      <section className="movie-details-section">
        <h2>Cast</h2>

        {cast.length > 0 ? (
          <div className="cast-grid">
            {cast.map(([name, role]) => (
              <div className="cast-card" key={`${name}-${role}`}>
                <PersonPhoto name={name} />
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Cast details will be updated soon.</p>
        )}
      </section>

      <section className="movie-details-section">
        <h2>Crew</h2>

        {crew.length > 0 ? (
          <div className="crew-grid">
            {crew.map(([name, role]) => (
              <div className="crew-card" key={`${name}-${role}`}>
                <PersonPhoto name={name} />
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Crew details will be updated soon.</p>
        )}
      </section>

      <div className="details-bottom-booking">
        <h2>Ready to watch {movie?.title}?</h2>
        <button
          className="details-book-button"
          onClick={onBookTickets}
        >
          Book Your Tickets
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
