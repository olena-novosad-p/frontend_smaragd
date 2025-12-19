import { apiClient } from './api';
import { PatientApi, patientFormToApi } from '@/types/patient';
import { PatientFormValues } from '@/types/patient';

/**
 * ML Prediction Response
 */
export interface PredictionResponse {
  prediction: number; // 0 or 1
  probability: number; // 0.0 to 1.0
  message: string; // Ukrainian label
}

/**
 * Feature Contribution for explanations
 */
export interface FeatureContribution {
  feature: string;
  value: number;
}

/**
 * ML Explanation Response
 */
export interface ExplainResponse {
  base_value: number;
  contributions: FeatureContribution[];
}

/**
 * Convert patient data to PatientBase format (without id)
 */
const toPatientBase = (patient: PatientApi | PatientFormValues): Omit<PatientApi, 'id'> => {
  if ('id' in patient && patient.id !== undefined) {
    // It's PatientApi, remove id
    const { id, ...rest } = patient as PatientApi;
    return rest;
  } else {
    // It's PatientFormValues, convert to API format and remove id
    const apiData = patientFormToApi(patient as PatientFormValues);
    const { id, ...rest } = apiData;
    return rest;
  }
};

/**
 * Predict hospitalization risk
 */
export const predictHosp = async (patient: PatientApi | PatientFormValues): Promise<PredictionResponse> => {
  const payload = toPatientBase(patient);
  const response = await apiClient.post<PredictionResponse>('/ml/hospitalization/predict', payload);
  return response.data;
};

/**
 * Explain hospitalization prediction
 */
export const explainHosp = async (patient: PatientApi | PatientFormValues): Promise<ExplainResponse> => {
  const payload = toPatientBase(patient);
  const response = await apiClient.post<ExplainResponse>('/ml/hospitalization/explain', payload);
  return response.data;
};

/**
 * Predict complications risk
 */
export const predictComp = async (patient: PatientApi | PatientFormValues): Promise<PredictionResponse> => {
  const payload = toPatientBase(patient);
  const response = await apiClient.post<PredictionResponse>('/ml/complications/predict', payload);
  return response.data;
};

/**
 * Explain complications prediction
 */
export const explainComp = async (patient: PatientApi | PatientFormValues): Promise<ExplainResponse> => {
  const payload = toPatientBase(patient);
  const response = await apiClient.post<ExplainResponse>('/ml/complications/explain', payload);
  return response.data;
};

