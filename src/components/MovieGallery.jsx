import { Component } from 'react'
import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import { OMDB_KEY, omdbUrl, checkOmdb } from '../config'
import SingleMovie from './SingleMovie'

class MovieGallery extends Component {
  static defaultProps = { limit: 6 }

  state = {
    movies: [],
    isLoading: false,
    errore: null,
  }

  componentDidMount() {
    this.fetchMovies()
  }

  componentWillUnmount() {
    this.controller?.abort()
  }

  fetchMovies = async () => {
    if (!OMDB_KEY) {
      this.setState({ errore: 'Mancata autenticazione' })
      return
    }

    this.controller = new AbortController()
    const { signal } = this.controller
    this.setState({ isLoading: true, errore: null })
    try {
      const response = await fetch(omdbUrl({ s: this.props.query }), { signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = checkOmdb(await response.json())
      // scarto i film senza locandina
      const movies = data.Search.filter((m) => m.Poster !== 'N/A').slice(0, this.props.limit)
      this.setState({ movies })
    } catch (err) {
      if (err.name !== 'AbortError') this.setState({ errore: err.message })
    } finally {
      if (!signal.aborted) this.setState({ isLoading: false })
    }
  }

  render() {
    const { movies, isLoading, errore } = this.state
    return (
      <section className="mb-3">
        <h2 className="nf-gallery-title">{this.props.titolo}</h2>
        {errore && <Alert variant="danger">Errore: {errore}</Alert>}
        {isLoading && <Spinner animation="border" variant="danger" role="status" />}
        
        <Row className="nf-row">
          {movies.map((m) => (
            <Col xs={6} md={4} lg={2} key={m.imdbID}>
              <SingleMovie movie={m} />
            </Col>
          ))}
        </Row>
      </section>
    )
  }
}

export default MovieGallery
