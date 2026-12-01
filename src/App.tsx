import { useEffect, useMemo, useState } from "react";

type Language = "en" | "uk";
type Theme = "dark" | "light";
type Photo = { fileName: string; date: string | null; description: string };

const photos: Photo[] = [
  { fileName: "me & ROV.jpg", date: null, description: "A photograph with an ROV." },
  { fileName: "20210523_150506.jpg", date: "May 2021", description: "Personal photograph from May 2021." },
  { fileName: "20210603_163653.jpg", date: "June 2021", description: "Personal photograph from June 2021." },
  { fileName: "20220807_145008.jpg", date: "August 2022", description: "Personal photograph from August 2022." },
  { fileName: "IMG-20220825-WA0014.jpg", date: "August 2022", description: "Personal photograph from August 2022." },
  { fileName: "20220831_170711.jpg", date: "August 2022", description: "Personal photograph taken in the afternoon." },
  { fileName: "IMG-20220831-WA0013(1).jpg", date: "August 2022", description: "Personal photograph from late August 2022." },
  { fileName: "IMG-20220901-WA0039.jpg", date: "September 2022", description: "Personal photograph from September 2022." },
  { fileName: "20_11783.jpg", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "AGILE3A.JPG", date: null, description: "Photograph connected with Agile 3." },
  { fileName: "DSC00648.JPG", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC00679.JPG", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC00749.JPG", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "DSC01525.JPG", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "IMG_0262.JPG", date: null, description: "Personal photograph awaiting a confirmed date." },
  { fileName: "2011-04-26 01.53.08.jpg", date: "April 2011", description: "Personal photograph from April 2011." },
  { fileName: "project Emerald Sea complete.jpg", date: null, description: "Emerald Sea project completed." },
];

const copy = {
  en: {
    brand: "Palagin Oleg",
    role: "Chief Engineer",
    intro: "Offshore engineering · DP-3 operations",
    lead: "Keeping offshore accommodation barges ready for every operation: power, propulsion, maintenance and reliable engineering at sea.",
    explore: "Explore my work",
    theme: "Theme",
    language: "Українська",
    aboutLabel: "Experience",
    about: "Engineering at sea",
    aboutText: "I combine hands-on marine engineering with a disciplined approach to technical systems, maintenance and operational reliability.",
    professionLabel: "Profession",
    profession: "Chief Engineer",
    professionText: "I am responsible for the technical condition and uninterrupted operation of DP-3 accommodation barge systems.",
    interestsLabel: "Outside work",
    interests: "Interests",
    interestsList: ["Good times with friends", "PlayStation 5 gaming", "AI-assisted web development"],
    galleryLabel: "Chronology",
    gallery: "Photo gallery",
    search: "Search photos",
    filterAll: "All photos",
    filterDated: "Dated",
    filterPending: "Date to confirm",
    noPhotos: "No photos match this search.",
    photo: "Photo",
    unknownDate: "Date to be confirmed",
    checklistLabel: "Useful tool",
    checklist: "Offshore readiness checklist",
    checklistText: "Keep a short pre-operation checklist. Your selections are saved automatically on this device.",
    checklistItems: ["Power generation checked", "DP-3 support systems ready", "Maintenance tasks reviewed", "Safety equipment verified"],
    complete: "completed",
    footer: "Palagin Oleg · offshore engineering · reliability at sea",
    backToTop: "Back to top",
  },
  uk: {
    brand: "Палагін Олег",
    role: "Головний механік",
    intro: "Офшорна інженерія · операції DP-3",
    lead: "Підтримую готовність офшорних житлових барж до кожної операції: енергія, рушійні системи, технічне обслуговування та надійна інженерія в морі.",
    explore: "Переглянути мою роботу",
    theme: "Тема",
    language: "English",
    aboutLabel: "Досвід",
    about: "Інженерія в морі",
    aboutText: "Поєдную практичний досвід морського інженера з дисциплінованим підходом до технічних систем, обслуговування та надійності операцій.",
    professionLabel: "Професія",
    profession: "Головний механік",
    professionText: "Відповідаю за технічний стан і безперебійну роботу систем житлових барж DP-3.",
    interestsLabel: "Поза роботою",
    interests: "Захоплення",
    interestsList: ["Гарно проводити час із друзями", "Ігри на PlayStation 5", "Розробка сайтів із ШІ"],
    galleryLabel: "Хронологія",
    gallery: "Фотогалерея",
    search: "Пошук фото",
    filterAll: "Усі фото",
    filterDated: "З датою",
    filterPending: "Дату уточнити",
    noPhotos: "Фото за цим запитом не знайдено.",
    photo: "Фото",
    unknownDate: "Дату потрібно уточнити",
    checklistLabel: "Корисний інструмент",
    checklist: "Чекліст готовності до офшорної операції",
    checklistText: "Використовуйте короткий чекліст перед операцією. Позначки автоматично зберігаються на цьому пристрої.",
    checklistItems: ["Перевірено генерацію енергії", "Системи підтримки DP-3 готові", "Завдання з техобслуговування переглянуто", "Перевірено захисне обладнання"],
    complete: "виконано",
    footer: "Палагін Олег · офшорна інженерія · надійність у морі",
    backToTop: "Повернутися нагору",
  },
} as const;

function readSetting<T extends string>(key: string, fallback: T): T {
  return (localStorage.getItem(key) as T | null) ?? fallback;
}

function App() {
  const [language, setLanguage] = useState<Language>(() => readSetting("palagin-language", "en"));
  const [theme, setTheme] = useState<Theme>(() => readSetting("palagin-theme", "dark"));
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "dated" | "pending">("all");
  const [checks, setChecks] = useState<Record<number, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem("palagin-checklist") ?? "{}"); }
    catch { return {}; }
  });
  const t = copy[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("palagin-theme", theme);
  }, [theme]);

  useEffect(() => localStorage.setItem("palagin-language", language), [language]);
  useEffect(() => localStorage.setItem("palagin-checklist", JSON.stringify(checks)), [checks]);

  const visiblePhotos = useMemo(() => photos.filter((photo) => {
    const matchesFilter = filter === "all" || (filter === "dated" ? photo.date !== null : photo.date === null);
    const text = `${photo.fileName} ${photo.date ?? ""} ${photo.description}`.toLowerCase();
    return matchesFilter && text.includes(query.toLowerCase());
  }), [filter, query]);

  const completed = Object.values(checks).filter(Boolean).length;

  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="#name">{t.brand}</a>
        <div className="controls">
          <button className="control" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t.theme}>
            {theme === "dark" ? "☀" : "◐"} <span>{t.theme}</span>
          </button>
          <button className="control" type="button" onClick={() => setLanguage(language === "en" ? "uk" : "en")}>
            {t.language}
          </button>
        </div>
      </header>

      <section className="hero" aria-labelledby="name">
        <div className="hero-content">
          <p className="eyebrow">{t.intro}</p>
          <h1 id="name">{t.brand}</h1>
          <p className="role">{t.role}</p>
          <p className="lead">{t.lead}</p>
          <div className="hero-tags" aria-label="Professional focus">
            <span>DP-3</span><span>Marine systems</span><span>Maintenance</span>
          </div>
          <a className="button" href="#about">{t.explore}</a>
        </div>
      </section>

      <section id="about" className="content">
        <article className="profile-card">
          <span className="number">43</span>
          <div>
            <p className="eyebrow">{t.aboutLabel}</p>
            <h2>{t.about}</h2><p>{t.aboutText}</p>
          </div>
        </article>
        <article>
          <p className="eyebrow">{t.professionLabel}</p>
          <h2>{t.profession}</h2><p>{t.professionText}</p>
        </article>
        <article>
          <p className="eyebrow">{t.interestsLabel}</p>
          <h2>{t.interests}</h2>
          <ul>{t.interestsList.map((interest) => <li key={interest}>{interest}</li>)}</ul>
        </article>
      </section>

      <section className="checklist" aria-labelledby="checklist-title">
        <div>
          <p className="eyebrow">{t.checklistLabel}</p>
          <h2 id="checklist-title">{t.checklist}</h2>
          <p>{t.checklistText}</p>
        </div>
        <div className="checklist-panel">
          <strong>{completed}/{t.checklistItems.length} {t.complete}</strong>
          {t.checklistItems.map((item, index) => (
            <label className="check-item" key={item}>
              <input type="checkbox" checked={Boolean(checks[index])} onChange={() => setChecks((current) => ({ ...current, [index]: !current[index] }))} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="gallery" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <div><p className="eyebrow">{t.galleryLabel}</p><h2 id="gallery-title">{t.gallery}</h2></div>
          <div className="gallery-controls">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} />
            <div className="filter-buttons">
              {(["all", "dated", "pending"] as const).map((name) => (
                <button type="button" className={filter === name ? "active" : ""} onClick={() => setFilter(name)} key={name}>
                  {name === "all" ? t.filterAll : name === "dated" ? t.filterDated : t.filterPending}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="photo-grid">
          {visiblePhotos.map((photo, index) => (
            <figure className="photo-card" key={photo.fileName}>
              <img src={`/photos/${photo.fileName}`} alt={`${t.photo} ${index + 1}: ${photo.description}`} />
              <figcaption>
                <span>{t.photo} {index + 1}</span>
                <time>{photo.date ?? t.unknownDate}</time><p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        {visiblePhotos.length === 0 && <p className="empty-state">{t.noPhotos}</p>}
      </section>
      <footer>
        <p>{t.footer}</p>
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span aria-hidden="true">↑</span> {t.backToTop}
        </button>
      </footer>
    </main>
  );
}

export default App;
