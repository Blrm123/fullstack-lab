
import React, { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/books';

export default function App() {
    const [books, setBooks] = useState([]);
    const [book, setBook] = useState({
        title: '', author: '', isbn: '', price: '', description: ''
    });

    const load = () => fetch(API).then(r => r.json()).then(setBooks);

    useEffect(() => { load(); }, []);

    const add = async e => {
        e.preventDefault();
        await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
        setBook({ title: '', author: '', isbn: '', price: '', description: '' });
        load();
    };

    const del = async id => {
        await fetch(API + '/' + id, { method: 'DELETE' });
        load();
    };

    return (
        <div>
            <h1>Online Book Store</h1>

            <form onSubmit={add}>
                {Object.keys(book).map(k =>
                    <input key={k} placeholder={k} required={k !== 'description'}
                        value={book[k]}
                        onChange={e => setBook({ ...book, [k]: e.target.value })} />
                )}
                <button>Add Book</button>
            </form>

            <h2>Book List</h2>

            {books.map(b => <div key={b._id}>
                <h3>{b.title}</h3>
                <p>{b.author} - ₹{b.price}</p>
                <button onClick={() => del(b._id)}>Delete</button>
            </div>)}
        </div>
    );
}
