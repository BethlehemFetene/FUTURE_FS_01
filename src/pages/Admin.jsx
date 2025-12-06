import { useState, useEffect } from 'react'
import './Admin.css'

function Admin() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContacts()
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
    return <div className="admin-loading">Loading contacts...</div>
  }

  return (
    <div className="admin">
      <div className="container">
        <h1>Contact Messages</h1>
        <p>Total messages: {contacts.length}</p>
        
        {contacts.length === 0 ? (
          <div className="no-contacts">
            <p>No contact messages yet.</p>
          </div>
        ) : (
          <div className="contacts-list">
            {contacts.map((contact) => (
              <div key={contact.id} className="contact-card">
                <div className="contact-header">
                  <h3>{contact.name}</h3>
                  <span className="contact-date">{formatDate(contact.timestamp)}</span>
                </div>
                <div className="contact-email">
                  <strong>Email:</strong> 
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="contact-message">
                  <strong>Message:</strong>
                  <p>{contact.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin