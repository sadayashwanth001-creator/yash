import { useState } from 'react';
import { ClipboardList, Save } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { MedicalRecord } from '../types';

interface MedicalFormProps {
  username: string;
  onSaved: (record: MedicalRecord) => void;
}

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function MedicalForm({ username, onSaved }: MedicalFormProps) {
  const [form, setForm] = useState({
    name: '',
    age: '',
    blood_pressure: '',
    sugar_level: '',
    blood_group: '',
    past_surgeries: '',
  });
  const [fileName, setFileName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setSaved(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const record: MedicalRecord = {
      username,
      name: form.name,
      age: parseInt(form.age) || 0,
      blood_pressure: form.blood_pressure,
      sugar_level: form.sugar_level,
      blood_group: form.blood_group,
      past_surgeries: form.past_surgeries,
      file_name: fileName || undefined,
    };

    const { data, error } = await supabase
      .from('medical_records')
      .insert([record])
      .select()
      .single();

    setSaving(false);

    if (!error && data) {
      setSaved(true);
      onSaved(data as MedicalRecord);
    } else {
      alert('Error saving record. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="bg-blue-100 p-2 rounded-lg">
          <ClipboardList size={20} className="text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800">Medical Form</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Patient Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Full name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Age</label>
            <input
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. 25"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Blood Pressure</label>
            <input
              name="blood_pressure"
              value={form.blood_pressure}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. 120/80 mmHg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Sugar Level</label>
            <input
              name="sugar_level"
              value={form.sugar_level}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. 95 mg/dL"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Blood Group</label>
            <select
              name="blood_group"
              value={form.blood_group}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Upload File</label>
            <input
              type="file"
              onChange={handleFileChange}
              className="w-full text-sm text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700 file:text-sm hover:file:bg-blue-100 cursor-pointer border border-gray-300 rounded-lg py-1.5 px-2"
            />
            {fileName && <p className="text-xs text-gray-400 mt-1">Selected: {fileName}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Past Surgeries</label>
          <textarea
            name="past_surgeries"
            value={form.past_surgeries}
            onChange={handleChange}
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            placeholder="Describe any past surgeries (or write 'None')"
            required
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-5 rounded-lg text-sm transition"
        >
          <Save size={16} />
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Record'}
        </button>

        {saved && (
          <p className="text-green-600 text-sm">Record saved successfully. QR code generated below.</p>
        )}
      </form>
    </div>
  );
}
