import { Component } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { BsStarFill } from 'react-icons/bs'
import { COMMENTS_URL, authHeaders } from '../config'

const EMPTY = {
  comment: '',
  rate: '5'
}

class AddComment extends Component {
  state = {
    comment: { ...EMPTY },
    esito: null, // null, 'ok', messaggio di errore
    isSending: false,
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState((prev) => ({ comment: { ...prev.comment, [name]: value } }))
  }

  sendComment = async (e) => {
    e.preventDefault()
    this.setState({ isSending: true, esito: null })

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        body: JSON.stringify({
          comment: this.state.comment.comment,
          rate: Number(this.state.comment.rate),
          elementId: this.props.movieId,
        }),
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      this.setState({ comment: { ...EMPTY }, esito: 'ok' })
      this.props.onCommentAdded()
    } catch (err) {
      this.setState({ esito: `invio non riuscito (${err.message})` })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    const { comment, esito, isSending } = this.state
    return (
      <Form onSubmit={this.sendComment} className="mt-4">
        <h6 className="nf-modal-section">Aggiungi un commento</h6>

        <div className="nf-stars mb-3" role="radiogroup" aria-label="Valutazione">
          {['1', '2', '3', '4', '5'].map((r) => (
            <button
              type="button"
              key={r}
              role="radio"
              className={'nf-star' + (Number(r) <= Number(comment.rate) ? ' active' : '')}
              onClick={() => this.handleChange({ target: { name: 'rate', value: r } })}
            >
              <BsStarFill />
            </button>
          ))}
        </div>

        <Form.Control
          as="textarea"
          rows={2}
          className="nf-input mb-3"
          name="comment"
          placeholder="Scrivi un commento..."
          value={comment.comment}
          onChange={this.handleChange}
          required
        />

        <Button type="submit" className="nf-btn" disabled={isSending}>
          {isSending ? 'Inviando…' : 'Invia'}
        </Button>
        
        {esito === 'ok' && <Alert variant="success" className="mt-3">Commento inviato!</Alert>}
        {esito && esito !== 'ok' && <Alert variant="danger" className="mt-3">Errore: {esito}</Alert>}
      </Form>
    )
  }
}

export default AddComment
