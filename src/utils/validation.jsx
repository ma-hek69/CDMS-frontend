// utils/validation.js

export const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  
  export const validateStep = (step, formData, committeeMembers) => {
    const stepErrors = {};
    
    if (step.isCommitteeStep) {
      // Validate committee members
      committeeMembers.forEach((member, memberIndex) => {
        const requiredFields = [
          'CommitteeType', 
          'Position', 
          'MemberFirstName', 
          'LastName', 
          'Gender', 
          'Email', 
          'Phone number'
        ];
        
        requiredFields.forEach(fieldName => {
          if (!member[fieldName]) {
            stepErrors[`${memberIndex}-${fieldName}`] = `${fieldName} is required`;
          }
        });
        
        // Email validation
        if (member.Email && !validateEmail(member.Email)) {
          stepErrors[`${memberIndex}-Email`] = 'Please enter a valid email address';
        }
      });
    } else {
      // Validate regular step fields
      step.fields?.forEach(field => {
        if (field.required && !formData[field.name]) {
          stepErrors[field.name] = `${field.label} is required`;
        }
        
        if (field.type === 'email' && formData[field.name] &&
            !validateEmail(formData[field.name])) {
          stepErrors[field.name] = 'Please enter a valid email address';
        }
      });
    }
    
    return stepErrors;
  };
  
  export const clearFieldErrors = (errors, prefix) => {
    const newErrors = { ...errors };
    Object.keys(newErrors).forEach(key => {
      if (key.startsWith(`${prefix}-`)) {
        delete newErrors[key];
      }
    });
    return newErrors;
  };