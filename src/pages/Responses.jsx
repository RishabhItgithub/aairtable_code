import React, {useState, useEffect} from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function Responses(){
  const { formId } = useParams();
  const [list, setList] = useState([]);
  useEffect(()=>{ if(formId) axios.get(`/api/forms/${formId}/responses`, { withCredentials:true }).then(r=>setList(r.data)).catch(()=>{}); }, [formId]);
  if(!formId) return <div>Open responses via /forms/:formId/responses</div>;
  return (<div style={{padding:20}}>
    <h3>Responses for {formId}</h3>
    <table border="1" cellPadding="6">
      <thead><tr><th>ID</th><th>Created</th><th>Status</th><th>Preview</th></tr></thead>
      <tbody>
        {list.map(r=>(
          <tr key={r._id}>
            <td>{r.airtableRecordId || r._id}</td>
            <td>{new Date(r.createdAt).toLocaleString()}</td>
            <td>{r.status}</td>
            <td><pre style={{maxHeight:80, overflow:'auto'}}>{JSON.stringify(r.answers, null, 2)}</pre></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>);
}
