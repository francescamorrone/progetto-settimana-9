import { Component } from 'react'
import Poster from './Poster'
import MovieModal from './MovieModal'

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
        <MovieModal
          show={this.state.selected}
          onHide={this.chiudi}
          movie={movie}
        />
      </>
    )
  }
}

export default SingleMovie