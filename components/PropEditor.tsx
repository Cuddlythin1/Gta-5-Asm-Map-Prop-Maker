
import React from 'react';
import type { Prop } from '../types';
import { GTA_V_PROPS } from '../constants/props';
import { TrashIcon } from './Icons';

interface PropEditorProps {
  prop: Prop;
  onPropChange: (id: number, updatedProp: Prop) => void;
  onRemove: (id: number) => void;
  index: number;
}

export const PropEditor: React.FC<PropEditorProps> = ({ prop, onPropChange, onRemove, index }) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const [field, axis] = name.split('.');
    
    if (field === 'position' || field === 'rotation') {
      const updatedVector = { ...prop[field], [axis]: value };
      onPropChange(prop.id, { ...prop, [field]: updatedVector });
    } else {
      onPropChange(prop.id, { ...prop, [name]: value });
    }
  };

  return (
    <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 transition-all hover:border-blue-500">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-blue-300">Prop #{index + 1}</h3>
        <button onClick={() => onRemove(prop.id)} className="text-gray-400 hover:text-red-500 transition-colors">
          <TrashIcon />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
            <label htmlFor={`prop-name-${prop.id}`} className="block text-sm font-medium text-gray-300 mb-1">Prop Name</label>
            <select
            id={`prop-name-${prop.id}`}
            name="name"
            value={prop.name}
            onChange={handleChange}
            className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white"
            >
            {GTA_V_PROPS.map(propName => (
                <option key={propName} value={propName}>{propName}</option>
            ))}
            </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Position (X, Y, Z)</label>
          <div className="grid grid-cols-3 gap-2">
            <input type="text" name="position.x" placeholder="X" value={prop.position.x} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
            <input type="text" name="position.y" placeholder="Y" value={prop.position.y} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
            <input type="text" name="position.z" placeholder="Z" value={prop.position.z} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Rotation (X, Y, Z)</label>
          <div className="grid grid-cols-3 gap-2">
            <input type="text" name="rotation.x" placeholder="X" value={prop.rotation.x} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
            <input type="text" name="rotation.y" placeholder="Y" value={prop.rotation.y} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
            <input type="text" name="rotation.z" placeholder="Z" value={prop.rotation.z} onChange={handleChange} className="w-full bg-gray-600 border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};
