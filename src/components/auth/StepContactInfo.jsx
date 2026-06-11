import InputField from '../ui/InputField';
const StepContactInfo = ({ data, updateFields, errors, setErrors, nextStep, prevStep }) => {
  const validate = () => {
    const errs = {};
    if (!data.email) errs.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(data.email)) errs.email = 'Invalid email';
    if (!data.phone) errs.phone = 'Required';
    if (!data.addressLine1) errs.addressLine1 = 'Required';
    if (!data.city) errs.city = 'Required';
    if (!data.country) errs.country = 'Required';
    return errs;
  };
  const handleNext = () => {
    const errs = validate();
    Object.keys(errs).length ? setErrors(errs) : (setErrors({}), nextStep());
  };
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Contact Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Email Address *" type="email" value={data.email} onChange={e => updateFields({ email: e.target.value })} error={errors.email} />
        <InputField label="Phone Number *" type="tel" value={data.phone} onChange={e => updateFields({ phone: e.target.value })} error={errors.phone} />
        <InputField label="Residential Address *" value={data.addressLine1} onChange={e => updateFields({ addressLine1: e.target.value })} error={errors.addressLine1} />
        <InputField label="City *" value={data.city} onChange={e => updateFields({ city: e.target.value })} error={errors.city} />
        <InputField label="State/Province" value={data.stateProvince} onChange={e => updateFields({ stateProvince: e.target.value })} />
        <InputField label="Postal Code" value={data.postalCode} onChange={e => updateFields({ postalCode: e.target.value })} />
        <InputField label="Country *" value={data.country} onChange={e => updateFields({ country: e.target.value })} error={errors.country} />
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Previous</button>
        <button onClick={handleNext} className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Next</button>
      </div>
    </div>
  );
};
export default StepContactInfo;