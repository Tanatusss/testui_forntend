import { useState } from 'react';
import { apiGetMeasurement } from '../libs/api.js';
import JsonViewer from './JsonViewer.jsx';

export default function GetMeasurement() {
  const [result, setResult] = useState(null);
  const [err, setErr] = useState(null);

  async function callApi() {
    setResult(null);
    setErr(null);
    try {
      const data = await apiGetMeasurement();
      setResult(data);
    } catch (e) {
      setErr({ status: e.status, payload: e.payload || { error: { message: e.message } } });
    }
  }

  return (
    <div>
      <h3>POST /v1/getMeasurement</h3>
      <button 
      className='border border-gray-300 rounded px-2 py-1 mt-2'
      onClick={callApi}
      >
        Call</button>
      {err && <JsonViewer title="Error" data={err} />}
      {result && <JsonViewer title="Response" data={result} />}
    </div>
  );
}
