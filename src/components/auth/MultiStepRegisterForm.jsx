import React, { useState, useCallback } from 'react';
import StepPersonalDetails from './StepPersonalDetails';
import StepContactInfo from './StepContactInfo';
import StepIdentityVerification from './StepIdentityVerification';
import StepAccountSetup from './StepAccountSetup';
import StepSecuritySetup from './StepSecuritySetup';
import StepReviewSubmit from './StepReviewSubmit';
import ProgressBar from './ProgressBar';
import { useAuth } from '../../context/AuthContext';

const STEPS = [
  'Personal Details',
  'Contact Information',
  'Identity Verification',
  'Account Setup',
  'Security Setup',
  'Review & Submit'
];

const INITIAL_DATA = {
  firstName: '',
  middleName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  nationality: '',
  email: '',
  phone: '',
  addressLine1: '',
  city: '',
  stateProvince: '',
  postalCode: '',
  country: '',
  documentType: 'passport',
  documentNumber: '',
  idDocumentFront: null,
  selfie: null,
  accountType: 'checking',
  currency: 'USD',
  initialDeposit: '',
  username: '',
  password: '',
  confirmPassword: '',
  transactionPin: '',
  securityQuestion: '',
  securityAnswer: '',
  termsAccepted: false
};

const MultiStepRegisterForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const updateFields = useCallback((fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
  }, []);

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
      setErrors({});
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setErrors({});
    }
  };

  const goToStep = (step) => {
    setCurrentStep(step);
    setErrors({});
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await register(formData);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage = ((currentStep + 1) / STEPS.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <ProgressBar steps={STEPS} currentStep={currentStep} progress={progressPercentage} />

      <div className="mt-8 bg-white rounded-2xl shadow-xl p-6 md:p-8">
        {currentStep === 0 && (
          <StepPersonalDetails
            data={formData}
            updateFields={updateFields}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {currentStep === 1 && (
          <StepContactInfo
            data={formData}
            updateFields={updateFields}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {currentStep === 2 && (
          <StepIdentityVerification
            data={formData}
            updateFields={updateFields}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {currentStep === 3 && (
          <StepAccountSetup
            data={formData}
            updateFields={updateFields}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {currentStep === 4 && (
          <StepSecuritySetup
            data={formData}
            updateFields={updateFields}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {currentStep === 5 && (
          <StepReviewSubmit
            data={formData}
            goToStep={goToStep}
            errors={errors}
            onSubmit={handleSubmit}
            loading={loading}
          />
        )}

        {/* Navigation buttons (except on Review step) */}
        {currentStep < 5 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prev}
              disabled={currentStep === 0}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={next}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepRegisterForm;