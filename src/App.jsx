import { Component } from 'react'
import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar'
import Hero from './components/Hero'
import GenresToolbar from './components/GenresToolbar'
import MovieGallery from './components/MovieGallery'
import MyFooter from './components/MyFooter'
import { GALLERIE } from './gallerie'

class App extends Component {
  state = {
    query: '', // nessuna ricerca
  }

  // una ricerca riporta sempre alla home con i risultati
  handleSearch = (query) => this.setState({ query })

  render() {
    const { query } = this.state
    
    return (
      <>
        <MyNavbar onSearch={this.handleSearch} />
        
        <Container fluid className="px-4 main-container">
          {!query && <Hero />}
          
          <GenresToolbar titolo="TV Shows" />
          
          {query ? (
            <MovieGallery
              key={query}
              titolo={`Risultati per "${query}"`}
              query={query}
              limit={12}
            />
          ) : (
            GALLERIE.map((g) => (
              <MovieGallery
                key={g.query}
                titolo={g.titolo}
                query={g.query}
              />
            ))
          )}
          
          <MyFooter />
        </Container>
      </>
    )
  }
}

export default App