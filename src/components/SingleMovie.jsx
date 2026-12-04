import { Component } from 'react'
import { CloseButton, Modal } from 'react-bootstrap'
import Poster from './Poster'
import CommentArea from './CommentArea'

class SingleMovie extends Component {
  state = {
    selected: false,
  }

  apri = () => this.setState({ selected: true })
  chiudi = () => this.setState({ selected: false })

  render() {
    const { movie } = this.props
    return (
      <>
        <Poster src={movie.Poster} alt={movie.Title} onClick={this.apri} />

        <Modal
          show={this.state.selected}
          onHide={this.chiudi}
          size="lg"
          centered
          data-bs-theme="dark"
          contentClassName="nf-modal"
        >
          {/* hero modale  */}
          <div className="nf-modal-hero">
            <img className="nf-modal-hero-img" src={movie.Poster} alt={movie.Title} />
            <div className="nf-modal-hero-fade" />
            <CloseButton className="nf-modal-close" onClick={this.chiudi} />
            <div className="nf-modal-hero-text">
              <h2 className="nf-modal-title">{movie.Title}</h2>
              <p className="nf-modal-meta text-capitalize">
                {movie.Year} · {movie.Type}
              </p>
            </div>
          </div>

          {/* body modale con recensioni */}
          <Modal.Body className="nf-modal-body">
            <h3 className="nf-modal-section">Reviews</h3>
            <CommentArea movieId={movie.imdbID} />
          </Modal.Body>
        </Modal>
      </>
    )
  }
}

export default SingleMovie
