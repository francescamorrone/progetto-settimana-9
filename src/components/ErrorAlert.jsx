import { Alert } from 'react-bootstrap'

const ErrorAlert = ({ message }) => (
  <Alert variant="danger" className="text-start">
    <strong>Errore:</strong> {message}

    {message.includes('401') && (
      <div className="small mt-1">
        Mancata autenticazione
      </div>
      
    )}
  </Alert>
)

export default ErrorAlert
