// components/steps/CommitteeStep.jsx
import React from 'react';
import { Plus } from 'lucide-react';
import CommitteeMemberForm from '../forms/CommitteeMemberForm';

const CommitteeStep = ({ 
  committeeMembers, 
  onMemberUpdate, 
  onAddMember, 
  onRemoveMember, 
  errors 
}) => {
  return (
    <div>
      {committeeMembers.map((member, index) => (
        <CommitteeMemberForm
          key={member.id || index}
          member={member}
          index={index}
          onUpdate={onMemberUpdate}
          onRemove={onRemoveMember}
          errors={errors}
          canRemove={committeeMembers.length > 1}
        />
      ))}
      
      <button
        type="button"
        onClick={onAddMember}
        className="flex items-center px-4 py-2 text-sm bg-[#022B69] text-white rounded-md font-medium hover:bg-[#022B69] transition-all duration-200 shadow-sm hover:shadow-md mb-4"
      >
        <Plus size={16} className="mr-2" />
        Add Committee Member
      </button>
    </div>
  );
};

export default CommitteeStep;