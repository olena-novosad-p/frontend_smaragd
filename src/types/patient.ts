/**
 * API Boolean type: 0 or 1 (as used by backend)
 */
export type ApiBoolean = 0 | 1;

/**
 * Boolean mapping utilities for Yes/No ↔ 1/0 conversion
 */
export const boolUiToApi = (v: boolean): ApiBoolean => (v ? 1 : 0);
export const boolApiToUi = (v: ApiBoolean | string | number | null | undefined): boolean => {
  if (v === null || v === undefined) return false;
  if (typeof v === 'string') {
    return v === '1' || v === 'true' || v.toLowerCase() === 'yes' || v === 'так';
  }
  return Number(v) === 1;
};

/**
 * Patient API type - matches backend exactly
 * Boolean-style fields are stored as 0|1 (integers) or strings that represent Yes/No
 */
export interface PatientApi {
  id?: number;
  full_name: string;
  phone: string;
  gender: string;
  age: number;
  hemoglobin: number;
  free_segments: number;
  total_quantity: number;
  min_vol: number;
  bmi: number;
  fvc: number;
  vc_in: number;
  fev1: number;
  ppo_fev1: number;
  it_index: number;
  sos_25_75: number;
  pef: number;
  leukocytes: number;
  fev1_fvc_ratio: number;
  pi: number;
  fibrinogen: number;
  removed_ln_index: number;
  vch_pl: string;
  nch_pl: string;
  pT: string;
  pN: string;
  pM: string;
  histology_type: string;
  copd: string;
  tbc: string;
  chest_trauma: string;
  emphysema: string;
  hypertension: string;
  arrhythmia: string;
  ef: string;
  ihd: string;
  ecg_changes: string;
  neurology: string;
  diabetes: string;
  kidney_issues_creat: string;
  kidney_issues_norm: string;
  gi_disease: string;
  vascular_disorders: string;
  other_diseases: string;
  second_cancer: string;
  extension: string;
  pulmon: string;
}

/**
 * Patient Form Values - UI-friendly type
 * Boolean-style fields use boolean type
 */
export interface PatientFormValues {
  id?: number;
  full_name: string;
  phone: string;
  gender: string;
  age: number | '';
  hemoglobin: number | '';
  free_segments: number | '';
  total_quantity: number | '';
  min_vol: number | '';
  bmi: number | '';
  fvc: number | '';
  vc_in: number | '';
  fev1: number | '';
  ppo_fev1: number | '';
  it_index: number | '';
  sos_25_75: number | '';
  pef: number | '';
  leukocytes: number | '';
  fev1_fvc_ratio: number | '';
  pi: number | '';
  fibrinogen: number | '';
  removed_ln_index: number | '';
  vch_pl: string;
  nch_pl: string;
  pT: string;
  pN: string;
  pM: string;
  histology_type: string;
  copd: boolean;
  tbc: boolean;
  chest_trauma: boolean;
  emphysema: boolean;
  hypertension: boolean;
  arrhythmia: boolean;
  ef: string;
  ihd: boolean;
  ecg_changes: boolean;
  neurology: boolean;
  diabetes: boolean;
  kidney_issues_creat: boolean;
  kidney_issues_norm: boolean;
  gi_disease: boolean;
  vascular_disorders: boolean;
  other_diseases: boolean;
  second_cancer: boolean;
  extension: string;
  pulmon: string;
}

/**
 * Mapper: API → Form Values
 */
export const patientApiToForm = (api: PatientApi): PatientFormValues => {
  return {
    id: api.id,
    full_name: api.full_name || '',
    phone: api.phone || '',
    gender: api.gender || '',
    age: api.age ?? '',
    hemoglobin: api.hemoglobin ?? '',
    free_segments: api.free_segments ?? '',
    total_quantity: api.total_quantity ?? '',
    min_vol: api.min_vol ?? '',
    bmi: api.bmi ?? '',
    fvc: api.fvc ?? '',
    vc_in: api.vc_in ?? '',
    fev1: api.fev1 ?? '',
    ppo_fev1: api.ppo_fev1 ?? '',
    it_index: api.it_index ?? '',
    sos_25_75: api.sos_25_75 ?? '',
    pef: api.pef ?? '',
    leukocytes: api.leukocytes ?? '',
    fev1_fvc_ratio: api.fev1_fvc_ratio ?? '',
    pi: api.pi ?? '',
    fibrinogen: api.fibrinogen ?? '',
    removed_ln_index: api.removed_ln_index ?? '',
    vch_pl: api.vch_pl || '',
    nch_pl: api.nch_pl || '',
    pT: api.pT || '',
    pN: api.pN || '',
    pM: api.pM || '',
    histology_type: api.histology_type || '',
    copd: boolApiToUi(api.copd),
    tbc: boolApiToUi(api.tbc),
    chest_trauma: boolApiToUi(api.chest_trauma),
    emphysema: boolApiToUi(api.emphysema),
    hypertension: boolApiToUi(api.hypertension),
    arrhythmia: boolApiToUi(api.arrhythmia),
    ef: api.ef || '',
    ihd: boolApiToUi(api.ihd),
    ecg_changes: boolApiToUi(api.ecg_changes),
    neurology: boolApiToUi(api.neurology),
    diabetes: boolApiToUi(api.diabetes),
    kidney_issues_creat: boolApiToUi(api.kidney_issues_creat),
    kidney_issues_norm: boolApiToUi(api.kidney_issues_norm),
    gi_disease: boolApiToUi(api.gi_disease),
    vascular_disorders: boolApiToUi(api.vascular_disorders),
    other_diseases: boolApiToUi(api.other_diseases),
    second_cancer: boolApiToUi(api.second_cancer),
    extension: api.extension || '',
    pulmon: api.pulmon || '',
  };
};

/**
 * Mapper: Form Values → API
 */
export const patientFormToApi = (values: PatientFormValues): Omit<PatientApi, 'id'> => {
  const convertNumber = (v: number | ''): number => {
    if (v === '') return 0;
    return Number(v);
  };

  return {
    full_name: values.full_name,
    phone: values.phone,
    gender: values.gender,
    age: convertNumber(values.age),
    hemoglobin: convertNumber(values.hemoglobin),
    free_segments: convertNumber(values.free_segments),
    total_quantity: convertNumber(values.total_quantity),
    min_vol: convertNumber(values.min_vol),
    bmi: convertNumber(values.bmi),
    fvc: convertNumber(values.fvc),
    vc_in: convertNumber(values.vc_in),
    fev1: convertNumber(values.fev1),
    ppo_fev1: convertNumber(values.ppo_fev1),
    it_index: convertNumber(values.it_index),
    sos_25_75: convertNumber(values.sos_25_75),
    pef: convertNumber(values.pef),
    leukocytes: convertNumber(values.leukocytes),
    fev1_fvc_ratio: convertNumber(values.fev1_fvc_ratio),
    pi: convertNumber(values.pi),
    fibrinogen: convertNumber(values.fibrinogen),
    removed_ln_index: convertNumber(values.removed_ln_index),
    vch_pl: values.vch_pl,
    nch_pl: values.nch_pl,
    pT: values.pT,
    pN: values.pN,
    pM: values.pM,
    histology_type: values.histology_type,
    copd: String(boolUiToApi(values.copd)),
    tbc: String(boolUiToApi(values.tbc)),
    chest_trauma: String(boolUiToApi(values.chest_trauma)),
    emphysema: String(boolUiToApi(values.emphysema)),
    hypertension: String(boolUiToApi(values.hypertension)),
    arrhythmia: String(boolUiToApi(values.arrhythmia)),
    ef: values.ef,
    ihd: String(boolUiToApi(values.ihd)),
    ecg_changes: String(boolUiToApi(values.ecg_changes)),
    neurology: String(boolUiToApi(values.neurology)),
    diabetes: String(boolUiToApi(values.diabetes)),
    kidney_issues_creat: String(boolUiToApi(values.kidney_issues_creat)),
    kidney_issues_norm: String(boolUiToApi(values.kidney_issues_norm)),
    gi_disease: String(boolUiToApi(values.gi_disease)),
    vascular_disorders: String(boolUiToApi(values.vascular_disorders)),
    other_diseases: String(boolUiToApi(values.other_diseases)),
    second_cancer: String(boolUiToApi(values.second_cancer)),
    extension: values.extension,
    pulmon: values.pulmon,
  };
};


