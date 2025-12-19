import { PatientApi } from '@/types/patient';
import { patientFieldSchema } from '@/schemas/patientSchema';

/**
 * Check if patient has all required fields filled
 * Based on backend PatientBase model: full_name, phone, age are required
 */
export const isPatientValidForPrediction = (patient: PatientApi | null): boolean => {
  if (!patient) return false;

  // Check all required fields from schema
  for (const [fieldKey, config] of Object.entries(patientFieldSchema)) {
    // Skip id field
    if (fieldKey === 'id') continue;
    
    if (config.required) {
      const value = patient[fieldKey as keyof PatientApi];
      
      // Check if value is empty/null/undefined
      if (value === null || value === undefined) {
        return false;
      }
      
      // For string fields, check if empty string
      if (typeof value === 'string' && value.trim() === '') {
        return false;
      }
      
      // For number fields, check if it's a valid number (0 is valid for age, etc.)
      if (config.inputType === 'number') {
        const numValue = typeof value === 'number' ? value : Number(value);
        if (isNaN(numValue)) {
          return false;
        }
      }
    }
  }

  return true;
};

