// src/components/CooperativeStepperForm.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useCooperative } from '../hooks/useCooperative';
import { formSteps } from '../config/formConfig';

import StepIndicator from '../components/ui/StepIndicator';
import StepContent from '../components/steps/StepContent';
import StepNavigation from '../components/ui/StepNavigation';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

import { validateStep, clearFieldErrors } from '../utils/validation';

const sanitizeData = (data) => ({
  ...data,
  FiscalYearId: data.FiscalYearId ? parseInt(data.FiscalYearId, 10) : null,
  AnyBranchOffice: Boolean(data.AnyBranchOffice),
  NumberOfBranch: data.NumberOfBranch ? parseInt(data.NumberOfBranch, 10) : 0,
  WardNo: data.WardNo ? parseInt(data.WardNo, 10) : 0,
  // Add other numeric fields that need conversion
  TotalShareAmount: data.TotalShareAmount ? parseFloat(data.TotalShareAmount) : 0,
  NumberOfTotalShare: data.NumberOfTotalShare ? parseInt(data.NumberOfTotalShare, 10) : 0,
  NoOfTotalMaleMember: data.NoOfTotalMaleMember ? parseInt(data.NoOfTotalMaleMember, 10) : 0,
  NoOfTotalFemaleMember: data.NoOfTotalFemaleMember ? parseInt(data.NoOfTotalFemaleMember, 10) : 0,
  TotalSavingAmount: data.TotalSavingAmount ? parseFloat(data.TotalSavingAmount) : 0,
  TotalLiabilities: data.TotalLiabilities ? parseFloat(data.TotalLiabilities) : 0,
  LoanInOperation: data.LoanInOperation ? parseFloat(data.LoanInOperation) : 0,
  TotalAmountOfInstitutionalAssets: data.TotalAmountOfInstitutionalAssets ? parseFloat(data.TotalAmountOfInstitutionalAssets) : 0,
});

// Helper function to format financial data for CoopStrenght API
const formatFinancialData = (formData, cooperativeId) => ({
  id: 0,
  coopAddressInfoId: 13,
  cooperativeInfoId: cooperativeId ? parseInt(cooperativeId, 10) : 8,
  totalShareAmount: formData.TotalShareAmount ? parseFloat(formData.TotalShareAmount) : 0,
  numberOfTotalShare: formData.NumberOfTotalShare ? parseInt(formData.NumberOfTotalShare, 10) : 0,
  noOfTotalMaleMember: formData.NoOfTotalMaleMember ? parseInt(formData.NoOfTotalMaleMember, 10) : 0,
  noOfTotalFemaleMember: formData.NoOfTotalFemaleMember ? parseInt(formData.NoOfTotalFemaleMember, 10) : 0,
  totalSavingAmount: formData.TotalSavingAmount ? parseFloat(formData.TotalSavingAmount) : 0,
  totalLiabilities: formData.TotalLiabilities ? parseFloat(formData.TotalLiabilities) : 0,
  loanInOperation: formData.LoanInOperation ? parseFloat(formData.LoanInOperation) : 0,
  totalAmountOfInstitudeAssets: formData.TotalAmountOfInstitutionalAssets ? parseFloat(formData.TotalAmountOfInstitutionalAssets) : 0,
  verificationStatus: true
});

// Helper function to format committee data for CommitteeDetail API
const formatCommitteeData = (committeeMembers, cooperativeId) => {
  return committeeMembers.map(member => ({
    id: 0,
    cooperativeInfoId: cooperativeId ? parseInt(cooperativeId, 10) : 8,
    committeeType: member.CommitteeType || "",
    position: member.Position || "",
    memberFirstName: member.MemberFirstName || "",
    middleName: member.MiddleName || "",
    lastName: member.LastName || "",
    gender: member.Gender || "",
    ethnicity: member.Ethnicity || "",
    email: member.Email || "",
    phoneNumber: member['Phone number'] || "",
    panNo: member['PAN No.'] || "",
    nid: member.NID || "",
    highestEducation: member.HighestEducation || "",
    verificationStatus: true
  }));
};

// Helper function to format document data for documents API
const formatDocumentData = (formData, cooperativeId) => ({
  id: 0,
  cooperativeInfoId: cooperativeId ? parseInt(cooperativeId, 10) : 8,
  // Add document-specific fields based on your form structure
  // These would be the actual document fields from your form
  documentType: formData.DocumentType || "",
  documentPath: formData.DocumentPath || "",
  documentName: formData.DocumentName || "",
  uploadedDate: new Date().toISOString(),
  verificationStatus: true
});

const CooperativeStepperForm = () => {
  const { id: cooperativeId } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [committeeMembers, setCommitteeMembers] = useState([{
    id: Date.now(),
    CommitteeType: '',
    Position: '',
    MemberFirstName: '',
    MiddleName: '',
    LastName: '',
    Gender: '',
    Ethnicity: '',
    Email: '',
    'Phone number': '',
    'PAN No.': '',
    NID: '',
    HighestEducation: ''
  }]);
  const [errors, setErrors] = useState({});

  const {
    data: existingData,
    isLoading: isLoadingData,
    saveStepMutation,
    submitFormMutation
  } = useCooperative(cooperativeId);

  // Initialize form data on load or when existingData changes
  useEffect(() => {
    if (existingData) {
      setFormData(existingData);
      if (existingData.committeeMembers && existingData.committeeMembers.length > 0) {
        setCommitteeMembers(existingData.committeeMembers);
      }
    }
  }, [existingData]);

  const handleInputChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    const inputValue = type === 'checkbox' ? checked : (files ? files[0] : value);

    setFormData(prev => ({
      ...prev,
      [name]: inputValue
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCommitteeMemberUpdate = (index, updatedMember) => {
    const updatedMembers = [...committeeMembers];
    updatedMembers[index] = updatedMember;
    setCommitteeMembers(updatedMembers);

    setErrors(prev => clearFieldErrors(prev, index));
  };

  const handleAddCommitteeMember = () => {
    setCommitteeMembers(prev => [
      ...prev,
      {
        id: Date.now(),
        CommitteeType: '',
        Position: '',
        MemberFirstName: '',
        MiddleName: '',
        LastName: '',
        Gender: '',
        Ethnicity: '',
        Email: '',
        'Phone number': '',
        'PAN No.': '',
        NID: '',
        HighestEducation: ''
      }
    ]);
  };

  const handleRemoveCommitteeMember = (index) => {
    if (committeeMembers.length > 1) {
      setCommitteeMembers(prev => prev.filter((_, i) => i !== index));
      setErrors(prev => clearFieldErrors(prev, index));
    }
  };

  const handleNext = async () => {
    const currentStepData = formSteps[currentStep];
    const stepErrors = validateStep(currentStepData, formData, committeeMembers);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    // Prepare step payload based on step type
    let stepPayload;
    
    if (currentStepData.isCommitteeStep) {
      // Format committee data for CommitteeDetail API
      stepPayload = formatCommitteeData(committeeMembers, cooperativeId);
    } else if (currentStepData.id === 'address') {
      // Special handling for address step - send only required address fields
      stepPayload = {
        cooperativeInfoId: cooperativeId ? parseInt(cooperativeId, 10) : 8,
        province: formData.Province || "",
        district: formData.District || "",
        localLevel: formData.LocalLevel || "",
        wardNo: formData.WardNo ? parseInt(formData.WardNo, 10) : 0,
        houseNo: formData.HouseNo || "",
        tole: formData.Tole || ""
      };
    } else if (currentStepData.id === 'financial') {
      // Format financial data for CoopStrenght API
      stepPayload = formatFinancialData(formData, cooperativeId);
    } else if (currentStepData.id === 'documents') {
      // Format document data for documents API
      stepPayload = formatDocumentData(formData, cooperativeId);
    } else {
      // Extract only the fields relevant to this step
      const stepFields = currentStepData.fields.reduce((acc, field) => {
        if (formData[field.name] !== undefined) {
          acc[field.name] = formData[field.name];
        }
        return acc;
      }, {});
      
      stepPayload = sanitizeData({
        ...stepFields,
        cooperativeId: cooperativeId // Include cooperative ID for all steps
      });
    }

    try {
      await saveStepMutation.mutateAsync({
        stepId: currentStepData.id,
        data: stepPayload
      });
      
      setCurrentStep(prev => Math.min(prev + 1, formSteps.length - 1));
      
      setErrors({});
      
      // Show success message
      console.log(`${currentStepData.title} data saved successfully!`);
    } catch (error) {
      console.error(`Error saving ${currentStepData.title} step:`, error);
      alert(`Error saving ${currentStepData.title} data. Please try again.`);
    }
  };

  const handlePrevious = () => {
    if (currentStep === 0) return;

    setCurrentStep(prev => Math.max(prev - 1, 0));
    setErrors({});
  };

  const handleSubmit = async () => {
    const currentStepData = formSteps[currentStep];
    const stepErrors = validateStep(currentStepData, formData, committeeMembers);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    try {
      // First save the last step
      if (currentStepData.isCommitteeStep) {
        await saveStepMutation.mutateAsync({
          stepId: currentStepData.id,
          data: formatCommitteeData(committeeMembers, cooperativeId)
        });
      } else if (currentStepData.id === 'address') {
        // Special handling for address step during submit
        await saveStepMutation.mutateAsync({
          stepId: currentStepData.id,
          data: {
            cooperativeInfoId: cooperativeId ? parseInt(cooperativeId, 10) : 0,
            province: formData.Province || "",
            district: formData.District || "",
            localLevel: formData.LocalLevel || "",
            wardNo: formData.WardNo ? parseInt(formData.WardNo, 10) : 0,
            houseNo: formData.HouseNo || "",
            tole: formData.Tole || ""
          }
        });
      } else if (currentStepData.id === 'financial') {
        await saveStepMutation.mutateAsync({
          stepId: currentStepData.id,
          data: formatFinancialData(formData, cooperativeId)
        });
      } else if (currentStepData.id === 'documents') {
        await saveStepMutation.mutateAsync({
          stepId: currentStepData.id,
          data: formatDocumentData(formData, cooperativeId)
        });
      } else {
        const stepFields = currentStepData.fields.reduce((acc, field) => {
          if (formData[field.name] !== undefined) {
            acc[field.name] = formData[field.name];
          }
          return acc;
        }, {});
        
        await saveStepMutation.mutateAsync({
          stepId: currentStepData.id,
          data: sanitizeData({
            ...stepFields,
            cooperativeId: cooperativeId
          })
        });
      }

      // Then submit the final form
      const finalData = {
        ...sanitizeData(formData),
        committeeMembers: formatCommitteeData(committeeMembers, cooperativeId),
        financialData: formatFinancialData(formData, cooperativeId),
        cooperativeId: cooperativeId
      };

      await submitFormMutation.mutateAsync(finalData);
      alert('Form submitted successfully!');
      
      // Optionally redirect or reset form here
      // window.location.href = '/cooperatives'; // or use navigate if using react-router
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    }
  };

  if (isLoadingData) {
    return <LoadingSkeleton />;
  }

  const currentStepData = formSteps[currentStep];
  const isLastStep = currentStep === formSteps.length - 1;

  return (
    <div className="max-w-6xl mx-auto p-3 sm:p-4 bg-white">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 text-center mb-1">
          Cooperative Registration Form
        </h1>
        <p className="text-gray-600 text-center mb-4 text-sm">
          Please fill out all the required information in each step
        </p>

        <StepIndicator steps={formSteps} currentStep={currentStep} />

        <StepContent
          step={currentStepData}
          formData={formData}
          committeeMembers={committeeMembers}
          onChange={handleInputChange}
          onMemberUpdate={handleCommitteeMemberUpdate}
          onAddMember={handleAddCommitteeMember}
          onRemoveMember={handleRemoveCommitteeMember}
          errors={errors}
        />

        <StepNavigation
          currentStep={currentStep}
          totalSteps={formSteps.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onSubmit={handleSubmit}
          isLastStep={isLastStep}
        />
      </div>
    </div>
  );
};

export default CooperativeStepperForm;