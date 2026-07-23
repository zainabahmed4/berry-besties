import "./App.css";
import { Routes, Route, Link, useNavigate, useParams, } from "react-router-dom";
import { supabase } from "./supabaseClient.js";
import { useState, useEffect } from "react";
import titleImage from "./assets/berry-besties-title.png";
import bearBoy from "./assets/bear boy.png";
import bearGirl from "./assets/bear girl.png";
import bunny from "./assets/bunny.png";
import cat from "./assets/cat.png";
import duck from "./assets/duck.png";
import hamster from "./assets/hamster.png";
import sheep from "./assets/sheep.png";

// changes the url without reloading the page:
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create a Bestie</Link>
        <Link to="/barn">Berry Barn Crew</Link>
      </div>
    </nav>
  );
};

const Home = () => {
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
};

const CreateBestie = () => {
  const navigate = useNavigate();

  // variables to hold and update the form data
  const[name, setName] = useState("");
  const[animal, setAnimal] = useState("");
  const[job, setJob] = useState("");
  const[berry, setBerry] = useState("");

  // called when the form is submitted (meaning all the fields are filled out):
  const handleSubmit = async (event) => { // having the func be async is important so that we can also use "await", meaning we can wait for the supabase insert to finish before moving on to the next line of code.
    
    event.preventDefault(); // default behavior of a form submission is to refresh the page, but we don't want that to happen, so we prevent it.

    if (!name.trim() || !animal || !job || !berry) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    // This combines the four separate state values into one object:
    const newBestie = { 
      name: name.trim(),
      animal,
      job,
      berry,
    };

    const { error } = await supabase // waits for the result from below operations:
      .from("besties") // opens the "besties" table in supabase
      .insert(newBestie); // inserts a new row into the table with the data from the newBestie object

    if (error) { //If Supabase reports an error: 
      console.error("Error creating Bestie:", error);
      alert("Something went wrong. Please try again.");
      return;
    }

    alert(`${name} was added to the farm!`);

    // reset the form fields after submission:
    setName("");
    setAnimal("");
    setJob("");
    setBerry("");

    navigate("/barn"); // once the bestie is created, navigates user to the barn page
  };


  return (
    <main className="page">
      <section className="section-card">
        <h1>Create a New Berry Bestie</h1>

        {/* create a form: */}
        {/* when the form is submitted, it will call the handleSubmit function */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Bestie Name</label>

             {/* input block is for the name that you can type in */}
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter a name..."
            />
          </div>

          <div className="form-group">
            <h2>Choose an Animal</h2>

            <div className="animal-options">
              <button
                type="button"
                className={
                  animal === "Boy Bear"
                    ? "animal-card selected" // if the animal is selected, it will have the class "animal-card selected", which has a special css to it. 
                    : "animal-card" // otherwise it will just be regular
                }
                onClick={() => setAnimal("Boy Bear")}
              >
                <img src={bearBoy} alt="Boy bear" />
                <span>Boy Bear</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Girl Bear"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Girl Bear")}
              >
                <img src={bearGirl} alt="Girl bear" />
                <span>Girl Bear</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Bunny"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Bunny")}
              >
                <img src={bunny} alt="Bunny" />
                <span>Bunny</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Cat"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Cat")}
              >
                <img src={cat} alt="Cat" />
                <span>Cat</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Duck"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Duck")}
              >
                <img src={duck} alt="Duck" />
                <span>Duck</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Hamster"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Hamster")}
              >
                <img src={hamster} alt="Hamster" />
                <span>Hamster</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Sheep"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Sheep")}
              >
                <img src={sheep} alt="Sheep" />
                <span>Sheep</span>
              </button>
            </div>
          </div>

          <div className="form-group">
            <h2>Choose a Farm Job</h2>

            <div className="choice-options">
              <button type="button" 
              className={
                job === "Berry Picker"
                  ? "choice-button selected"
                  : "choice-button"
              }
              onClick={() => setJob("Berry Picker")}
              >
                Berry Picker
              </button>

              <button type="button" className={
                job === "Seed Planter"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setJob("Seed Planter")}>
                Seed Planter
              </button>

              <button type="button" className={
                job === "Watering Helper"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setJob("Watering Helper")}>
                Watering Helper
              </button>

              <button type="button" className={
                job === "Jam Maker"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setJob("Jam Maker")}>
                Jam Maker
              </button>
            </div>
          </div>

          <div className="form-group">
            <h2>Choose a Favorite Berry</h2>

            <div className="choice-options">
              <button type="button" className={
                berry === "Strawberry"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setBerry("Strawberry")}>
                Strawberry
              </button>

              <button type="button" className={
                berry === "Blueberry"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setBerry("Blueberry")}>
                Blueberry
              </button>

              <button type="button" className={
                berry === "Raspberry"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setBerry("Raspberry")}>
                Raspberry
              </button>

              <button type="button" className={
                berry === "Blackberry"
                  ? "choice-button selected"
                  : "choice-button"
              } onClick={() => setBerry("Blackberry")}>
                Blackberry
              </button>
            </div>
          </div>

          <button type="submit" className={
            name && animal && job && berry // if all fields are filled, the button will be enabled and have the class "submit-button"
              ? "submit-button"
              : "submit-button disabled" // if any field is empty, the button will be disabled and have the class "submit-button disabled"
          } disabled={!name || !animal || !job || !berry}> 
            Add Bestie to the Farm
          </button>
        </form>
      </section>
    </main>
  );
};


// helper function to get the correct animal image based on the animal name
const getAnimalImage = (animal) => {
  if (animal === "Boy Bear") {
    return bearBoy;
  }

  if (animal === "Girl Bear") {
    return bearGirl;
  }

  if (animal === "Bunny") {
    return bunny;
  }

  if (animal === "Cat") {
    return cat;
  }

  if (animal === "Duck") {
    return duck;
  }

  if (animal === "Hamster") {
    return hamster;
  }

  if (animal === "Sheep") {
    return sheep;
  }

  return null;
};


const BestieBarn = () => {
  
  const [besties, setBesties] = useState([]);

  useEffect(() => { // when the page is loaded, it fetches the besties from Supabase and displays them in the barn page.
    const fetchBesties = async () => {
      const { data, error } = await supabase // waits for the result from below operations:
        .from("besties") // opens the "besties" table in supabase
        .select("*") // selects all rows from the table
        .order("created_at", { ascending: false }); // orders the rows by the "created_at" column in descending order, so the most recent bestie is first

      if (error) { //If Supabase reports an error: 
        console.error("Error fetching Besties:", error);
        alert("Something went wrong. Please try again.");
        return;
      }

      setBesties(data);
    };

    fetchBesties();
  }, []);

  // Turn each Bestie object into a card
  const bestiesCards = besties.map((bestie) => (
    <Link
      to={`/bestie/${bestie.id}`}
      className="bestie-card"
      key={bestie.id}
    >
      <img
        src={getAnimalImage(bestie.animal)}
        alt={bestie.animal}
        className="bestie-card-image"
      />

      <h3>{bestie.name}</h3>
      <p>Animal: {bestie.animal}</p>
      <p>Job: {bestie.job}</p>
      <p>Favorite Berry: {bestie.berry}</p>
    </Link>
  ));
  
  
  return (
    <main className="page">
      <section className="section-card">
        <h1>Berry Barn Crew</h1>

        <p className="section-description">
          All of your created Berry Besties will appear here.
        </p>

        {besties.length === 0 ? (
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
        ) : (
          <div className="bestie-grid">
            {bestiesCards}
          </div>
        )}
      </section>
    </main>
  );
};


// This component displays the details of a single Bestie based on the bestieId from the URL
const BestieDetail = () => {
  const { bestieId } = useParams();
  const navigate = useNavigate();

  const [bestie, setBestie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOneBestie = async () => { // fetches the data for a single Bestie based on the bestieId from the URL
      const { data, error } = await supabase
        .from("besties")
        .select("*")
        .eq("id", bestieId)
        .single();

      if (error) {
        console.error("Error fetching Bestie:", error);
        setLoading(false);
        return;
      }

      setBestie(data);
      setLoading(false);
    };

    fetchOneBestie();
  }, [bestieId]);  // the dependency array ensures that the effect runs again if the bestieId changes

  const handleDelete = async () => { // confirms with the user if they want to delete the Bestie, and if confirmed, deletes the Bestie from the Supabase table and navigates back to the barn page.
    const confirmed = window.confirm(
      `Are you sure you want to remove ${bestie.name} from the farm?`
    );

    if (!confirmed) {
      return;
    }

    const { error } = await supabase // waits for the result from below operations:
      .from("besties") 
      .delete()
      .eq("id", bestieId);

    if (error) {
      console.error("Error deleting Bestie:", error);
      alert("Something went wrong while deleting this Bestie.");
      return;
    }

    alert(`${bestie.name} was removed from the farm.`);
    navigate("/barn");
  };

  // while the data is being fetched from Supabase, it will display a loading message to the user. This is important for user experience, as it lets them know that the app is working on retrieving the data and prevents confusion or frustration from a blank screen.
  if (loading) {
    return (
      <main className="page">
        <p>Loading Bestie...</p>
      </main>
    );
  }

  // if the bestie is not found (for example, if the user navigates to a URL with an invalid bestieId), it will display a message to the user and provide a link to return to the barn page
  if (!bestie) {
    return (
      <main className="page">
        <h1>Bestie not found</h1>
        <Link to="/barn">Return to the Barn</Link>
      </main>
    );
  }

  return (
    <main className="page bestie-detail-page">
      <section className="section-card bestie-detail">
        <div className="detail-image-panel">
          <img
            src={getAnimalImage(bestie.animal)} // gets the correct animal image based on the animal name of the bestie
            alt={bestie.animal}
            className="detail-image"
          />
        </div>

        <div className="detail-content">
          <h1>Meet {bestie.name}!</h1>

          <div className="detail-facts">
            <p>
              <strong>Animal</strong>
              <span>{bestie.animal}</span>
            </p>

            <p>
              <strong>Farm Job</strong>
              <span>{bestie.job}</span>
            </p>

            <p>
              <strong>Favorite Berry</strong>
              <span>{bestie.berry}</span>
            </p>

            <p>
              <strong>Joined the Farm</strong>
              <span>{new Date(bestie.created_at).toLocaleDateString()}</span>
            </p>
          </div>

          <p className="bestie-story">
            {bestie.name} is a cheerful {bestie.animal.toLowerCase()} who
            helps Berry Besties Farm as a {bestie.job.toLowerCase()}!
          </p>

          <div className="detail-buttons">
            <Link
              to={`/edit/${bestie.id}`}
              className="main-button"
            >
              Edit Bestie
            </Link>

            <button
              type="button"
              className="delete-button"
              onClick={handleDelete}
            >
              Delete Bestie
            </button>

            <Link to="/barn" className="secondary-button">
              Back to Barn
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};



const EditDetails = () => {
  const { bestieId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [animal, setAnimal] = useState("");
  const [job, setJob] = useState("");
  const [berry, setBerry] = useState("");
  const [loading, setLoading] = useState(true);

  // Load the current Bestie information when the edit page opens
  useEffect(() => {
    const fetchBestie = async () => {
      const { data, error } = await supabase
        .from("besties")
        .select("*")
        .eq("id", bestieId)
        .single();

      if (error) {
        console.error("Error loading Bestie:", error);
        alert("This Bestie could not be loaded.");
        setLoading(false);
        return;
      }

      // Put the existing database values into the form state
      setName(data.name);
      setAnimal(data.animal);
      setJob(data.job);
      setBerry(data.berry);
      setLoading(false);
    };

    fetchBestie();
  }, [bestieId]);

  // Update the existing row in Supabase
  const handleUpdate = async (event) => {
    event.preventDefault();

    if (!name.trim() || !animal || !job || !berry) {
      alert("Please fill in all fields.");
      return;
    }

    const updatedBestie = {
      name: name.trim(),
      animal,
      job,
      berry,
    };

    const { error } = await supabase
      .from("besties")
      .update(updatedBestie)
      .eq("id", bestieId);

    if (error) {
      console.error("Error updating Bestie:", error);
      alert("Something went wrong while updating this Bestie.");
      return;
    }

    alert(`${name.trim()}'s details were updated!`);
    navigate(`/bestie/${bestieId}`);
  };

  // Delete the current Bestie
  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${name} from the farm?`
    );

    if (!confirmed) {
      return;
    }

    const { error } = await supabase
      .from("besties")
      .delete()
      .eq("id", bestieId);

    if (error) {
      console.error("Error deleting Bestie:", error);
      alert("Something went wrong while deleting this Bestie.");
      return;
    }

    alert(`${name} was removed from the farm.`);
    navigate("/barn");
  };

  if (loading) {
    return (
      <main className="page">
        <section className="section-card">
          <p>Loading Bestie details...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="section-card">
        <h1>Update {name}</h1>

        <form onSubmit={handleUpdate}>
          {/* Name */}
          <div className="form-group">
            <label htmlFor="edit-name">Bestie Name</label>

            <input
              id="edit-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              type="text"
              placeholder="Enter a name..."
            />
          </div>

          {/* Animal */}
          <div className="form-group">
            <h2>Choose an Animal</h2>

            <div className="animal-options">
              <button
                type="button"
                className={
                  animal === "Boy Bear"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Boy Bear")}
              >
                <img src={bearBoy} alt="Boy Bear" />
                <span>Boy Bear</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Girl Bear"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Girl Bear")}
              >
                <img src={bearGirl} alt="Girl Bear" />
                <span>Girl Bear</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Bunny"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Bunny")}
              >
                <img src={bunny} alt="Bunny" />
                <span>Bunny</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Cat"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Cat")}
              >
                <img src={cat} alt="Cat" />
                <span>Cat</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Duck"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Duck")}
              >
                <img src={duck} alt="Duck" />
                <span>Duck</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Hamster"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Hamster")}
              >
                <img src={hamster} alt="Hamster" />
                <span>Hamster</span>
              </button>

              <button
                type="button"
                className={
                  animal === "Sheep"
                    ? "animal-card selected"
                    : "animal-card"
                }
                onClick={() => setAnimal("Sheep")}
              >
                <img src={sheep} alt="Sheep" />
                <span>Sheep</span>
              </button>
            </div>
          </div>

          {/* Job */}
          <div className="form-group">
            <h2>Choose a Farm Job</h2>

            <div className="choice-options">
              <button
                type="button"
                className={
                  job === "Berry Picker"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setJob("Berry Picker")}
              >
                Berry Picker
              </button>

              <button
                type="button"
                className={
                  job === "Seed Planter"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setJob("Seed Planter")}
              >
                Seed Planter
              </button>

              <button
                type="button"
                className={
                  job === "Watering Helper"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setJob("Watering Helper")}
              >
                Watering Helper
              </button>

              <button
                type="button"
                className={
                  job === "Jam Maker"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setJob("Jam Maker")}
              >
                Jam Maker
              </button>
            </div>
          </div>

          {/* Berry */}
          <div className="form-group">
            <h2>Choose a Favorite Berry</h2>

            <div className="choice-options">
              <button
                type="button"
                className={
                  berry === "Strawberry"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setBerry("Strawberry")}
              >
                Strawberry
              </button>

              <button
                type="button"
                className={
                  berry === "Blueberry"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setBerry("Blueberry")}
              >
                Blueberry
              </button>

              <button
                type="button"
                className={
                  berry === "Raspberry"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setBerry("Raspberry")}
              >
                Raspberry
              </button>

              <button
                type="button"
                className={
                  berry === "Blackberry"
                    ? "choice-button selected"
                    : "choice-button"
                }
                onClick={() => setBerry("Blackberry")}
              >
                Blackberry
              </button>
            </div>
          </div>

          <div className="edit-buttons">
            <button
              type="submit"
              className={
                name.trim() && animal && job && berry
                  ? "submit-button"
                  : "submit-button disabled"
              }
              disabled={!name.trim() || !animal || !job || !berry}
            >
              Update Details
            </button>

            <button
              type="button"
              className="delete-button"
              onClick={handleDelete}
            >
              Delete Bestie
            </button>

            <Link
              to={`/bestie/${bestieId}`}
              className="secondary-button"
            >
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
};



const App = () => {
  return (
    <div className="app">
      <Navbar />

      {/* This tells React Router which component belongs to each URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBestie />} />
        <Route path="/barn" element={<BestieBarn />} />
        <Route path="/bestie/:bestieId" element={<BestieDetail />} />
        <Route path="/edit/:bestieId" element={<EditDetails />} />
      </Routes>
    </div>
  );
};

export default App;
