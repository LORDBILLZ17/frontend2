import InputField from '../ui/InputField';
const StepAccountSetup = ({ data, updateFields, errors, setErrors, nextStep, prevStep }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Account Setup</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
          <select value={data.accountType} onChange={e => updateFields({ accountType: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2">
            <option value="checking">Checking</option>
            <option value="savings">Savings</option>
            <option value="business">Business</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Currency</label>
          <select value={data.currency} onChange={e => updateFields({ currency: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2">
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
          </select>
        </div>
        <InputField label="Initial Deposit (Optional)" type="number" value={data.initialDeposit} onChange={e => updateFields({ initialDeposit: e.target.value })} placeholder="0.00" />
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Previous</button>
        <button onClick={nextStep} className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Next</button>
      </div>
    </div>
  );
};
export default StepAccountSetup;