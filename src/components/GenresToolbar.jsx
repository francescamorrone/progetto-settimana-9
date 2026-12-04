import { Form } from 'react-bootstrap'
import { BsFillGrid3X3GapFill, BsGridFill } from 'react-icons/bs'


const GenresToolbar = ({ titolo }) => (
  <div className="d-flex align-items-center gap-3 py-3">

    <h1 className="h3 mb-0">{titolo}</h1>

    <Form.Select size="sm" className="nf-genres" aria-label="Genres">
      <option>Genres</option>
      <option>Comedy</option>
      <option>Drama</option>
      <option>Thriller</option>
    </Form.Select>

    <div className="ms-auto d-flex gap-2">
      <BsGridFill className="nf-icon" />
      <BsFillGrid3X3GapFill className="nf-icon" />
    </div>
  </div>
)

export default GenresToolbar
