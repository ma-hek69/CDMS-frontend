// components/steps/StepContent.jsx
import React from 'react';
import RegularStep from './RegularStep';
import CommitteeStep from './CommitteeStep';

const StepContent = ({ 
  step, 
  formData, 
  committeeMembers, 
  onChange, 
  onMemberUpdate, 
  onAddMember, 
  onRemoveMember, 
  errors 
}) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <step.icon className="mr-2 text-blue-500" size={20} />
        {step.title}
      </h2>
      
      {step.isCommitteeStep ? (
        <CommitteeStep
          committeeMembers={committeeMembers}
          onMemberUpdate={onMemberUpdate}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
          errors={errors}
        />
      ) : (
        <RegularStep
          fields={step.fields}
          formData={formData}
          onChange={onChange}
          errors={errors}
        />
      )}
    </div>
  );
};

export default StepContent;