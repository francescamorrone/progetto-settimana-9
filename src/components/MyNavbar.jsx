import { Component } from 'react'
import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { BsFillBellFill, BsFillPersonFill } from 'react-icons/bs'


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
      <Navbar expand="md" bg="dark" data-bs-theme="dark" className="nf-nav">
        <Container fluid className="px-4">
          {/* logo */}
          <Navbar.Brand href="#">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix Logo"
              className="nf-logo-img"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />

          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#" active>Serie</Nav.Link>
              <Nav.Link href="#">Film</Nav.Link>
              <Nav.Link href="#">Nuovi e popolari</Nav.Link>
              <Nav.Link href="#">Il mio Netflix</Nav.Link>
            </Nav>

            <Form onSubmit={this.handleSubmit} className="d-flex align-items-center gap-3">
              <Form.Control
                type="search"
                size="sm"
                className="nf-search"
                placeholder="Search and press enter"
                value={this.state.value}
                onChange={this.handleChange}
              />

              <span className="nf-icon small">KIDS</span>
              <BsFillBellFill className="nf-icon" />
              <BsFillPersonFill className="nf-icon" />
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    )
  }
}

export default MyNavbar
