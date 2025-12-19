import { PatientFormValues } from '@/types/patient';

/**
 * Field input types
 */
export type FieldInputType = 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'switch';

/**
 * Field configuration for model-driven forms
 */
export interface FieldConfig {
  label: string;
  inputType: FieldInputType;
  required: boolean;
  defaultValue: any;
  placeholder?: string;
  options?: { value: string; label: string }[];
  group?: string; // For grouping fields in the form
  section?: string; // For section headers
}

/**
 * Patient field schema configuration
 * Single source of truth for patient form fields
 */
export const patientFieldSchema: Record<keyof PatientFormValues, FieldConfig> = {
  id: {
    label: 'ID',
    inputType: 'number',
    required: false,
    defaultValue: undefined,
  },
  full_name: {
    label: 'ПІБ',
    inputType: 'text',
    required: true,
    defaultValue: '',
    placeholder: 'Введіть повне ім\'я',
    section: 'Особиста інформація',
  },
  phone: {
    label: 'Телефон',
    inputType: 'text',
    required: true,
    defaultValue: '',
    placeholder: '+380 XX XXX XXXX',
    section: 'Особиста інформація',
  },
  gender: {
    label: 'Стать',
    inputType: 'select',
    required: false,
    defaultValue: '',
    options: [
      { value: 'чоловік', label: 'Чоловік' },
      { value: 'жінка', label: 'Жінка' },
    ],
    section: 'Особиста інформація',
  },
  age: {
    label: 'Вік',
    inputType: 'number',
    required: true,
    defaultValue: '',
    section: 'Основні показники',
  },
  bmi: {
    label: 'ІМТ',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Основні показники',
  },
  hemoglobin: {
    label: 'Гемоглобін',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Лабораторні показники',
  },
  free_segments: {
    label: 'Вільні сегменти',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
  total_quantity: {
    label: 'Загальна кількість',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
  min_vol: {
    label: 'хв',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
  fvc: {
    label: 'ФЖЕЛ',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  vc_in: {
    label: 'ЖЄЛ.вд',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  fev1: {
    label: 'ОФВ1',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  ppo_fev1: {
    label: 'PPO ОФВ1',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  it_index: {
    label: 'ІТ',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  sos_25_75: {
    label: 'СОС25-75',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  pef: {
    label: 'ПОС',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  leukocytes: {
    label: 'Лейкоцити',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Лабораторні показники',
  },
  fev1_fvc_ratio: {
    label: 'ОФВ1/ФЖЕЛ',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Легеневі показники',
  },
  pi: {
    label: 'ПІ',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Лабораторні показники',
  },
  fibrinogen: {
    label: 'Фібриноген',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Лабораторні показники',
  },
  removed_ln_index: {
    label: 'Індекс видалених л/в',
    inputType: 'number',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
  vch_pl: {
    label: 'вч п+л',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  nch_pl: {
    label: 'Нч п+л',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  pT: {
    label: 'pT',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  pN: {
    label: 'pN',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  pM: {
    label: 'pM',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  histology_type: {
    label: 'Тип гістології',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Онкологічні показники',
  },
  copd: {
    label: 'COPD',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  tbc: {
    label: 'TBC',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  chest_trauma: {
    label: 'Травма грудної клітки',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  emphysema: {
    label: 'Емфізема, булли і т.д.',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  hypertension: {
    label: 'Гіпертонія',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  arrhythmia: {
    label: 'Аритмія',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  ef: {
    label: 'ФВ',
    inputType: 'select',
    required: false,
    defaultValue: '',
    options: [
      { value: 'ФВ<45', label: 'ФВ<45' },
      { value: 'ФВ45-55', label: 'ФВ45-55' },
      { value: 'ФВ>55', label: 'ФВ>55' },
    ],
    section: 'Серцеві показники',
  },
  ihd: {
    label: 'ІХС значима',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  ecg_changes: {
    label: 'ЕКГ без клініки',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Серцеві показники',
  },
  neurology: {
    label: 'Неврологія',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  diabetes: {
    label: 'Діабет',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  kidney_issues_creat: {
    label: 'Проблеми з нирками з креатиніном',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  kidney_issues_norm: {
    label: 'Проблеми з нирками без порушень лабораторних показників',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  gi_disease: {
    label: 'ШКТ захворювання',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  vascular_disorders: {
    label: 'Судинні порушення',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  other_diseases: {
    label: 'Інші хвороби',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Супутні захворювання',
  },
  second_cancer: {
    label: 'Другий рак',
    inputType: 'switch',
    required: false,
    defaultValue: false,
    section: 'Онкологічні показники',
  },
  extension: {
    label: 'Розширення - резекція перикарда, ребер, діафрагми, страв',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
  pulmon: {
    label: 'Пульмон',
    inputType: 'text',
    required: false,
    defaultValue: '',
    section: 'Хірургічні дані',
  },
};

/**
 * Get default form values based on schema
 */
export const getDefaultPatientFormValues = (): PatientFormValues => {
  const defaults: Partial<PatientFormValues> = {};
  Object.entries(patientFieldSchema).forEach(([key, config]) => {
    defaults[key as keyof PatientFormValues] = config.defaultValue;
  });
  return defaults as PatientFormValues;
};

/**
 * Get fields grouped by section
 */
export const getFieldsBySection = (): Record<string, Array<keyof PatientFormValues>> => {
  const sections: Record<string, Array<keyof PatientFormValues>> = {};
  Object.entries(patientFieldSchema).forEach(([key, config]) => {
    const section = config.section || 'Інше';
    if (!sections[section]) {
      sections[section] = [];
    }
    sections[section].push(key as keyof PatientFormValues);
  });
  return sections;
};


