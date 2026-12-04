const Poster = ({ src, alt, onClick }) => (
  <img className="movie-poster" src={src} alt={alt} onClick={onClick} />
)

export default Poster
