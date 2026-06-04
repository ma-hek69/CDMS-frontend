// components/forms/CommitteeMemberForm.jsx
import React from 'react';
import { UserCheck, Trash2 } from 'lucide-react';
import FormInput from '../common/FormInput';

const CommitteeMemberForm = ({ 
  member, 
  index, 
  onUpdate, 
  onRemove, 
  errors, 
  canRemove 
}) => {
  const committeeFields = [
    { 
      name: 'CommitteeType', 
      label: 'Committee Type', 
      type: 'select',
      required: true,
      options: [
        { value: 'executive', label: 'Executive Committee' },
        { value: 'supervisory', label: 'Supervisory Committee' },
        { value: 'other', label: 'Other' }
      ]
    },
    { 
      name: 'Position', 
      label: 'Position', 
      type: 'select',
      required: true,
      options: [
        { value: 'president', label: 'President' },
        { value: 'vice-president', label: 'Vice President' },
        { value: 'secretary', label: 'Secretary' },
        { value: 'treasurer', label: 'Treasurer' },
        { value: 'member', label: 'Member' }
      ]
    },
    { name: 'MemberFirstName', label: 'First Name', required: true },
    { name: 'MiddleName', label: 'Middle Name' },
    { name: 'LastName', label: 'Last Name', required: true },
    { 
      name: 'Gender', 
      label: 'Gender', 
      type: 'select',
      required: true,
      options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
        { value: 'other', label: 'Other' }
      ]
    },
    { name: 'Ethnicity', label: 'Ethnicity' },
    { name: 'Email', label: 'Email', type: 'email', required: true },
    { name: 'Phone number', label: 'Phone Number', type: 'tel', required: true },
    { name: 'PAN No.', label: 'PAN Number' },
    { name: 'NID', label: 'National ID' },
    { 
      name: 'HighestEducation', 
      label: 'Highest Education', 
      type: 'select',
      options: [
        { value: 'primary', label: 'Primary' },
        { value: 'secondary', label: 'Secondary' },
        { value: 'higher-secondary', label: 'Higher Secondary' },
        { value: 'bachelors', label: 'Bachelors' },
        { value: 'masters', label: 'Masters' },
        { value: 'doctorate', label: 'Doctorate' }
      ]
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onUpdate(index, { ...member, [name]: value });
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 mb-2 bg-gray-50">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <UserCheck className="mr-2 text-blue-500" size={18} />
          Committee Member {index + 1}
        </h3>
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors"
            title="Remove member"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {committeeFields.map((field) => (
          <FormInput
            key={field.name}
            {...field}
            value={member[field.name] || ''}
            onChange={handleInputChange}
            error={errors[`${index}-${field.name}`]}
          />
        ))}
      </div>
    </div>
  );
};

export default CommitteeMemberForm;