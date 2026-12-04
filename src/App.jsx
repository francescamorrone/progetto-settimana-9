import { Component } from 'react'
import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar'
import GenresToolbar from './components/GenresToolbar'
import MovieGallery from './components/MovieGallery'
import MyFooter from './components/MyFooter'
import { GALLERIE } from './gallerie'

class App extends Component {
  state = {
    query: '', //nessuna ricerca
  }

  handleSearch = (query) => this.setState({ query })

  render() {
    const { query } = this.state
    return (
      <>
        <MyNavbar onSearch={this.handleSearch} />
        <Container fluid className="px-4 pt-4">
          <GenresToolbar titolo="TV Shows" />
          {query ? (
            // una nuova ricerca crea una nuova galleria
            <MovieGallery key={query} titolo={`Risultati per "${query}"`} query={query} limit={12} />
          ) : (
            GALLERIE.map((g) => <MovieGallery key={g.query} titolo={g.titolo} query={g.query} />)
          )}
          <MyFooter />
        </Container>
      </>
    )
  }
}

export default App
