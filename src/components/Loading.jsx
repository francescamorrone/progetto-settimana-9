import { Spinner } from 'react-bootstrap'

const Loading = () => (
  <Spinner animation="border" variant="danger" className="my-2" role="status">
    <span className="visually-hidden">Caricamento…</span>
  </Spinner>
)

export default Loading
