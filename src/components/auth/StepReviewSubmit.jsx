import { Check } from 'lucide-react';
const Section = ({ title, children, onEdit }) => (
  <div className="bg-gray-50 rounded-lg p-4 mb-4">
    <div className="flex justify-between items-center mb-2">
      <h4 className="font-semibold text-gray-800">{title}</h4>
      <button onClick={onEdit} className="text-primary-600 text-sm hover:underline">Edit</button>
    </div>
    {children}
  </div>
);

const StepReviewSubmit = ({ data, goToStep, errors, onSubmit, loading, prevStep }) => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-900">Review & Submit</h3>
    <Section title="Personal Details" onEdit={() => goToStep(0)}>
      <p>{data.firstName} {data.middleName} {data.lastName}</p>
      <p>DOB: {data.dateOfBirth} | Gender: {data.gender} | Nationality: {data.nationality}</p>
    </Section>
    <Section title="Contact Info" onEdit={() => goToStep(1)}>
      <p>Email: {data.email} | Phone: {data.phone}</p>
      <p>{data.addressLine1}, {data.city}, {data.stateProvince} {data.postalCode}, {data.country}</p>
    </Section>
    <Section title="Identity" onEdit={() => goToStep(2)}>
      <p>{data.documentType} - {data.documentNumber}</p>
    </Section>
    <Section title="Account" onEdit={() => goToStep(3)}>
      <p>Type: {data.accountType} | Currency: {data.currency}</p>
      {data.initialDeposit && <p>Initial Deposit: ${data.initialDeposit}</p>}
    </Section>
    <Section title="Security" onEdit={() => goToStep(4)}>
      <p>Username: {data.username}</p>
      <p>Security Question: {data.securityQuestion}</p>
    </Section>
    <div className="flex items-start mt-6">
      <input
        type="checkbox"
        checked={data.termsAccepted}
        onChange={e => data.termsAccepted = e.target.checked}
        className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
      />
      <label className="ml-2 text-sm text-gray-600">
        I agree to the Terms of Service and Privacy Policy
      </label>
    </div>
    {errors.submit && <p className="text-red-500 text-sm mt-2">{errors.submit}</p>}
    <div className="flex justify-between mt-8">
      <button onClick={prevStep} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Previous</button>
      <button
        onClick={onSubmit}
        disabled={loading || !data.termsAccepted}
        className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center"
      >
        {loading ? (
          <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : null}
        {loading ? 'Submitting...' : 'Submit Registration'}
      </button>
    </div>
  </div>
);
export default StepReviewSubmit;