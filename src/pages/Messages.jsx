import { useState, useEffect } from 'react'
import './Messages.css'

function Messages() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContacts()
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchContacts, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchContacts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/contacts')
      const data = await response.json()
      setContacts(data)
    } catch (error) {
      console.error('Error fetching contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  if (loading) {
    return <div className="messages-loading">Loading messages...</div>
  }

  return (
    <div className="messages">
      <div className="container">
        <div className="messages-header">
          <h1>📧 Contact Messages</h1>
          <div className="messages-count">
            {contacts.length} message{contacts.length !== 1 ? 's' : ''}
          </div>
        </div>
        
        {contacts.length === 0 ? (
          <div className="no-messages">
            <p>No messages yet. Share your portfolio to start receiving contacts!</p>
          </div>
        ) : (
          <div className="messages-list">
            {contacts.map((contact) => (
              <div key={contact.id} className="message-card">
                <div className="message-header">
                  <h3>{contact.name}</h3>
                  <span className="message-date">{formatDate(contact.timestamp)}</span>
                </div>
                <div className="message-email">
                  <strong>📧 Email:</strong> 
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="message-content">
                  <strong>💬 Message:</strong>
                  <p>{contact.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <button onClick={fetchContacts} className="refresh-btn">
          🔄 Refresh Messages
        </button>
      </div>
    </div>
  )
}

export default Messages