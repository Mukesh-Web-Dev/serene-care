export interface Medicine {
  id: string;
  name: string;
  quantity: number;
  time: string; // HH:mm format
  beforeAfterFood: 'before' | 'after';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  medicines: Medicine[];
  remindersActive: boolean;
}

export type WindowType = 'HOME' | 'ADD_PATIENT' | 'PATIENT_DETAILS' | 'INFO';
