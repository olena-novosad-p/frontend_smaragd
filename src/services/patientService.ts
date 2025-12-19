import { apiClient } from './api';
import { PatientApi, PatientFormValues, patientApiToForm, patientFormToApi } from '@/types/patient';

/**
 * Get all patients
 */
export const getPatients = async (): Promise<PatientApi[]> => {
  const response = await apiClient.get<PatientApi[]>('/patients/');
  return response.data;
};

/**
 * Get patient by ID
 */
export const getPatient = async (id: number): Promise<PatientApi> => {
  const response = await apiClient.get<PatientApi>(`/patients/${id}`);
  return response.data;
};

/**
 * Create new patient
 */
export const createPatient = async (patient: PatientFormValues): Promise<PatientApi> => {
  const apiData = patientFormToApi(patient);
  const response = await apiClient.post<PatientApi>('/patients/', apiData);
  return response.data;
};

/**
 * Update patient
 */
export const updatePatient = async (id: number, patient: PatientFormValues): Promise<PatientApi> => {
  const apiData = patientFormToApi(patient);
  const response = await apiClient.put<PatientApi>(`/patients/${id}`, apiData);
  return response.data;
};

/**
 * Delete patient
 */
export const deletePatient = async (id: number): Promise<void> => {
  await apiClient.delete(`/patients/${id}`);
};

/**
 * Search patients by full name
 */
export const searchPatients = async (fullName: string): Promise<PatientApi[]> => {
  const response = await apiClient.get<PatientApi[]>('/patients/search', {
    params: { full_name: fullName },
  });
  return response.data;
};



