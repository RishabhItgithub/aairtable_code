import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function Builder(){
  const [bases, setBases] = useState([]);
  const [selectedBase, setSelectedBase] = useState('');
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState('');
  const [fields, setFields] = useState([]);
  const [selectedFields, setSelectedFields] = useState([]);
  const [title, setTitle] = useState('');

  async function fetchBases(){
    const r = await axios.get('/api/airtable/bases', { withCredentials:true });
    setBases(r.data.bases || r.data);
  }
  async function fetchTables(baseId){
    const r = await axios.get(`/api/airtable/bases/${baseId}/tables`, { withCredentials:true });
    setTables(r.data.tables || r.data);
  }
  async function fetchFields(baseId, tableId){
    const r = await axios.get(`/api/airtable/bases/${baseId}/tables/${tableId}/fields`, { withCredentials:true });
    setFields(r.data.fields || []);
  }
  useEffect(()=>{ fetchBases().catch(()=>{}); }, []);
  useEffect(()=>{ if(selectedBase) fetchTables(selectedBase).catch(()=>{}); }, [selectedBase]);
  useEffect(()=>{ if(selectedBase && selectedTable) fetchFields(selectedBase, selectedTable).catch(()=>{}); }, [selectedTable]);

  function toggleField(f){
    setSelectedFields(prev=>{
      if(prev.find(p=>p.id===f.id)) return prev.filter(p=>p.id!==f.id);
      return [...prev, {...f, questionKey: 'q_'+f.id.replace(/[^a-z0-9]/gi,'')}];
    });
  }

  async function saveForm(){
    const questions = selectedFields.map(f=>({
      questionKey: f.questionKey,
      airtableFieldId: f.id,
      label: f.name,
      type: (f.type==='singleLineText'?'short_text': f.type==='longText'?'long_text': f.type==='singleSelect'?'single_select': f.type==='multipleSelects'?'multi_select':'attachment'),
      required: false,
      options: f.options?.choices?.map(c=>c.name) || []
    }));
    await axios.post('/api/forms', { title, airtableBaseId: selectedBase, airtableTableId: selectedTable, questions }, { withCredentials:true });
    alert('Form saved (refresh to see changes).');
  }

  return (<div style={{padding:20}}>
    <h3>Create Form</h3>
    <div>
      <label>Title <input value={title} onChange={e=>setTitle(e.target.value)} /></label>
    </div>
    <div>
      <label>Base
        <select value={selectedBase} onChange={e=>setSelectedBase(e.target.value)}>
          <option value=''>--select--</option>
          {bases?.map(b=> <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </label>
    </div>
    <div>
      <label>Table
        <select value={selectedTable} onChange={e=>setSelectedTable(e.target.value)}>
          <option value=''>--select--</option>
          {tables?.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </label>
    </div>
    <div>
      <h4>Fields</h4>
      {fields.map(f=>(
        <div key={f.id}>
          <label>
            <input type="checkbox" onChange={()=>toggleField(f)} />
            {f.name} ({f.type})
          </label>
        </div>
      ))}
    </div>
    <div style={{marginTop:12}}>
      <button onClick={saveForm}>Save Form</button>
    </div>
  </div>);
}
