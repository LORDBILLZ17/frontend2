import React from 'react';
import InputField from '../ui/InputField'; // reusable input component

const StepPersonalDetails = ({ data, updateFields, errors, setErrors }) => {
  const validate = () => {
    const errs = {};
    if (!data.firstName.trim()) errs.firstName = 'Required';
    if (!data.lastName.trim()) errs.lastName = 'Required';
    if (!data.dateOfBirth) errs.dateOfBirth = 'Required';
    if (!data.gender) errs.gender = 'Required';
    if (!data.nationality.trim()) errs.nationality = 'Required';
    return errs;
  };

  const handleNext = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      // Call parent's next() - we'll handle this via a callback or the parent will pass a next function.
      // Instead, we can trigger the parent's next from the button click.
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Personal Details</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="First Name *"
          value={data.firstName}
          onChange={(e) => updateFields({ firstName: e.target.value })}
          error={errors.firstName}
          placeholder="John"
        />
        <InputField
          label="Middle Name"
          value={data.middleName}
          onChange={(e) => updateFields({ middleName: e.target.value })}
          placeholder="Optional"
        />
        <InputField
          label="Last Name *"
          value={data.lastName}
          onChange={(e) => updateFields({ lastName: e.target.value })}
          error={errors.lastName}
          placeholder="Doe"
        />
        <InputField
          label="Date of Birth *"
          type="date"
          value={data.dateOfBirth}
          onChange={(e) => updateFields({ dateOfBirth: e.target.value })}
          error={errors.dateOfBirth}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
          <select
            value={data.gender}
            onChange={(e) => updateFields({ gender: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
        </div>
        <InputField
          label="Nationality *"
          value={data.nationality}
          onChange={(e) => updateFields({ nationality: e.target.value })}
          error={errors.nationality}
          placeholder="e.g., American"
        />
      </div>
      <div className="flex justify-end">
        <button onClick={handleNext} className="px-6 py-2 bg-primary-600 text-white rounded-lg">Next</button>
      </div>
    </div>
  );
};

export default StepPersonalDetails;