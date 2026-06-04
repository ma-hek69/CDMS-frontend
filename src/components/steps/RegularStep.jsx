// components/steps/RegularStep.jsx
import React from 'react';
import FormInput from '../common/FormInput';

const RegularStep = ({ 
  fields, 
  formData, 
  onChange, 
  errors 
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
      {fields?.map((field) => (
        <div
          key={field.name}
          className={field.type === 'textarea' ? 'sm:col-span-2 lg:col-span-3' : ''}
        >
          <FormInput
            {...field}
            value={formData[field.name]}
            onChange={onChange}
            error={errors[field.name]}
          />
        </div>
      ))}
    </div>
  );
};

export default RegularStep;