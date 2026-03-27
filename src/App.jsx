import { useState } from 'react'
import './App.css'

const allBooks = [
  { book_id: 'BK101', title: 'The Great Gatsby' },
  { book_id: 'BK102', title: 'To Kill a Mockingbird' },
  { book_id: 'BK103', title: '1984' },
  { book_id: 'BK204', title: 'Brave New World' },
  { book_id: 'BK205', title: 'The Catcher in the Rye' },
  { book_id: 'BK206', title: 'Moby Dick' },
]

const initialBorrowers = [
  { borrower_id: 'B001', name: 'Alice Johnson', age: 28, book_id: 'BK101' },
  { borrower_id: 'B002', name: 'Bob Smith', age: 35, book_id: 'BK204' },
]

function App() {
  const takenBookIds = initialBorrowers.map(b => b.book_id)
  const [borrowers, setBorrowers] = useState(initialBorrowers)
  const [availableBooks, setAvailableBooks] = useState(allBooks.filter(b => !takenBookIds.includes(b.book_id)))
  const [form, setForm] = useState({ borrower_id: '', name: '', age: '', book_id: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAdd = (e) => {
    e.preventDefault()
    const { borrower_id, name, age, book_id } = form
    if (!borrower_id || !name || !age || !book_id) return setError('All fields are required.')
    if (borrowers.find(b => b.borrower_id === borrower_id)) return setError('Borrower ID already exists.')
    if (isNaN(age) || Number(age) <= 0) return setError('Age must be a positive number.')
    setBorrowers([...borrowers, { borrower_id, name, age: Number(age), book_id }])
    setAvailableBooks(availableBooks.filter(b => b.book_id !== book_id))
    setForm({ borrower_id: '', name: '', age: '', book_id: '' })
    setError('')
  }

  const handleDelete = (id) => {
    const deleted = borrowers.find(b => b.borrower_id === id)
    const restoredBook = allBooks.find(b => b.book_id === deleted.book_id)
    setBorrowers(borrowers.filter(b => b.borrower_id !== id))
    setAvailableBooks(prev => [...prev, restoredBook].sort((a, b) => a.book_id.localeCompare(b.book_id)))
  }

  return (
    <div className="container">
      <h1>Library Management System</h1>
      <h2>Borrower Records</h2>

      <form onSubmit={handleAdd} className="form">
        <input name="borrower_id" placeholder="Borrower ID" value={form.borrower_id} onChange={handleChange} />
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="age" placeholder="Age" value={form.age} onChange={handleChange} type="number" min="1" />
        <select name="book_id" value={form.book_id} onChange={handleChange}>
          <option value="">-- Select Book --</option>
          {availableBooks.map(b => (
            <option key={b.book_id} value={b.book_id}>{b.book_id} — {b.title}</option>
          ))}
        </select>
        <button type="submit">Add Borrower</button>
      </form>
      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Borrower ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Book ID</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {borrowers.length === 0 ? (
            <tr><td colSpan="5">No borrowers found.</td></tr>
          ) : (
            borrowers.map(b => (
              <tr key={b.borrower_id}>
                <td>{b.borrower_id}</td>
                <td>{b.name}</td>
                <td>{b.age}</td>
                <td>{b.book_id}</td>
                <td><button className="delete" onClick={() => handleDelete(b.borrower_id)}>Delete</button></td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App
