import { Patient } from '../types';

const STORAGE_KEY = 'serene_care_patients';

export const savePatients = (patients: Patient[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
};

export const loadPatients = (): Patient[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse patients data', e);
    return [];
  }
};
