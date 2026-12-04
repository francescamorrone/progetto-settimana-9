import { Component } from 'react'
import { Alert, Button, Spinner } from 'react-bootstrap'
import { BsFillPlayFill, BsStarFill } from 'react-icons/bs'
import { NETFLIX_PROVIDER, TMDB_KEY, tmdbImg, tmdbUrl } from '../config'

class Hero extends Component {
  state = {
    movie: null,
    trailerKey: null,
    isLoading: false,
    errore: null,
  }

  componentDidMount() {
    this.fetchHero()
  }

  componentWillUnmount() {
    this.controller?.abort()
  }

  getJson = async (url, signal) => {
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response.json()
  }

  fetchHero = async () => {
    if (!TMDB_KEY) {
      this.setState({ errore: 'Mancata autenticazione' })
      return
    }

    this.controller = new AbortController()
    const { signal } = this.controller
    this.setState({ isLoading: true, errore: null })
    try {

      const top = await this.getJson(
        tmdbUrl('/discover/movie', {
          with_watch_providers: NETFLIX_PROVIDER,
          watch_region: 'IT',
          with_watch_monetization_types: 'flatrate',
          sort_by: 'popularity.desc',
          language: 'it-IT',
        }),
        signal,
      )
      const first = top.results.find((m) => m.backdrop_path)
      if (!first) throw new Error('Nessun film trovato')

      const [movie, videos] = await Promise.all([
        this.getJson(tmdbUrl(`/movie/${first.id}`, { language: 'it-IT' }), signal),
        this.getJson(tmdbUrl(`/movie/${first.id}/videos`), signal),
      ])
      const trailers = videos.results.filter((v) => v.site === 'YouTube' && v.type === 'Trailer')
      const trailer = trailers.find((v) => v.official) ?? trailers[0]

      this.setState({ movie, trailerKey: trailer?.key ?? null })
    } catch (err) {
      if (err.name !== 'AbortError') this.setState({ errore: err.message })
    } finally {
      if (!signal.aborted) this.setState({ isLoading: false })
    }
  }


  render() {
    const { movie, trailerKey, isLoading, errore, showInfo } = this.state

    if (errore) return <Alert variant="danger">Errore: {errore}</Alert>

    if (isLoading || !movie) {
      return (
        <section className="nf-hero d-flex align-items-center justify-content-center">
          <Spinner animation="border" variant="danger" role="status" />
        </section>
      )
    }

    const generi = movie.genres.slice(0, 2).map((g) => g.name).join(' · ')
    const anno = movie.release_date?.slice(0, 4)

    return (
      <section className="nf-hero">
        <img className="nf-hero-bg" src={tmdbImg(movie.backdrop_path)} alt="" />
        {trailerKey && (
          <iframe
            className="nf-hero-video"
            src={`https://www.youtube-nocookie.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&modestbranding=1&playsinline=1`}
            title={`Trailer di ${movie.title}`}
            allow="autoplay; encrypted-media"
          />
        )}
        <div className="nf-hero-fade" />

        <div className="nf-hero-content">
          <h2 className="nf-hero-title">{movie.title}</h2>
          <p className="nf-hero-meta">
            Film · {generi} · {anno}
            {movie.runtime > 0 && <> · {movie.runtime} min</>}
            <span className="nf-hero-rating ms-3">
              <BsStarFill /> {movie.vote_average.toFixed(1)}
            </span>
          </p>
          <p className="nf-hero-plot">{movie.overview}</p>

          <div className="d-flex gap-2">
            <Button className="nf-hero-play d-flex align-items-center gap-1">
              <BsFillPlayFill /> Riproduci
            </Button>
          </div>
        </div>

      </section>
    )
  }
}

export default Hero