import { Component } from 'react'
import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { BsBell, BsSearch, BsPerson } from 'react-icons/bs'


class MyNavbar extends Component {
  state = {
    value: '',
  }


  handleChange = (e) => {
    const value = e.target.value
    this.setState({ value })
    if (!value.trim()) this.props.onSearch('')
  }

  //all'invio
  handleSubmit = (e) => {
    e.preventDefault()
    this.props.onSearch(this.state.value.trim())
  }

  render() {
    return (
      <Navbar fixed="top" expand="lg" data-bs-theme="dark" className="nf-nav py-3">
        <Container fluid className="px-5">
          {/* logo */}
          <Navbar.Brand href="#" className="me-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix Logo"
              className="nf-logo-img"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />

          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto align-items-center gap-3">
              <Nav.Link href="#" active>Home</Nav.Link>
              <Nav.Link href="#">Serie</Nav.Link>
              <Nav.Link href="#">Film</Nav.Link>
              <Nav.Link href="#">Nuovi e popolari</Nav.Link>
              <Nav.Link href="#">Il mio Netflix</Nav.Link>
            </Nav>

            <div className="d-flex align-items-center gap-4">
              <Form onSubmit={this.handleSubmit} className="nf-search-container">
                <BsSearch className="nf-search-icon" />
                <Form.Control
                  type="search"
                  className="nf-search-input"
                  placeholder="Titoli, persone, generi"
                  value={this.state.value}
                  onChange={this.handleChange}
                />
              </Form>

              <span className="nf-nav-text">KIDS</span>
              <BsBell className="nf-nav-icon" />
              <BsPerson className="nf-nav-icon" />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    )
  }
}

export default MyNavbar
