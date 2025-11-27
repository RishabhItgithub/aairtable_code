import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { shouldShowQuestion } from '../utils/conditional';

export default function FormViewer(){
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  useEffect(()=>{ axios.get(`/api/forms/${formId}`).then(r=>setForm(r.data)).catch(()=>{}); }, [formId]);

  function onChange(qk, val){
    setAnswers(prev=>{ const n = {...prev, [qk]: val}; return n; });
  }

  async function submit(){
    await axios.post(`/api/forms/${formId}/submit`, { answers }, { withCredentials:true });
    alert('Submitted (if backend connected).');
  }

  if(!form) return <div>Loading...</div>;
  return (<div style={{padding:20}}>
    <h3>{form.title || 'Form'}</h3>
    {form.questions.map(q=>{
      const visible = shouldShowQuestion(q.conditionalRules || null, answers);
      if(!visible) return null;
      return (<div key={q.questionKey} style={{margin:8}}>
        <label>{q.label || q.questionKey}{q.required ? '*' : ''}</label><br />
        {q.type==='short_text' && <input value={answers[q.questionKey]||''} onChange={e=>onChange(q.questionKey, e.target.value)} />}
        {q.type==='long_text' && <textarea value={answers[q.questionKey]||''} onChange={e=>onChange(q.questionKey, e.target.value)} />}
        {q.type==='single_select' && <select value={answers[q.questionKey]||''} onChange={e=>onChange(q.questionKey, e.target.value)}><option value=''>--</option>{q.options.map(o=><option key={o} value={o}>{o}</option>)}</select>}
        {q.type==='multi_select' && <MultiSelect options={q.options} value={answers[q.questionKey]||[]} onChange={v=>onChange(q.questionKey, v)} />}
        {q.type==='attachment' && <input placeholder="enter public file URL" value={answers[q.questionKey]||''} onChange={e=>onChange(q.questionKey, e.target.value)} />}
      </div>);
    })}
    <div style={{marginTop:12}}>
      <button onClick={submit}>Submit</button>
      <Link to={`/forms/${formId}/responses`} style={{marginLeft:12}}>View Responses</Link>
    </div>
  </div>);
}

function MultiSelect({options, value, onChange}) {
  function toggle(opt){
    const v = Array.isArray(value) ? [...value] : [];
    const idx = v.indexOf(opt);
    if (idx === -1) v.push(opt); else v.splice(idx,1);
    onChange(v);
  }
  return (<div>{options.map(o=>(
    <label key={o} style={{marginRight:8}}><input type="checkbox" checked={(value||[]).includes(o)} onChange={()=>toggle(o)} /> {o}</label>
  ))}</div>);
}
