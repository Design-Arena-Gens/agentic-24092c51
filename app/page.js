'use client';

import { useState } from 'react';

export default function Home() {
  const [letterData, setLetterData] = useState({
    to: '',
    from: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    body: '',
    closing: 'Sincerely'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLetterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClear = () => {
    setLetterData({
      to: '',
      from: '',
      date: new Date().toISOString().split('T')[0],
      subject: '',
      body: '',
      closing: 'Sincerely'
    });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div className="no-print" style={{
        backgroundColor: '#2563eb',
        color: 'white',
        padding: '1.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.875rem', fontWeight: 'bold' }}>Letter Writer</h1>
        <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>Create professional letters easily</p>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem'
      }}>
        <div className="no-print" style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          height: 'fit-content'
        }}>
          <h2 style={{ marginTop: 0, fontSize: '1.5rem', marginBottom: '1.5rem' }}>Letter Details</h2>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>From:</label>
            <input
              type="text"
              name="from"
              value={letterData.from}
              onChange={handleChange}
              placeholder="Your name and address"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Date:</label>
            <input
              type="date"
              name="date"
              value={letterData.date}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>To:</label>
            <textarea
              name="to"
              value={letterData.to}
              onChange={handleChange}
              placeholder="Recipient name and address"
              rows="3"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subject:</label>
            <input
              type="text"
              name="subject"
              value={letterData.subject}
              onChange={handleChange}
              placeholder="Letter subject (optional)"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Letter Body:</label>
            <textarea
              name="body"
              value={letterData.body}
              onChange={handleChange}
              placeholder="Write your letter content here..."
              rows="10"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Closing:</label>
            <select
              name="closing"
              value={letterData.closing}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            >
              <option>Sincerely</option>
              <option>Best regards</option>
              <option>Yours truly</option>
              <option>Respectfully</option>
              <option>Warm regards</option>
              <option>Kind regards</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handlePrint}
              style={{
                flex: 1,
                padding: '0.75rem',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Print / Save as PDF
            </button>
            <button
              onClick={handleClear}
              style={{
                flex: 1,
                padding: '0.75rem',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Clear
            </button>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '3rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          minHeight: '11in',
          fontFamily: 'Georgia, serif'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ whiteSpace: 'pre-line', marginBottom: '1rem' }}>{letterData.from}</div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            {letterData.date && <div>{new Date(letterData.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>}
          </div>

          <div style={{ marginBottom: '2rem', whiteSpace: 'pre-line' }}>
            {letterData.to}
          </div>

          {letterData.subject && (
            <div style={{ marginBottom: '2rem', fontWeight: 'bold' }}>
              Re: {letterData.subject}
            </div>
          )}

          <div style={{ marginBottom: '2rem', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
            {letterData.body}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <div style={{ marginBottom: '4rem' }}>{letterData.closing},</div>
            <div>{letterData.from.split('\n')[0]}</div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white;
          }
          div[style*="gridTemplateColumns"] {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
