import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'https://jsonplaceholder.typicode.com/posts';
let nextLocalKey = 0;

export default function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState({ text: '', error: false });
  const [loading, setLoading] = useState(false);

  async function fetchProducts() {
    setLoading(true);
    try {
      const response = await axios.get(API);
      setProducts(response.data);
      setMessage({ text: 'Products fetched successfully!', error: false });
    } catch (error) {
      setMessage({ text: 'Could not fetch products.', error: true });
    } finally { setLoading(false); }
  }

  async function addProduct() {
    setLoading(true);
    try {
      const response = await axios.post(API, {
        title: 'Wireless Headphones',
        body: 'Bluetooth headphones with noise cancellation'
      });
      // The mock API returns the same ID for repeated POST requests.
      const newProduct = { ...response.data, localKey: `new-${++nextLocalKey}` };
      setProducts(previous => [...previous, newProduct]);
      setMessage({ text: 'Product added successfully!', error: false });
    } catch (error) {
      setMessage({ text: 'Could not add product.', error: true });
    } finally { setLoading(false); }
  }

  async function updateProduct() {
    if (!products.some(product => product.id === 1)) {
      setMessage({ text: 'Product ID 1 is not in the list. Fetch products first.', error: true });
      return;
    }
    setLoading(true);
    try {
      const response = await axios.put(`${API}/1`, {
        title: 'Updated Laptop',
        body: 'Laptop with 16GB RAM and 512GB SSD'
      });
      setProducts(previous => previous.map(product =>
        product.id === 1 ? { ...product, ...response.data } : product
      ));
      setMessage({ text: 'Product updated successfully!', error: false });
    } catch (error) {
      setMessage({ text: 'Could not update product.', error: true });
    } finally { setLoading(false); }
  }

  async function deleteProduct() {
    if (!products.some(product => product.id === 1)) {
      setMessage({ text: 'Product ID 1 is not in the list.', error: true });
      return;
    }
    setLoading(true);
    try {
      await axios.delete(`${API}/1`);
      setProducts(previous => previous.filter(product => product.id !== 1));
      setMessage({ text: 'Product deleted successfully!', error: false });
    } catch (error) {
      setMessage({ text: 'Could not delete product.', error: true });
    } finally { setLoading(false); }
  }

  return (
    <main className="container">
      <h1>Product Management System</h1>
      <p className="subtitle">React + Axios</p>
      <div className="actions">
        <button className="fetch" disabled={loading} onClick={fetchProducts}>Fetch Products</button>
        <button className="add" disabled={loading} onClick={addProduct}>Add Product</button>
        <button className="update" disabled={loading} onClick={updateProduct}>Update Product</button>
        <button className="delete" disabled={loading} onClick={deleteProduct}>Delete Product</button>
      </div>
      <p role="status" className={message.error ? 'error' : 'success'}>{loading ? 'Loading...' : message.text}</p>
      <h2>Product List ({products.length})</h2>
      {products.length === 0 && <p className="subtitle">No products yet. Click Fetch Products to begin.</p>}
      {products.map(product => (
        <article className="product" key={product.localKey ?? product.id}>
          <p><strong>ID:</strong> {product.id}</p>
          <p><strong>Product Name:</strong> {product.title}</p>
          <p><strong>Description:</strong> {product.body}</p>
        </article>
      ))}
      <footer>Demo API: changes are reflected locally and are not saved on the server.</footer>
    </main>
  );
}
