import { useState } from 'react';
import { apiGetListMeasurement } from '../libs/api.js';
import JsonViewer from './JsonViewer.jsx';

export default function GetListMeasurement() {
  const [codesInput, setCodesInput] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState(null);

  function parseCodes() {
    return codesInput.split(/[\n,]/).map(s => s.trim()).filter(Boolean);
  }

  async function callApi() {
    setResult(null);
    setErr(null);
    try {
      const registration_codes = parseCodes();
      const data = await apiGetListMeasurement(registration_codes);
      setResult(data);
      setCodesInput('');
    } catch (e) {
      setErr({ status: e.status, payload: e.payload || { error: { message: e.message } } });
    }
  }

  return (
    <div>
      <h3>POST /v1/getListMeasurement</h3>
      <input
        className='border border-gray-300 rounded px-2 py-1 mr-2 w-[400px]'
        type="text"
        rows={4}
        value={codesInput}
        onChange={(e) => setCodesInput(e.target.value)}
        placeholder="ใส่ registration_code ทีละบรรทัด หรือคั่นด้วย ,"
      />
      <div>
        <button 
        className='border border-gray-300 rounded px-2 py-1 mt-2'
        onClick={callApi}
        >
            Call</button>
      </div>
      {err && <JsonViewer title="Error" data={err} />}
      {result && <JsonViewer title="Response" data={result} />}
    </div>
  );
}
