const interests = ["Подорожі та відпочинок", "Ігри на PlayStation 5", "Розробка сайтів із ШІ"];

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="name">
        <p className="eyebrow">Сайт-візитівка</p>
        <h1 id="name">Олег Палагін</h1>
        <p className="lead">
          Головний Механік на DP-3 Accommodation баржах. Працюю там, де точність,
          відповідальність і надійність мають найбільше значення.
        </p>
        <a className="button" href="#about">Дізнатися більше</a>
      </section>

      <section id="about" className="content">
        <article className="profile-card">
          <span className="number">43</span>
          <div>
            <h2>Про мене</h2>
            <p>
              Мені 43 роки. Поєдную технічну експертизу в морській сфері з інтересом
              до сучасних цифрових інструментів.
            </p>
          </div>
        </article>

        <article>
          <p className="eyebrow">Професія</p>
          <h2>Головний Механік</h2>
          <p>
            Відповідаю за технічний стан і безперебійну роботу систем DP-3
            Accommodation барж.
          </p>
        </article>

        <article>
          <p className="eyebrow">Поза роботою</p>
          <h2>Мої захоплення</h2>
          <ul>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </article>
      </section>

      <footer>Олег Палагін · технології, надійність, розвиток</footer>
    </main>
  );
}

export default App;
