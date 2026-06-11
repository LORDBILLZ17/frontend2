import InputField from '../ui/InputField';
const StepIdentityVerification = ({ data, updateFields, errors, setErrors, nextStep, prevStep }) => {
  const validate = () => {
    const errs = {};
    if (!data.documentNumber.trim()) errs.documentNumber = 'Required';
    return errs;
  };
  const handleNext = () => {
    const errs = validate();
    Object.keys(errs).length ? setErrors(errs) : (setErrors({}), nextStep());
  };
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Identity Verification</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ID Type *</label>
          <select value={data.documentType} onChange={e => updateFields({ documentType: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2">
            <option value="passport">Passport</option>
            <option value="drivers_license">Driver's License</option>
            <option value="national_id">National ID</option>
          </select>
        </div>
        <InputField label="ID Number *" value={data.documentNumber} onChange={e => updateFields({ documentNumber: e.target.value })} error={errors.documentNumber} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload ID Document (front)</label>
          <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Selfie</label>
          <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" />
        </div>
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Previous</button>
        <button onClick={handleNext} className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Next</button>
      </div>
    </div>
  );
};
export default StepIdentityVerification;