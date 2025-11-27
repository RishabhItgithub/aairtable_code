import React from 'react';
export default function Home(){
  return (<div style={{padding:20}}>
    <h2>Airtable Form Builder — Frontend</h2>
    <p>This is a minimal frontend. Click Connect to Airtable to begin.</p>
    <a href='http://localhost:4000/auth/airtable'>Connect to Airtable (OAuth)</a>
  </div>);
}
