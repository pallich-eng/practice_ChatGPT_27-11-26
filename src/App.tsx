const interests = ["Good times with friends", "PlayStation 5 gaming", "AI-assisted web development"];

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="name">
        <p className="eyebrow">Personal website</p>
        <h1 id="name">Oleh Palahin</h1>
        <p className="lead">
          Chief Engineer on DP-3 accommodation barges. I work where precision,
          responsibility and reliability matter most.
        </p>
        <a className="button" href="#about">Learn more</a>
      </section>

      <section id="about" className="content">
        <article className="profile-card">
          <span className="number">43</span>
          <div>
            <h2>About me</h2>
            <p>
              I am 43 years old. I combine technical expertise in the maritime
              industry with a strong interest in modern digital tools.
            </p>
          </div>
        </article>

        <article>
          <p className="eyebrow">Profession</p>
          <h2>Chief Engineer</h2>
          <p>
            I am responsible for the technical condition and uninterrupted
            operation of DP-3 accommodation barge systems.
          </p>
        </article>

        <article>
          <p className="eyebrow">Outside work</p>
          <h2>Interests</h2>
          <ul>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </article>
      </section>

      <footer>Oleh Palahin · technology, reliability, growth</footer>
    </main>
  );
}

export default App;
