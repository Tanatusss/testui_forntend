import { useState } from 'react';
import JsonViewer from './JsonViewer.jsx';
import { apiGetCompanyMeasurement } from '../libs/api.js';

export default function GetCompanyMeasurement() {
  const [codeInput, setCodeInput] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState(null);

  async function callApi() {
    setResult(null);
    setErr(null);
    try {
      const data = await apiGetCompanyMeasurement(codeInput.trim());
      setResult(data);
      setCodeInput('');
    } catch (e) {
      setErr({ status: e.status, payload: e.payload || { error: { message: e.message } } });
    }
  }

  return (
    <div>
      <h3>POST /v1/getCompanyMeasurement</h3>
      <input
        className='border border-gray-300 rounded px-2 py-1 mr-2'
        type="text"
        value={codeInput}
        onChange={(e) => setCodeInput(e.target.value)}
        placeholder="registration_code"
      />
      <button 
      className='border border-gray-300 rounded px-2 py-1 mt-2 '
       onClick={callApi} 
       >Call</button>
      {err && <JsonViewer title="Error" data={err} />}
      {result && <JsonViewer title="Response" data={result} />}
    </div>
  );
}
