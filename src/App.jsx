import React from "react";
import "./App.css";

// GitHub Pages image path fix
const asset = (name) => `${import.meta.env.BASE_URL}${name}`;

const aircraft = [
  {
    name: "Passenger Aircraft",
    image: asset("passenger.png"),
    text: "Comfortable journeys across the world.",
  },
  {
    name: "Cargo Aircraft",
    image: asset("cargo.png"),
    text: "Connecting global trade and logistics.",
  },
  {
    name: "Fighter Aircraft",
    image: asset("fighter.png"),
    text: "Advanced aviation technology.",
  },
  {
    name: "Private Jets",
    image: asset("jets.png"),
    text: "Experience luxury in the sky.",
  },
  {
    name: "Helicopters",
    image: asset("helicopter.png"),
    text: "Explore the world from a new angle.",
  },
];

const destinations = [
  { name: "Paris", country: "France", image: asset("paris.png") },
  { name: "Dubai", country: "UAE", image: asset("dubai.png") },
  { name: "Maldives", country: "Indian Ocean", image: asset("maldives.png") },
  { name: "Singapore", country: "Singapore", image: asset("singapore.png") },
  { name: "London", country: "United Kingdom", image: asset("london.png") },
];

const generations = [
  {
    year: "1903",
    title: "The Beginning of Flight",
    name: "Wright Flyer",
    image: asset("1img.jpg"),
    description:
      "The Wright brothers achieved the first successful powered, controlled and sustained airplane flight. This small aircraft changed the future of transportation.",
    features: [
      "Wooden structure",
      "Fabric-covered wings",
      "Propeller powered",
      "Short powered flights",
    ],
  },
  {
    year: "1920 – 1940",
    title: "The Early Passenger Era",
    name: "Propeller Aircraft",
    image: asset("2img.jpg"),
    description:
      "Aircraft developed to carry passengers over longer distances. Propeller-powered planes became an important part of early commercial aviation.",
    features: [
      "Passenger cabins",
      "Propeller engines",
      "Longer flight routes",
      "Improved aircraft design",
    ],
  },
  {
    year: "1950 – 1970",
    title: "The Jet Age",
    name: "First Generation Jetliners",
    image: asset("3img.jpg"),
    description:
      "Jet engines transformed air travel. Passenger aircraft became faster and made international journeys more practical.",
    features: [
      "Jet engine technology",
      "Higher cruising speeds",
      "Pressurized cabins",
      "International air travel growth",
    ],
  },
  {
    year: "1980 – TODAY",
    title: "The Modern Aviation Era",
    name: "Modern Passenger Aircraft",
    image: asset("4img.jpg"),
    description:
      "Modern aircraft combine advanced materials, digital flight systems and efficient engines to improve safety, comfort and performance.",
    features: [
      "Advanced navigation",
      "Digital cockpit systems",
      "Fuel-efficient engines",
      "Improved passenger comfort",
    ],
  },
  {
    year: "THE FUTURE",
    title: "The Next Generation",
    name: "Future Aircraft",
    image: asset("5img.jpg"),
    description:
      "Researchers are exploring electric and hydrogen-powered aircraft, new aerodynamic designs and other technologies to make aviation more sustainable.",
    features: [
      "Electric aviation research",
      "Hydrogen technology research",
      "Sustainable aviation",
      "Next-generation designs",
    ],
  },
];

function App() {
  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SKY<span>FLY</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#aircraft">Aircraft</a>
          <a href="#history">History</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#booking" className="nav-button">
          Explore Now ↗
        </a>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <img
          className="hero-image"
          src={asset("flight.png")}
          alt="Airplane flying above Earth in space"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">THE BEAUTY OF AVIATION</p>

          <h1>
            DISCOVER THE
            <br />
            <span>WORLD ABOVE</span>
          </h1>

          <p className="hero-description">
            Experience the freedom of flight. Discover the technology,
            history and beauty that connect our world through the skies.
          </p>

          <a href="#aircraft" className="primary-button">
            Explore Aviation <span>↗</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>01 / 05</span>
          <span>THE SKY IS NOT THE LIMIT</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="booking">
        <div className="booking-heading">
          <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
          <h2>
            Plan Your <span>Journey</span>
          </h2>
        </div>

        <div className="booking-form">
          <div className="booking-field">
            <label>FROM</label>
            <input type="text" placeholder="Departure city" />
          </div>

          <div className="booking-field">
            <label>TO</label>
            <input type="text" placeholder="Destination city" />
          </div>

          <div className="booking-field">
            <label>DATE</label>
            <input type="date" />
          </div>

          <button
            className="search-button"
            onClick={() => alert("Booking demo only!")}
          >
            Search Flights ↗
          </button>
        </div>
      </section>

      {/* INSIDE AIRCRAFT */}
      <section className="cabin-section">
        <img
          className="cabin-background-image"
          src={asset("fly.png")}
          alt="Inside an aircraft cabin"
        />

        <div className="cabin-overlay"></div>

        <div className="cabin-content">
          <p className="eyebrow">A NEW PERSPECTIVE</p>

          <h2>
            INSIDE THE
            <br />
            <span>AIRCRAFT</span>
          </h2>

          <p>
            Step inside the world of aviation. Discover the engineering,
            comfort and innovation that make every flight extraordinary.
          </p>

          <a href="#aircraft" className="primary-button">
            Discover More ↗
          </a>
        </div>
      </section>

      {/* AIRCRAFT */}
      <section className="aircraft-section" id="aircraft">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE THE POSSIBILITIES</p>
          <h2>
            Explore <span>Aircraft</span>
          </h2>
          <p>From commercial journeys to advanced aviation technology.</p>
        </div>

        <div className="aircraft-grid">
          {aircraft.map((item, index) => (
            <div className="aircraft-card" key={item.name}>
              <div className="aircraft-image">
                <img src={item.image} alt={item.name} />
                <span className="card-number">0{index + 1}</span>
              </div>

              <div className="aircraft-info">
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <span className="card-arrow">↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HISTORY */}
      <section className="history-section" id="history">
        <div className="history-intro">
          <p className="eyebrow">FROM THE FIRST FLIGHT TO THE FUTURE</p>

          <h2>
            THE EVOLUTION
            <br />
            OF <span>AIRPLANES</span>
          </h2>

          <p>
            A journey through more than a century of aviation. Discover how
            airplanes changed from simple flying machines into today's
            advanced aircraft.
          </p>
        </div>

        <div className="history-stats">
          <div>
            <strong>1903</strong>
            <span>First powered flight</span>
          </div>

          <div>
            <strong>100+</strong>
            <span>Years of innovation</span>
          </div>

          <div>
            <strong>FUTURE</strong>
            <span>Next-generation flight</span>
          </div>
        </div>

        <div className="generation-list">
          {generations.map((item, index) => (
            <article
              className={`generation-card ${
                index % 2 === 1 ? "reverse" : ""
              }`}
              key={item.year}
            >
              <div className="generation-image">
                <img src={item.image} alt={item.name} />
                <span className="generation-number">0{index + 1}</span>
                <span className="generation-year">{item.year}</span>
              </div>

              <div className="generation-content">
                <p className="eyebrow">{item.title}</p>
                <h3>{item.name}</h3>

                <p className="generation-description">
                  {item.description}
                </p>

                <div className="generation-features">
                  {item.features.map((feature) => (
                    <span key={feature}>✦ {feature}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="history-ending">
          <p>THE JOURNEY NEVER ENDS</p>
          <h3>
            From the first wings to <span>the future of flight.</span>
          </h3>
        </div>
      </section>

      {/* BEYOND THE WORLD */}
      <section className="beyond-section">
        <div className="beyond-text">
          <p className="eyebrow">THERE IS MORE BEYOND THE SKY</p>

          <h2>
            BEYOND
            <br />
            THE <span>WORLD</span>
          </h2>

          <p>
            The world is full of extraordinary destinations. Let every
            journey take you somewhere unforgettable.
          </p>

          <a href="#destinations" className="primary-button">
            Explore Destinations ↗
          </a>
        </div>

        <div className="beyond-visual">
          <div className="beyond-image-card discover-card">
            <img
              src={asset("discover.jpg")}
              alt="Passenger airplane flying above the clouds"
            />
            <span>DISCOVER</span>
          </div>

          <div className="beyond-image-card explore-card">
            <img
              src={asset("explore.jpg")}
              alt="Beautiful island destination viewed from above"
            />
            <span>EXPLORE</span>
          </div>

          <div className="beyond-image-card above-card">
            <img
              src={asset("above.jpg")}
              alt="Earth and blue atmosphere viewed from space"
            />
            <span>ABOVE</span>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <p className="eyebrow">THE WORLD IS WAITING</p>
          <h2>
            Popular <span>Destinations</span>
          </h2>
          <p>Discover beautiful places around the world.</p>
        </div>

        <div className="destination-grid">
          {destinations.map((place, index) => (
            <div className="destination-card" key={place.name}>
              <img src={place.image} alt={place.name} />

              <div className="destination-overlay">
                <span>0{index + 1}</span>

                <div>
                  <h3>{place.name}</h3>
                  <p>{place.country}</p>
                </div>

                <span className="destination-arrow">↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-content">
          <p className="eyebrow">OUR STORY</p>

          <h2>
            About <span>SkyFly</span>
          </h2>

          <p>
            SkyFly is a celebration of aviation, innovation and exploration.
            Our goal is to bring the fascinating world of aircraft and
            destinations closer to everyone.
          </p>

          <a href="#contact" className="primary-button">
            Know More ↗
          </a>
        </div>

        <div className="about-stat">
          <div>
            <strong>100+</strong>
            <span>Years of Aviation History</span>
          </div>

          <div>
            <strong>500+</strong>
            <span>Aircraft Innovations</span>
          </div>

          <div>
            <strong>195+</strong>
            <span>Countries to Explore</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Ready to Explore
          <br />
          <span>the Sky?</span>
        </h2>

        <p>Every great journey begins with a single step.</p>

        <a href="#home" className="primary-button">
          Back to Top ↑
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          SKY<span>FLY</span>
        </a>

        <p>Discover the world above. Explore beyond limits.</p>

        <span>© 2026 SKYFLY. ALL RIGHTS RESERVED.</span>
      </footer>
    </div>
  );
}

export default App;