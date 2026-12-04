import { Button, Col, Container, Row } from 'react-bootstrap'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const LINK = [
  'Audiodescrizione', 'Audio Description', 'Help Center', 'Gift Cards',
  'Media Center', 'Investor Relations', 'Jobs', 'Terms of Use',
  'Privacy', 'Legal Notices', 'Cookie Preferences', 'Corporate Information',
  'Contact Us',
]

const ANNO = new Date().getFullYear()

const MyFooter = () => (
  <footer className="nf-footer mt-5 py-4">
    <Container>

      <Row className="justify-content-center">
        <Col xs={12} lg={8}>
          <div className="d-flex gap-3 mb-3">
            {/* social */}
            <FaFacebookF className="nf-footer-icon" />
            <FaInstagram className="nf-footer-icon" />
            <FaTwitter className="nf-footer-icon" />
            <FaYoutube className="nf-footer-icon" />
          </div>

          <Row className="g-2 mb-3">
            {LINK.map((l) => (
              <Col xs={6} md={3} key={l}>
                <span>{l}</span>
              </Col>
            ))}
          </Row>

          <Button variant="outline-secondary" size="sm" className="nf-service-code mb-3">
            Service Code
          </Button>
          
          <p className="mb-0">© 1997-{ANNO} Netflix, Inc.</p>
        </Col>
      </Row>
    </Container>
  </footer>
)

export default MyFooter
