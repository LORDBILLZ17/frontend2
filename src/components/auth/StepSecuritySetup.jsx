import InputField from '../ui/InputField';
const StepSecuritySetup = ({ data, updateFields, errors, setErrors, nextStep, prevStep }) => {
  const validate = () => {
    const errs = {};
    if (!data.username.trim()) errs.username = 'Required';
    if (!data.password) errs.password = 'Required';
    else if (data.password.length < 8) errs.password = 'Min 8 characters';
    if (data.password !== data.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!data.transactionPin || !/^\d{4}$/.test(data.transactionPin)) errs.transactionPin = '4-digit PIN required';
    if (!data.securityQuestion.trim()) errs.securityQuestion = 'Required';
    if (!data.securityAnswer.trim()) errs.securityAnswer = 'Required';
    return errs;
  };
  const handleNext = () => {
    const errs = validate();
    Object.keys(errs).length ? setErrors(errs) : (setErrors({}), nextStep());
  };
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Security Setup</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Username *" value={data.username} onChange={e => updateFields({ username: e.target.value })} error={errors.username} />
        <div></div>
        <InputField label="Password *" type="password" value={data.password} onChange={e => updateFields({ password: e.target.value })} error={errors.password} />
        <InputField label="Confirm Password *" type="password" value={data.confirmPassword} onChange={e => updateFields({ confirmPassword: e.target.value })} error={errors.confirmPassword} />
        <InputField label="Transaction PIN (4 digits) *" type="password" maxLength="4" value={data.transactionPin} onChange={e => updateFields({ transactionPin: e.target.value })} error={errors.transactionPin} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Security Question *</label>
          <select value={data.securityQuestion} onChange={e => updateFields({ securityQuestion: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2">
            <option value="">Select question</option>
            <option value="pet">What is your pet's name?</option>
            <option value="school">What was your first school?</option>
            <option value="city">In what city were you born?</option>
          </select>
          {errors.securityQuestion && <p className="text-red-500 text-sm mt-1">{errors.securityQuestion}</p>}
        </div>
        <InputField label="Security Answer *" value={data.securityAnswer} onChange={e => updateFields({ securityAnswer: e.target.value })} error={errors.securityAnswer} />
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Previous</button>
        <button onClick={handleNext} className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Next</button>
      </div>
    </div>
  );
};
export default StepSecuritySetup;