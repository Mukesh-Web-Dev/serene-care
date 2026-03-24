import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Info, 
  ChevronLeft, 
  Bell, 
  BellOff, 
  CheckCircle2, 
  X, 
  Clock,
  User,
  Pill,
  Calendar,
  HelpCircle,
  Save,
  Edit
} from 'lucide-react';
import { Patient, Medicine, WindowType } from './types';
import { loadPatients, savePatients } from './lib/storage';
import ThreeBackground from './components/ThreeBackground';

// --- Components ---

const Window1 = ({ 
  patients, 
  onDelete, 
  onSelect, 
  onEdit,
  onAddClick, 
  onInfoClick 
}: { 
  patients: Patient[], 
  onDelete: (id: string) => void, 
  onSelect: (p: Patient) => void,
  onEdit: (p: Patient) => void,
  onAddClick: () => void,
  onInfoClick: () => void
}) => {
  const [search, setSearch] = useState('');
  
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <header className="px-6 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-5xl font-black text-gradient tracking-tighter">Serene Care</h1>
          <p className="text-on-surface-variant text-sm font-bold uppercase tracking-[0.2em] opacity-60">Clinical Patient Dashboard</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <input 
              type="text"
              placeholder="Search patients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-low border-none focus:ring-2 focus:ring-secondary/50 transition-all text-sm"
            />
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
          </div>
          <button 
            onClick={onInfoClick}
            className="p-2.5 rounded-full bg-surface-container-low text-primary hover:bg-surface-container-high transition-all hover:rotate-12"
          >
            <HelpCircle size={20} />
          </button>
          <button 
            onClick={onAddClick}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full primary-gradient text-white font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={18} /> Add Patient
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-24 no-scrollbar">
        {filteredPatients.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center opacity-30">
            <User size={64} strokeWidth={1} className="mb-4" />
            <p className="text-xl font-bold">No patients found</p>
            <p className="text-sm">Try a different search or add a new patient</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPatients.map(patient => (
              <motion.div 
                key={patient.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 flex flex-col justify-between cursor-pointer hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden"
                onClick={() => onSelect(patient)}
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(patient);
                    }}
                    className="p-2 bg-secondary/10 text-secondary rounded-full hover:bg-secondary hover:text-white transition-all"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(patient.id);
                    }}
                    className="p-2 bg-error/10 text-error rounded-full hover:bg-error hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                    <User size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-on-surface leading-tight">{patient.name}</h3>
                    <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">{patient.age} Years Old</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${patient.remindersActive ? 'bg-accent/10 text-accent' : 'bg-on-surface-variant/10 text-on-surface-variant'}`}>
                      {patient.remindersActive ? <Bell size={14} /> : <BellOff size={14} />}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
                      {patient.remindersActive ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <div className="flex -space-x-2">
                    {patient.medicines.slice(0, 3).map((m, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-surface-container-high border-2 border-surface-container-lowest flex items-center justify-center">
                        <Pill size={10} className="text-secondary" />
                      </div>
                    ))}
                    {patient.medicines.length > 3 && (
                      <div className="w-6 h-6 rounded-full bg-secondary text-white border-2 border-surface-container-lowest flex items-center justify-center text-[8px] font-bold">
                        +{patient.medicines.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <button 
        onClick={onAddClick}
        className="sm:hidden fixed bottom-8 right-8 w-16 h-16 rounded-full primary-gradient text-white shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-10"
      >
        <Plus size={32} />
      </button>
    </div>
  );
};

const Window2 = ({ 
  onCancel, 
  onSubmit,
  initialData,
  isEdit = false
}: { 
  onCancel: () => void, 
  onSubmit: (p: Omit<Patient, 'id'>) => void,
  initialData?: Patient,
  isEdit?: boolean
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [age, setAge] = useState(initialData?.age?.toString() || '');
  
  // Hierarchical structure for the form
  const [medicines, setMedicines] = useState<{
    name: string;
    schedules: {
      id?: string;
      time: string;
      beforeAfterFood: 'before' | 'after';
      quantity: number;
    }[];
  }[]>(() => {
    if (initialData?.medicines && initialData.medicines.length > 0) {
      // Group by name
      const groups: Record<string, any[]> = {};
      initialData.medicines.forEach(m => {
        if (!groups[m.name]) groups[m.name] = [];
        groups[m.name].push({ id: m.id, time: m.time, beforeAfterFood: m.beforeAfterFood, quantity: m.quantity });
      });
      return Object.entries(groups).map(([name, schedules]) => ({ name, schedules }));
    }
    return [{ name: '', schedules: [{ time: '08:00', beforeAfterFood: 'before', quantity: 1 }] }];
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', schedules: [{ time: '08:00', beforeAfterFood: 'before', quantity: 1 }] }]);
  };

  const removeMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const updateMedicineName = (index: number, name: string) => {
    const newMeds = [...medicines];
    newMeds[index].name = name;
    setMedicines(newMeds);
  };

  const addSchedule = (medIndex: number) => {
    const newMeds = [...medicines];
    newMeds[medIndex].schedules.push({ time: '08:00', beforeAfterFood: 'before', quantity: 1 });
    setMedicines(newMeds);
  };

  const updateSchedule = (medIndex: number, schedIndex: number, field: string, value: any) => {
    const newMeds = [...medicines];
    newMeds[medIndex].schedules[schedIndex] = { ...newMeds[medIndex].schedules[schedIndex], [field]: value };
    setMedicines(newMeds);
  };

  const removeSchedule = (medIndex: number, schedIndex: number) => {
    const newMeds = [...medicines];
    newMeds[medIndex].schedules = newMeds[medIndex].schedules.filter((_, i) => i !== schedIndex);
    if (newMeds[medIndex].schedules.length === 0) {
      removeMedicine(medIndex);
    } else {
      setMedicines(newMeds);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age) return;
    
    // Flatten hierarchical structure back to Medicine[]
    const flattenedMedicines: Medicine[] = [];
    medicines.forEach(med => {
      med.schedules.forEach(sched => {
        flattenedMedicines.push({
          id: sched.id || Math.random().toString(36).substr(2, 9),
          name: med.name,
          time: sched.time,
          beforeAfterFood: sched.beforeAfterFood,
          quantity: sched.quantity
        });
      });
    });

    setShowSuccess(true);
    setTimeout(() => {
      onSubmit({
        name,
        age: parseInt(age),
        medicines: flattenedMedicines,
        remindersActive: initialData?.remindersActive ?? true
      });
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-surface">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-secondary flex flex-col items-center"
        >
          <CheckCircle2 size={120} strokeWidth={1} />
          <h2 className="text-4xl font-black mt-6 tracking-tighter">{isEdit ? 'Patient Updated!' : 'Patient Added!'}</h2>
          <p className="text-on-surface-variant font-medium">Redirecting to dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="px-6 py-8 flex items-center justify-between border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-3xl font-black tracking-tighter">{isEdit ? 'Edit Patient' : 'New Patient'}</h1>
        </div>
        <div className="hidden sm:flex gap-3">
          <button 
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 rounded-full bg-surface-container-high font-bold text-on-surface hover:bg-surface-container-highest transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="px-8 py-2.5 rounded-full primary-gradient text-white font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            {isEdit ? 'Update' : 'Save Patient'}
          </button>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-8 no-scrollbar">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <section className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-secondary rounded-full"></div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest">Basic Information</h3>
              </div>
              <div className="space-y-4">
                <div className="glass-dark p-6 rounded-3xl space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant mb-1 uppercase tracking-widest">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full p-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-secondary transition-all font-bold"
                      placeholder="Enter patient name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-on-surface-variant mb-1 uppercase tracking-widest">Age (Years)</label>
                    <input 
                      required
                      type="number" 
                      value={age}
                      onChange={e => setAge(e.target.value)}
                      className="w-full p-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-secondary transition-all font-bold"
                      placeholder="Enter age"
                    />
                  </div>
                </div>
              </div>
            </section>
            
            <div className="hidden lg:block p-8 rounded-4xl bg-secondary/5 border border-secondary/10">
              <h4 className="text-lg font-black text-secondary mb-2">Pro Tip</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                You can add multiple schedules for the same medicine. This helps in tracking morning, afternoon, and night doses separately.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-secondary rounded-full"></div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest">Medication & Dosage</h3>
              </div>
              <button 
                type="button"
                onClick={addMedicine}
                className="flex items-center gap-2 text-xs font-black text-secondary bg-secondary/10 px-4 py-2 rounded-full hover:bg-secondary hover:text-white transition-all"
              >
                <Plus size={16} /> Add Medicine
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {medicines.map((med, medIdx) => (
                <motion.div 
                  key={medIdx} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-4xl bg-surface-container-lowest shadow-sm space-y-6 border border-outline-variant/10 relative group"
                >
                  <button 
                    type="button"
                    onClick={() => removeMedicine(medIdx)}
                    className="absolute top-4 right-4 p-2 text-error hover:bg-error/10 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-primary mb-1 uppercase tracking-widest">Medicine Name</label>
                      <input 
                        required
                        type="text" 
                        value={med.name}
                        onChange={e => updateMedicineName(medIdx, e.target.value)}
                        className="w-full p-3 rounded-2xl bg-surface-container-low border-none text-base font-black"
                        placeholder="e.g. Paracetamol"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Schedules</label>
                        <button 
                          type="button"
                          onClick={() => addSchedule(medIdx)}
                          className="text-[10px] font-black text-secondary flex items-center gap-1 hover:underline"
                        >
                          <Plus size={12} /> Add Dose
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {med.schedules.map((sched, schedIdx) => (
                          <div key={schedIdx} className="p-4 rounded-3xl bg-surface-container-low/30 space-y-3 relative group/sched border border-transparent hover:border-secondary/20 transition-all">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[9px] font-black text-on-surface-variant mb-1 uppercase">Time</label>
                                <input 
                                  type="time" 
                                  value={sched.time}
                                  onChange={e => updateSchedule(medIdx, schedIdx, 'time', e.target.value)}
                                  className="w-full p-2 rounded-xl bg-surface-container-lowest border-none text-xs font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-black text-on-surface-variant mb-1 uppercase">Qty</label>
                                <input 
                                  type="number" 
                                  value={sched.quantity}
                                  onChange={e => updateSchedule(medIdx, schedIdx, 'quantity', parseInt(e.target.value))}
                                  className="w-full p-2 rounded-xl bg-surface-container-lowest border-none text-xs font-bold"
                                />
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input 
                                  type="checkbox"
                                  checked={sched.beforeAfterFood === 'after'}
                                  onChange={e => updateSchedule(medIdx, schedIdx, 'beforeAfterFood', e.target.checked ? 'after' : 'before')}
                                  className="rounded-lg text-secondary focus:ring-secondary w-4 h-4"
                                />
                                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tight">After Food</span>
                              </label>
                              {med.schedules.length > 1 && (
                                <button 
                                  type="button"
                                  onClick={() => removeSchedule(medIdx, schedIdx)}
                                  className="text-error opacity-0 group-hover/sched:opacity-100 transition-opacity"
                                >
                                  <X size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 sm:hidden flex gap-4">
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 p-4 rounded-2xl bg-surface-container-high font-bold text-on-surface"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="flex-1 p-4 rounded-2xl primary-gradient text-white font-bold shadow-lg"
          >
            {isEdit ? 'Update' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

const Window3 = ({ 
  patient, 
  onClose, 
  onUpdate,
  onAddMedicine
}: { 
  patient: Patient, 
  onClose: () => void, 
  onUpdate: (p: Patient) => void,
  onAddMedicine: () => void
}) => {
  const [remindersActive, setRemindersActive] = useState(patient.remindersActive);

  const handleSave = () => {
    onUpdate({ ...patient, remindersActive });
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="px-6 py-8 flex items-center justify-between border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-3xl font-black tracking-tighter">Patient Profile</h1>
        </div>
        <button 
          onClick={handleSave}
          className="hidden sm:flex items-center gap-2 px-8 py-2.5 rounded-full primary-gradient text-white font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Save size={20} /> Save Changes
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-8 no-scrollbar">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="glass p-8 rounded-[2.5rem] shadow-sm border border-outline-variant/10">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-3xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <User size={48} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-on-surface tracking-tighter">{patient.name}</h2>
                  <p className="text-on-surface-variant font-bold uppercase tracking-widest text-xs">{patient.age} Years Old • Patient ID: {patient.id.slice(0, 5)}</p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-3xl border border-outline-variant/5">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-2xl ${remindersActive ? 'bg-accent/10 text-accent' : 'bg-error/10 text-error'}`}>
                      <Bell size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Notifications</p>
                      <p className="font-bold text-sm">{remindersActive ? 'Active' : 'Paused'}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={remindersActive}
                      onChange={e => setRemindersActive(e.target.checked)}
                    />
                    <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-primary text-white space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="text-secondary" size={20} />
                <h4 className="text-lg font-black tracking-tight">Next Dose</h4>
              </div>
              <p className="text-sm opacity-80 leading-relaxed">
                The next scheduled medication is <span className="font-black underline">Aspirin</span> at <span className="font-black">08:00 PM</span>. Please ensure the patient is ready.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center px-2">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-secondary rounded-full"></div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest">Medication Schedule</h3>
              </div>
              <button 
                onClick={onAddMedicine}
                className="flex items-center gap-2 text-xs font-black text-secondary bg-secondary/10 px-4 py-2 rounded-full hover:bg-secondary hover:text-white transition-all"
              >
                <Plus size={16} /> Update Meds
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(
                patient.medicines.reduce((acc, med) => {
                  if (!acc[med.name]) acc[med.name] = [];
                  acc[med.name].push(med);
                  return acc;
                }, {} as Record<string, Medicine[]>)
              ).map(([name, meds]) => (
                <div key={name} className="p-6 rounded-[2.5rem] border border-outline-variant/20 bg-surface-container-lowest shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                      <Pill size={20} />
                    </div>
                    <h4 className="text-xl font-black text-on-surface tracking-tight">{name}</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {meds.sort((a, b) => a.time.localeCompare(b.time)).map(med => (
                      <div key={med.id} className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low/50 border border-outline-variant/5">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-[9px] font-black text-on-surface-variant uppercase">Time</p>
                            <p className="text-sm font-black">{med.time}</p>
                          </div>
                          <div className="w-px h-8 bg-outline-variant/20"></div>
                          <div>
                            <p className="text-[9px] font-black text-on-surface-variant uppercase">Dose</p>
                            <p className="text-sm font-bold">x{med.quantity}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${med.beforeAfterFood === 'before' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                          {med.beforeAfterFood} Food
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="sm:hidden w-full mt-10 p-4 rounded-2xl primary-gradient text-white font-bold shadow-lg flex items-center justify-center gap-2"
        >
          <Save size={20} /> Save & Close
        </button>
      </div>
    </div>
  );
};

const Window4 = ({ onClose }: { onClose: () => void }) => (
  <div className="flex flex-col h-full bg-surface">
    <header className="px-6 py-8 flex items-center gap-4">
      <button onClick={onClose} className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
        <ChevronLeft size={24} />
      </button>
      <h1 className="text-2xl font-extrabold">App Guide</h1>
    </header>

    <div className="flex-1 overflow-y-auto px-6 pb-8 no-scrollbar">
      <div className="space-y-8">
        <section>
          <h2 className="text-3xl font-extrabold mb-4 leading-tight">Navigating Your <br/><span className="text-primary">Clinical Sanctuary</span></h2>
          <p className="text-on-surface-variant leading-relaxed">Serene Care is designed to remove the complexity from healthcare management. Follow this simple guide to master the tools of your caregiving journey.</p>
        </section>

        <div className="grid grid-cols-1 gap-4">
          {[
            { step: '01', title: 'Add Patient', desc: 'Create a profile for your patient including their essential medical history.', color: 'bg-primary/10 text-primary' },
            { step: '02', title: 'Add Medications', desc: 'Catalog prescriptions with dosage, frequency, and visual identifiers.', color: 'bg-secondary/10 text-secondary' },
            { step: '03', title: 'Set Reminders', desc: 'Establish a schedule for doses to ensure zero missed medications.', color: 'bg-primary/10 text-primary' },
            { step: '04', title: 'Get Notified', desc: 'Receive gentle alerts and verify dose completion in real-time.', color: 'bg-surface-container-highest text-on-surface' }
          ].map(item => (
            <div key={item.step} className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex flex-col gap-2">
              <span className={`text-2xl font-bold ${item.color.split(' ')[1]}`}>{item.step}</span>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-on-surface-variant text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="bg-primary-container p-8 rounded-[2rem] text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Still need help?</h3>
          <p className="mb-6 opacity-90 text-sm">Our clinical support team is available 24/7 to assist with app setup.</p>
          <button className="bg-white text-primary px-8 py-3 rounded-full font-bold shadow-lg shadow-black/10">
            Contact Support
          </button>
        </section>
      </div>
    </div>
  </div>
);

// --- Reminder Alert Overlay ---

const ReminderAlert = ({ 
  patientName, 
  medicine, 
  onStop, 
  onSnooze 
}: { 
  patientName: string, 
  medicine: Medicine, 
  onStop: () => void, 
  onSnooze: () => void 
}) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-on-surface/40 backdrop-blur-sm"
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="bg-surface-container-lowest w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden"
    >
      <div className="primary-gradient p-8 text-white text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Bell size={40} />
        </div>
        <h2 className="text-2xl font-extrabold mb-1">Medicine Time!</h2>
        <p className="text-white/80 font-medium">For {patientName}</p>
      </div>
      
      <div className="p-8 space-y-6">
        <div className="bg-surface-container-low p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Pill size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold">{medicine.name}</h3>
            <p className="text-sm text-on-surface-variant">Take {medicine.quantity} tablet(s) • {medicine.beforeAfterFood} food</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onStop}
            className="w-full p-4 rounded-2xl primary-gradient text-white font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            I've Taken It
          </button>
          <button 
            onClick={onSnooze}
            className="w-full p-4 rounded-2xl bg-surface-container-high font-bold text-on-surface hover:bg-surface-container-highest transition-colors"
          >
            Snooze (5 mins)
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [currentWindow, setCurrentWindow] = useState<WindowType>('HOME');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [activeReminder, setActiveReminder] = useState<{ patient: Patient, medicine: Medicine } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastTriggeredRef = useRef<Record<string, string>>({}); // patientId_medId -> lastHHmm

  // Load data
  useEffect(() => {
    setPatients(loadPatients());
    
    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }

    // Request Notification Permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Save data
  useEffect(() => {
    savePatients(patients);
  }, [patients]);

  // Reminder Engine
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentHHmm = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      patients.forEach(patient => {
        if (!patient.remindersActive) return;

        patient.medicines.forEach(med => {
          const key = `${patient.id}_${med.id}`;
          
          // Trigger if time matches and we haven't triggered for this minute yet
          if (med.time === currentHHmm && lastTriggeredRef.current[key] !== currentHHmm) {
            triggerReminder(patient, med);
            lastTriggeredRef.current[key] = currentHHmm;
          }
        });
      });
    };

    const interval = setInterval(checkReminders, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, [patients]);

  const triggerReminder = (patient: Patient, medicine: Medicine) => {
    setActiveReminder({ patient, medicine });
    
    // Play sound
    if (!audioRef.current) {
      audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audioRef.current.loop = true;
    }
    audioRef.current.play().catch(e => console.log('Audio play failed', e));

    // Browser Notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Medicine Reminder: ${patient.name}`, {
        body: `Take ${medicine.quantity}x ${medicine.name} (${medicine.beforeAfterFood} food)`,
        icon: 'https://picsum.photos/seed/serene/192/192'
      });
    }
  };

  const stopReminder = () => {
    setActiveReminder(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const snoozeReminder = () => {
    if (!activeReminder) return;
    
    const { patient, medicine } = activeReminder;
    stopReminder();

    // Simple snooze: trigger again in 5 mins
    setTimeout(() => {
      triggerReminder(patient, medicine);
    }, 5 * 60 * 1000);
  };

  const handleAddPatient = (newPatient: Omit<Patient, 'id'>) => {
    if (selectedPatient) {
      // Update existing
      handleUpdatePatient({ ...newPatient, id: selectedPatient.id } as Patient);
    } else {
      // Add new
      const patientWithId = { ...newPatient, id: Math.random().toString(36).substr(2, 9) };
      setPatients([...patients, patientWithId]);
    }
    setCurrentWindow('HOME');
    setSelectedPatient(null);
  };

  const handleDeletePatient = (id: string) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  const handleUpdatePatient = (updatedPatient: Patient) => {
    setPatients(patients.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  return (
    <div className="min-h-screen bg-surface relative overflow-x-hidden flex flex-col">
      <ThreeBackground />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        <div className="h-full glass rounded-4xl overflow-hidden shadow-2xl flex flex-col relative">
          <AnimatePresence mode="wait">
            {currentWindow === 'HOME' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="h-full"
              >
                <Window1 
                  patients={patients} 
                  onDelete={handleDeletePatient}
                  onSelect={(p) => { setSelectedPatient(p); setCurrentWindow('PATIENT_DETAILS'); }}
                  onEdit={(p) => { setSelectedPatient(p); setCurrentWindow('ADD_PATIENT'); }}
                  onAddClick={() => { setSelectedPatient(null); setCurrentWindow('ADD_PATIENT'); }}
                  onInfoClick={() => setCurrentWindow('INFO')}
                />
              </motion.div>
            )}

            {currentWindow === 'ADD_PATIENT' && (
              <motion.div 
                key="add"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="h-full"
              >
                <Window2 
                  onCancel={() => { setCurrentWindow('HOME'); setSelectedPatient(null); }}
                  onSubmit={handleAddPatient}
                  initialData={selectedPatient || undefined}
                  isEdit={!!selectedPatient}
                />
              </motion.div>
            )}

            {currentWindow === 'PATIENT_DETAILS' && selectedPatient && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="h-full"
              >
                <Window3 
                  patient={selectedPatient}
                  onClose={() => { setCurrentWindow('HOME'); setSelectedPatient(null); }}
                  onUpdate={handleUpdatePatient}
                  onAddMedicine={() => setCurrentWindow('ADD_PATIENT')}
                />
              </motion.div>
            )}

            {currentWindow === 'INFO' && (
              <motion.div 
                key="info"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="h-full"
              >
                <Window4 onClose={() => setCurrentWindow('HOME')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {activeReminder && (
          <ReminderAlert 
            patientName={activeReminder.patient.name}
            medicine={activeReminder.medicine}
            onStop={stopReminder}
            onSnooze={snoozeReminder}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
