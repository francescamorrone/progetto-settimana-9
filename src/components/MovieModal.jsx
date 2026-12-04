import { CloseButton, Modal } from 'react-bootstrap'
import CommentArea from './CommentArea'

const MovieModal = ({ show, onHide, movie }) => {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      data-bs-theme="dark"
      contentClassName="nf-modal"
    >
      <div className="nf-modal-hero">
        <img className="nf-modal-hero-img" src={movie.Poster} alt={movie.Title} />
        <div className="nf-modal-hero-fade" />

        <div className="nf-modal-close">
          <CloseButton onClick={onHide} />
        </div>

        <div className="nf-modal-hero-text">
          <h2 className="nf-modal-title">{movie.Title}</h2>
          <p className="nf-modal-meta text-capitalize">
            {movie.Year} · {movie.Type}
          </p>
        </div>
      </div>

      <Modal.Body className="nf-modal-body">
        <h3 className="nf-modal-section">Recensioni</h3>
        <CommentArea movieId={movie.imdbID} />
      </Modal.Body>
    </Modal>
  )
}

export default MovieModal