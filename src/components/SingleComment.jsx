import { Button, ListGroup } from 'react-bootstrap'
import { BsStarFill, BsTrash } from 'react-icons/bs'

const SingleComment = ({ comment, onDelete }) => (

  <ListGroup.Item as="li" className="nf-comment d-flex align-items-center gap-3">

    <span className="nf-comment-rate ms-3 d-flex align-items-center gap-1">
      <BsStarFill/>
      {comment.rate}
    </span>

    <span className="me-auto">{comment.comment}</span>

    <Button
      variant="link"
      size="sm"
      className="nf-comment-delete"
      onClick={() => onDelete(comment._id)}
    >
      <BsTrash />
    </Button>
  </ListGroup.Item>
)

export default SingleComment
