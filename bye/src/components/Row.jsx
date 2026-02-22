function Row({ title }) {
  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row_posters">
        {[...Array(10)].map((_, index) => (
          <img
            key={index}
            className="row_poster"
            src={`https://picsum.photos/200/300?random=${index}`}
            alt="Movie"
          />
        ))}
      </div>
    </div>
  );
}

export default Row;