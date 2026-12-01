type Photo = {
  fileName: string;
  date: string;
  description: string;
};

const interests = ["Good times with friends", "PlayStation 5 gaming", "AI-assisted web development"];

const photos: Photo[] = [
  { fileName: "2011-04-26 01.53.08.jpg", date: "April 2011", description: "Personal photograph from April 2011." },
  { fileName: "20210523_150506.jpg", date: "May 2021", description: "Personal photograph from May 2021." },
  { fileName: "20210603_163653.jpg", date: "June 2021", description: "Personal photograph from June 2021." },
  { fileName: "20220807_145008.jpg", date: "August 2022", description: "Personal photograph from August 2022." },
  { fileName: "IMG-20220825-WA0014.jpg", date: "August 2022", description: "Personal photograph from August 2022." },
  { fileName: "20220831_170711.jpg", date: "August 2022", description: "Personal photograph taken in the afternoon." },
  { fileName: "IMG-20220831-WA0013(1).jpg", date: "August 2022", description: "Personal photograph from late August 2022." },
  { fileName: "IMG-20220901-WA0039.jpg", date: "September 2022", description: "Personal photograph from September 2022." },
  { fileName: "20_11783.jpg", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "AGILE3A.JPG", date: "Date to be confirmed", description: "Photograph connected with Agile 3." },
  { fileName: "DSC00648.JPG", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC00679.JPG", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC00749.JPG", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC01525.JPG", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "IMG_0262.JPG", date: "Date to be confirmed", description: "Personal photograph awaiting a confirmed date." },
  { fileName: "me & ROV.jpg", date: "Date to be confirmed", description: "A photograph with an ROV." },
  { fileName: "project Emerald Sea complete.jpg", date: "Date to be confirmed", description: "Emerald Sea project completed." },
];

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

      <section className="gallery" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <p className="eyebrow">Chronology</p>
          <h2 id="gallery-title">Photo gallery</h2>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <figure className="photo-card" key={photo.fileName}>
              <img src={`/photos/${photo.fileName}`} alt={`Photo ${index + 1}: ${photo.description}`} />
              <figcaption>
                <span>Photo {index + 1}</span>
                <time>{photo.date}</time>
                <p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer>Oleh Palahin · technology, reliability, growth</footer>
    </main>
  );
}

export default App;
