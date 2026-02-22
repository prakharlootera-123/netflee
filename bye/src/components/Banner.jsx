import { useEffect, useState } from "react";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    setMovie({
      title: "Stranger Things",
      overview:
        "When a young boy disappears, a small town uncovers secret experiments, terrifying supernatural forces and one mysterious girl.",
      backdrop:
        "https://image.tmdb.org/t/p/original/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
    });
  }, []);

  if (!movie) return null;

  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url(${movie.backdrop})`,
      }}
    >
      <div className="banner_contents">
        <h1 className="banner_title">{movie.title}</h1>

        <div className="banner_buttons">
          <button className="banner_button">▶ Play</button>
          <button className="banner_button">+ My List</button>
        </div>

        <p className="banner_description">{movie.overview}</p>
      </div>

      <div className="banner_fadeBottom" />
    </header>
  );
}

export default Banner;