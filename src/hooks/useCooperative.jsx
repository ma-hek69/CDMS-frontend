// src/hooks/useCooperative.js
import { useState, useEffect } from 'react';
import { cooperativeApi } from '../api/cooperativeApi';

export const useCooperative = (cooperativeId) => {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch existing cooperative data on mount or when cooperativeId changes
  useEffect(() => {
    if (!cooperativeId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    cooperativeApi.fetchCooperativeData(cooperativeId)
      .then(fetchedData => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [cooperativeId]);

  // Save step mutation - now uses correct endpoint based on stepId
  const saveStepMutation = {
    mutateAsync: async ({ stepId, data: stepData }) => {
      try {
        const result = await cooperativeApi.saveStep(stepId, stepData);
        
        // Update local data state with saved step data
        setData(prev => ({ 
          ...prev, 
          ...stepData,
          // If it's committee step, update committee members specifically
          ...(stepId === 'committee' && { committeeMembers: stepData.committeeMembers })
        }));
        
        return result;
      } catch (error) {
        console.error(`Error saving ${stepId} step:`, error);
        throw error;
      }
    }
  };

  // Submit form mutation (final submission)
  const submitFormMutation = {
    mutateAsync: async (finalData) => {
      try {
        const result = await cooperativeApi.submitFinalForm(finalData);
        
        // Update local data with final submitted data
        setData(prev => ({ ...prev, ...finalData }));
        
        return result;
      } catch (error) {
        console.error('Error submitting final form:', error);
        throw error;
      }
    }
  };

  return {
    data,
    isLoading,
    error,
    saveStepMutation,
    submitFormMutation
  };
};