import GetCompanyMeasurement from './components/GetCompanyMeasurement.jsx';
import GetListMeasurement from './components/GetListMeasurement.jsx';
import GetMeasurement from './components/GetMeasurement.jsx';
import TokenBar from './components/Tokenbar.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex items-center  flex-col gap-6 p-4">
      <div className="p-6 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center">Test API Frontend</h2>
        <TokenBar />
        <GetMeasurement />
        <GetListMeasurement />
        <GetCompanyMeasurement />
      </div>
    </div>
  );
}
