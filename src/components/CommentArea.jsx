import { Component } from 'react'
import { COMMENTS_URL, TOKEN, authHeaders } from '../config'
import CommentList from './CommentList'
import AddComment from './AddComment'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false,
    errore: null,
  }

  componentDidMount() {
    this.fetchComments()
  }

  componentWillUnmount() {
    this.controller?.abort()
  }

  fetchComments = async () => {
    if (!TOKEN) {
      this.setState({ errore: 'Mancata autenticazione' })
      return
    }
    this.controller?.abort()
    const controller = new AbortController()
    this.controller = controller

    this.setState({ isLoading: true, errore: null })
    try {
      const response = await fetch(COMMENTS_URL + this.props.movieId, {
        headers: authHeaders(),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const comments = await response.json()
      this.setState({ comments })
    } catch (err) {
      if (err.name !== 'AbortError') this.setState({ errore: err.message })
    } finally {
      if (!controller.signal.aborted) this.setState({ isLoading: false })
    }
  }

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      this.setState((prev) => ({ comments: prev.comments.filter((c) => c._id !== id) }))
    } catch (err) {
      this.setState({ errore: `eliminazione non riuscita (${err.message})` })
    }
  }

  render() {
    return (
      <div>
        {this.state.errore && <ErrorAlert message={this.state.errore} />}
        {this.state.isLoading && <Loading />}
        {!this.state.isLoading && !this.state.errore && this.state.comments.length === 0 && (
          <p className="text-body-secondary small">Nessun commento: scrivi il primo!</p>
        )}
        
        <CommentList comments={this.state.comments} onDelete={this.deleteComment} />
        <AddComment movieId={this.props.movieId} onCommentAdded={this.fetchComments} />
      </div>
    )
  }
}

export default CommentArea
