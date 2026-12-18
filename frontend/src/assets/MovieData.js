
const movieDetails = {
  "Salaar": {
    cast: [
      { name: "Prabhas", role: "Devaratha Raisaar" },
      { name: "Prithviraj Sukumaran", role: "Vardharaja Mannaar" },
      { name: "Shruti Haasan", role: "Aadhya" },
      { name: "Jagapathi Babu", role: "Raja Mannaar" },
      { name: "Easwari Rao", role: "Deva's Mother" },
      { name: "Tinnu Anand", role: "Gaikwad" },
    ],
    crew: [
      { name: "Prashanth Neel", role: "Director & Writer" },
      { name: "Vijay Kiragandur", role: "Producer" },
      { name: "Ravi Basrur", role: "Music Director" },
      { name: "Bhuvan Gowda", role: "Cinematographer" },
      { name: "Ujwal Kulkarni", role: "Editor" },
    ],
  },

  "Kalki 2898 AD": {
    cast: [
      { name: "Prabhas", role: "Bhairava" },
      { name: "Amitabh Bachchan", role: "Ashwatthama" },
      { name: "Kamal Haasan", role: "Supreme Yaskin" },
      { name: "Deepika Padukone", role: "SUM-80 / Sumathi" },
      { name: "Disha Patani", role: "Roxie" },
      { name: "Shobana", role: "Mariam" },
      { name: "Saswata Chatterjee", role: "Commander Manas" },
      { name: "Anna Ben", role: "Kyra" },
    ],
    crew: [
      { name: "Nag Ashwin", role: "Director & Writer" },
      { name: "C. Aswani Dutt", role: "Producer" },
      { name: "Santhosh Narayanan", role: "Music Director" },
      { name: "Djordje Stojiljkovic", role: "Cinematographer" },
      { name: "Kotagiri Venkateswara Rao", role: "Editor" },
    ],
  },

  "Leo": {
    cast: [
      { name: "Thalapathy Vijay", role: "Leo Das / Parthiban" },
      { name: "Sanjay Dutt", role: "Antony Das" },
      { name: "Trisha Krishnan", role: "Sathya" },
      { name: "Arjun Sarja", role: "Harold Das" },
      { name: "Gautham Vasudev Menon", role: "Joshy Andrews" },
      { name: "Mysskin", role: "Shanmugam" },
      { name: "Madonna Sebastian", role: "Elisa Das" },
      { name: "George Maryan", role: "Constable Napoleon" },
    ],
    crew: [
      { name: "Lokesh Kanagaraj", role: "Director & Writer" },
      { name: "Lalit Kumar", role: "Producer" },
      { name: "Anirudh Ravichander", role: "Music Director" },
      { name: "Manoj Paramahamsa", role: "Cinematographer" },
      { name: "Philomin Raj", role: "Editor" },
    ],
  },

  "Raja Saab": {
    cast: [
      { name: "Prabhas", role: "Raja Saab" },
      { name: "Sanjay Dutt", role: "Kanakaraju" },
      { name: "Nidhhi Agerwal", role: "Bessy" },
      { name: "Malavika Mohanan", role: "Bhairavi" },
      { name: "Riddhi Kumar", role: "Anitha" },
      { name: "Zarina Wahab", role: "Gangadevi" },
      { name: "Boman Irani", role: "Supporting Role" },
    ],
    crew: [
      { name: "Maruthi", role: "Director & Writer" },
      { name: "T. G. Vishwa Prasad", role: "Producer" },
      { name: "Thaman S", role: "Music Director" },
      { name: "Karthik Palani", role: "Cinematographer" },
      { name: "Kotagiri Venkateshwara Rao", role: "Editor" },
    ],
  },

  "Pushpa 2": {
    cast: [
      { name: "Allu Arjun", role: "Pushpa Raj" },
      { name: "Rashmika Mandanna", role: "Srivalli" },
      { name: "Fahadh Faasil", role: "Bhanwar Singh Shekhawat" },
      { name: "Jagadeesh Prathap Bandari", role: "Kesava" },
      { name: "Rao Ramesh", role: "Siddappa Naidu" },
      { name: "Sunil", role: "Mangalam Srinu" },
      { name: "Anasuya Bharadwaj", role: "Dakshayani" },
      { name: "Sreeleela", role: "Special Appearance" },
    ],
    crew: [
      { name: "Sukumar", role: "Director & Writer" },
      { name: "Naveen Yerneni", role: "Producer" },
      { name: "Y. Ravi Shankar", role: "Producer" },
      { name: "Devi Sri Prasad", role: "Music Director" },
      { name: "Mirosław Kuba Brożek", role: "Cinematographer" },
      { name: "Naveen Nooli", role: "Editor" },
    ],
  },

  "Jailer 2": {
    cast: [
      { name: "Rajinikanth", role: "Tiger Muthuvel Pandian" },
      { name: "S. J. Suryah", role: "Bodhi Kalpak" },
      { name: "Suraj Venjaramoodu", role: "Dileep" },
      { name: "Ramya Krishnan", role: "Vijaya" },
      { name: "Vidya Balan", role: "Kantha Kalpak" },
      { name: "Mohanlal", role: "Mathew" },
      { name: "Shiva Rajkumar", role: "Narasimha" },
      { name: "Yogi Babu", role: "Vimal" },
      { name: "Jackie Shroff", role: "Supporting Role" },
    ],
    crew: [
      { name: "Nelson Dilipkumar", role: "Director & Writer" },
      { name: "Kalanithi Maran", role: "Producer" },
      { name: "Anirudh Ravichander", role: "Music Director" },
      { name: "Vijay Kartik Kannan", role: "Cinematographer" },
      { name: "R. Nirmal", role: "Editor" },
    ],
  },

  "Master": {
    cast: [
      { name: "Thalapathy Vijay", role: "John Durairaj (JD)" },
      { name: "Vijay Sethupathi", role: "Bhavani" },
      { name: "Malavika Mohanan", role: "Charulatha Prasad" },
      { name: "Arjun Das", role: "Das" },
      { name: "Andrea Jeremiah", role: "Vaanathi" },
      { name: "Shanthnu Bhagyaraj", role: "Bhargav" },
      { name: "Gouri Kishan", role: "Savitha" },
      { name: "Nassar", role: "JD's Mentor" },
    ],
    crew: [
      { name: "Lokesh Kanagaraj", role: "Director & Writer" },
      { name: "Xavier Britto", role: "Producer" },
      { name: "Anirudh Ravichander", role: "Music Director" },
      { name: "Sathyan Sooryan", role: "Cinematographer" },
      { name: "Philomin Raj", role: "Editor" },
    ],
  },

  "Vikram": {
    cast: [
      { name: "Kamal Haasan", role: "Agent Vikram / Karnan" },
      { name: "Vijay Sethupathi", role: "Santhanam" },
      { name: "Fahadh Faasil", role: "Amar" },
      { name: "Suriya", role: "Rolex" },
      { name: "Narain", role: "Bejoy" },
      { name: "Kalidas Jayaram", role: "ACP Prabhanjan" },
      { name: "Chemban Vinod Jose", role: "Jose" },
    ],
    crew: [
      { name: "Lokesh Kanagaraj", role: "Director & Writer" },
      { name: "Kamal Haasan", role: "Producer" },
      { name: "Anirudh Ravichander", role: "Music Director" },
      { name: "Girish Gangadharan", role: "Cinematographer" },
      { name: "Philomin Raj", role: "Editor" },
    ],
  },

  "Avengers Dooms Day": {
    cast: [
      { name: "Robert Downey Jr.", role: "Victor von Doom" },
      { name: "Chris Evans", role: "Steve Rogers" },
      { name: "Chris Hemsworth", role: "Thor" },
      { name: "Pedro Pascal", role: "Reed Richards" },
      { name: "Vanessa Kirby", role: "Sue Storm" },
      { name: "Anthony Mackie", role: "Sam Wilson" },
      { name: "Paul Rudd", role: "Scott Lang" },
      { name: "Florence Pugh", role: "Yelena Belova" },
      { name: "Tom Hiddleston", role: "Loki" },
      { name: "Patrick Stewart", role: "Professor Charles Xavier" },
      { name: "Ian McKellen", role: "Magneto" },
      { name: "Channing Tatum", role: "Gambit" },
    ],
    crew: [
      { name: "Anthony Russo", role: "Director" },
      { name: "Joe Russo", role: "Director" },
      { name: "Stephen McFeely", role: "Writer" },
      { name: "Michael Waldron", role: "Writer" },
      { name: "Kevin Feige", role: "Producer" },
      { name: "Alan Silvestri", role: "Music Composer" },
    ],
  },

  "Mersal": {
    cast: [
      { name: "Thalapathy Vijay", role: "Vetrimaaran / Vetri / Maaran" },
      { name: "S. J. Suryah", role: "Daniel Arockiaraj" },
      { name: "Kajal Aggarwal", role: "Anu Pallavi" },
      { name: "Samantha Ruth Prabhu", role: "Tara" },
      { name: "Nithya Menen", role: "Aishwarya" },
      { name: "Sathyaraj", role: "Rathnavel" },
      { name: "Vadivelu", role: "Vadivu" },
      { name: "Yogi Babu", role: "Nolan" },
    ],
    crew: [
      { name: "Atlee", role: "Director & Writer" },
      { name: "N. Ramasamy", role: "Producer" },
      { name: "Hema Rukmani", role: "Producer" },
      { name: "A. R. Rahman", role: "Music Director" },
      { name: "G. K. Vishnu", role: "Cinematographer" },
      { name: "Ruben", role: "Editor" },
    ],
  },

  "Khaidi": {
    cast: [
      { name: "Karthi", role: "Dilli" },
      { name: "Narain", role: "Inspector Bejoy" },
      { name: "George Maryan", role: "Napoleon" },
      { name: "Arjun Das", role: "Anbu" },
      { name: "Harish Uthaman", role: "Adaikalam" },
      { name: "Ramana", role: "Tips" },
      { name: "Dheena", role: "Kamatchi" },
    ],
    crew: [
      { name: "Lokesh Kanagaraj", role: "Director & Writer" },
      { name: "S. R. Prabhu", role: "Producer" },
      { name: "Sam C. S.", role: "Music Composer" },
      { name: "Sathyan Sooryan", role: "Cinematographer" },
      { name: "Philomin Raj", role: "Editor" },
    ],
  },

  "Peddi": {
    cast: [
      { name: "Ram Charan", role: "Lead Role" },
      { name: "Janhvi Kapoor", role: "Female Lead" },
      { name: "Shiva Rajkumar", role: "Supporting Role" },
      { name: "Jagapathi Babu", role: "Supporting Role" },
      { name: "Divyendu Sharma", role: "Supporting Role" },
    ],
    crew: [
      { name: "Buchi Babu Sana", role: "Director & Writer" },
      { name: "Venkata Satish Kilaru", role: "Producer" },
      { name: "A. R. Rahman", role: "Music Director" },
      { name: "R. Rathnavelu", role: "Cinematographer" },
      { name: "Navin Nooli", role: "Editor" },
    ],
  },

  "Guntur Karam": {
    cast: [
      { name: "Mahesh Babu", role: "Venkata Ramana" },
      { name: "Sreeleela", role: "Amulya (Ammu)" },
      { name: "Meenakshi Chaudhary", role: "Raji" },
      { name: "Ramya Krishnan", role: "Vasundhara" },
      { name: "Jayaram", role: "Satyam" },
      { name: "Prakash Raj", role: "Venkata Swamy" },
      { name: "Jagapathi Babu", role: "Marx" },
      { name: "Brahmanandam", role: "Supporting Role" },
    ],
    crew: [
      { name: "Trivikram Srinivas", role: "Director & Writer" },
      { name: "S. Radha Krishna", role: "Producer" },
      { name: "Thaman S", role: "Music Director" },
      { name: "Manoj Paramahamsa", role: "Cinematographer" },
      { name: "Navin Nooli", role: "Editor" },
    ],
  },

  "OG": {
    cast: [
      { name: "Pawan Kalyan", role: "Ojas Gambheera" },
      { name: "Emraan Hashmi", role: "Omi Bhau" },
      { name: "Priyanka Arul Mohan", role: "Alaknanda" },
      { name: "Arjun Das", role: "Supporting Role" },
      { name: "Prakash Raj", role: "Supporting Role" },
      { name: "Sriya Reddy", role: "Supporting Role" },
      { name: "Harish Uthaman", role: "Supporting Role" },
      { name: "Vennela Kishore", role: "Supporting Role" },
    ],
    crew: [
      { name: "Sujeeth", role: "Director & Writer" },
      { name: "D. V. V. Danayya", role: "Producer" },
      { name: "Thaman S", role: "Music Director" },
      { name: "Ravi K. Chandran", role: "Cinematographer" },
      { name: "Naveen Nooli", role: "Editor" },
    ],
  },

  "Devara": {
    cast: [
      { name: "N. T. Rama Rao Jr.", role: "Devara / Vara" },
      { name: "Saif Ali Khan", role: "Bhaira" },
      { name: "Janhvi Kapoor", role: "Thangam" },
      { name: "Prakash Raj", role: "Singappa" },
      { name: "Meka Srikanth", role: "Rayappa" },
      { name: "Shine Tom Chacko", role: "Kora" },
      { name: "Narain", role: "Supporting Role" },
      { name: "Murali Sharma", role: "Muruga" },
    ],
    crew: [
      { name: "Koratala Siva", role: "Director & Writer" },
      { name: "Sudhakar Mikkilineni", role: "Producer" },
      { name: "Nandamuri Kalyan Ram", role: "Producer" },
      { name: "Anirudh Ravichander", role: "Music Director" },
      { name: "R. Rathnavelu", role: "Cinematographer" },
      { name: "Sreekar Prasad", role: "Editor" },
    ],
  },
};

export default movieDetails;
