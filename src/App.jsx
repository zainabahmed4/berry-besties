import "./App.css";
import { Routes, Route, Link } from "react-router-dom";

import titleImage from "./assets/berry-besties-title.png";

import bearBoy from "./assets/bear boy.png";
import bearGirl from "./assets/bear girl.png";
import bunny from "./assets/bunny.png";
import cat from "./assets/cat.png";
import duck from "./assets/duck.png";
import hamster from "./assets/hamster.png";
import sheep from "./assets/sheep.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create a Bestie</Link>
        <Link to="/barn">Bestie Barn</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <main className="home-page">
      <div className="home-content">
        <img
          src={titleImage}
          alt="Berry Besties Farm"
          className="title-image"
        />

        <p className="home-description">
          Create adorable animal helpers and build the sweetest farm team!
        </p>

        <Link to="/create" className="main-button">
          Create a Bestie
        </Link>
      </div>
    </main>
  );
}

function CreateBestie() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Later, send the form information to Supabase
    console.log("Create Bestie form submitted!");
  };

  return (
    <main className="page">
      <section className="section-card">
        <h1>Create a New Berry Bestie</h1>

        <p className="section-description">
          Give your farm helper a name and choose their animal,
          farm job, and favorite berry.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Bestie Name</label>

            <input
              id="name"
              type="text"
              placeholder="Enter a name..."
            />
          </div>

          <div className="form-group">
            <h2>Choose an Animal</h2>

            <div className="animal-options">
              <button type="button" className="animal-card">
                <img src={bearBoy} alt="Boy bear" />
                <span>Boy Bear</span>
              </button>

              <button type="button" className="animal-card">
                <img src={bearGirl} alt="Girl bear" />
                <span>Girl Bear</span>
              </button>

              <button type="button" className="animal-card">
                <img src={bunny} alt="Bunny" />
                <span>Bunny</span>
              </button>

              <button type="button" className="animal-card">
                <img src={cat} alt="Cat" />
                <span>Cat</span>
              </button>

              <button type="button" className="animal-card">
                <img src={duck} alt="Duck" />
                <span>Duck</span>
              </button>

              <button type="button" className="animal-card">
                <img src={hamster} alt="Hamster" />
                <span>Hamster</span>
              </button>

              <button type="button" className="animal-card">
                <img src={sheep} alt="Sheep" />
                <span>Sheep</span>
              </button>
            </div>
          </div>

          <div className="form-group">
            <h2>Choose a Farm Job</h2>

            <div className="choice-options">
              <button type="button" className="choice-button">
                Berry Picker
              </button>

              <button type="button" className="choice-button">
                Seed Planter
              </button>

              <button type="button" className="choice-button">
                Watering Helper
              </button>

              <button type="button" className="choice-button">
                Jam Maker
              </button>
            </div>
          </div>

          <div className="form-group">
            <h2>Choose a Favorite Berry</h2>

            <div className="choice-options">
              <button type="button" className="choice-button">
                Strawberry
              </button>

              <button type="button" className="choice-button">
                Blueberry
              </button>

              <button type="button" className="choice-button">
                Raspberry
              </button>

              <button type="button" className="choice-button">
                Blackberry
              </button>
            </div>
          </div>

          <button type="submit" className="submit-button">
            Add Bestie to the Farm
          </button>
        </form>
      </section>
    </main>
  );
}

function BestieBarn() {
  return (
    <main className="page">
      <section className="section-card">
        <h1>The Berry Besties Barn</h1>

        <p className="section-description">
          All of your created Berry Besties will appear here.
        </p>

        <div className="empty-gallery">
          <span className="empty-icon">🍓</span>

          <h2>No Berry Besties yet!</h2>

          <p>
            Create your first farm helper to begin building your team.
          </p>

          <Link to="/create" className="main-button">
            Create a Bestie
          </Link>
        </div>

        {/*
          Later, you will display your bestie cards here.

          Example:

          <div className="bestie-grid">
            Create Bestie cards using .map()
          </div>
        */}
      </section>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBestie />} />
        <Route path="/barn" element={<BestieBarn />} />
      </Routes>
    </div>
  );
}

export default App;
