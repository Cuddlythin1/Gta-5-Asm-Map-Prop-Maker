
import React, { useState, useCallback } from 'react';
import { PropEditor } from './components/PropEditor';
import { ScriptOutput } from './components/ScriptOutput';
import { AddIcon, GenerateIcon } from './components/Icons';
import type { Prop, Vector3 } from './types';
import { GTA_V_PROPS } from './constants/props';

const App: React.FC = () => {
  const [loadingMessage, setLoadingMessage] = useState('~r~Loading ~w~Custom Map~b~');
  const [loadedMessage, setLoadedMessage] = useState('Custom Map ~g~Loaded! ~b~Enjoy!');
  const [teleportCoords, setTeleportCoords] = useState<Vector3>({ x: '1300.0000', y: '3665.0000', z: '33.0000' });
  const [propsList, setPropsList] = useState<Prop[]>([
    { id: Date.now(), name: 'prop_lev_des_barge_02', position: { x: '1300.0000', y: '3681.0000', z: '33.0000' }, rotation: { x: '13.0000', y: '180.0000', z: '0.0000' } },
    { id: Date.now() + 1, name: 'prop_lev_des_barge_02', position: { x: '1300.0000', y: '3716.0000', z: '37.0000' }, rotation: { x: '0.0000', y: '0.0000', z: '0.0000' } },
  ]);
  const [generatedScript, setGeneratedScript] = useState('');

  const handleAddProp = () => {
    const newProp: Prop = {
      id: Date.now(),
      name: GTA_V_PROPS[0],
      position: { x: '0.0', y: '0.0', z: '0.0' },
      rotation: { x: '0.0', y: '0.0', z: '0.0' },
    };
    setPropsList(prev => [...prev, newProp]);
  };

  const handleRemoveProp = (id: number) => {
    setPropsList(prev => prev.filter(prop => prop.id !== id));
  };

  const handlePropChange = (id: number, updatedProp: Prop) => {
    setPropsList(prev => prev.map(prop => (prop.id === id ? updatedProp : prop)));
  };
  
  const handleTeleportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTeleportCoords(prev => ({...prev, [name]: value}));
  };

  const generateScript = useCallback(() => {
    const header = `Function 0 2 0
CallNative "NETWORK_SET_SCRIPT_IS_SAFE_FOR_NETWORK_GAME" 0 0
Call @Main_
Return 0 0

:Main_
Function 0 2 0
PushString "${loadingMessage}"
Call @PrintText_
`;

    const propsSection = propsList.map(prop => `
PushString "${prop.name}"
fPush ${prop.position.x || '0.0'}
fPush ${prop.position.y || '0.0'}
fPush ${prop.position.z || '0.0'}
fPush ${prop.rotation.x || '0.0'}
fPush ${prop.rotation.y || '0.0'}
fPush ${prop.rotation.z || '0.0'}
Call @SpawnObject_`).join('\n');

    const footer = `
PushS 500
CallNative "WAIT" 1 0
fPush ${teleportCoords.x || '0.0'}
fPush ${teleportCoords.y || '0.0'}
fPush ${teleportCoords.z || '0.0'}
Call @Teleport_
PushString "${loadedMessage}"
Call @PrintText_

:Loop_
push_0
CallNative "WAIT" 1 0
Jump @Loop_
Return 0 0

:SpawnObject_
Function 7 9 0
getF1 0
GetHash
CallNative "REQUEST_MODEL" 1 0
:SpawnObjectCheckModel_
push_0
CallNative "WAIT" 1 0
getF1 0
GetHash
CallNative "HAS_MODEL_LOADED" 1 1
JumpFalse @SpawnObjectCheckModel_
getF1 0
GetHash
getF1 1
getF1 2
getF1 3
push_1
push_1
push_0
CallNative "CREATE_OBJECT_NO_OFFSET" 7 1
Dup2
CallNative "OBJ_TO_NET" 1 1
push_1
CallNative "SET_NETWORK_ID_EXISTS_ON_ALL_MACHINES" 2 0
getF1 4
getF1 5
getF1 6
push_2
push_1
CallNative "SET_ENTITY_ROTATION" 6 0
push_1
CallNative "FREEZE_ENTITY_POSITION" 2 0
Return 7 0

:PrintText_
Function 1 3 0
PushString "STRING"
CallNative "UNK_574EE85C" 1 0
getF1 0
CallNative "UNK_27A244D8" 1 0
push_0
push_1
CallNative "UNK_08F7AF78" 2 1
Drop
Return 1 0

:Teleport_
Function 3 5 0
CallNative "PLAYER_PED_ID" 0 1
CallNative "IS_PED_SITTING_IN_ANY_VEHICLE" 1 1
JumpFalse @TeleportNonVehicle_
CallNative "PLAYER_PED_ID" 0 1
CallNative "GET_VEHICLE_PED_IS_USING" 1 1
getF1 0
getF1 1
getF1 2
push_1
push_0
push_0
push_1
CallNative "SET_ENTITY_COORDS" 8 0
Jump @EndTeleport_
:TeleportNonVehicle_
CallNative "PLAYER_PED_ID" 0 1
getF1 0
getF1 1
getF1 2
push_1
push_0
push_0
push_1
CallNative "SET_ENTITY_COORDS" 8 0
:EndTeleport_
Return 3 0
`;
    setGeneratedScript(header + propsSection + footer);
    
    // Scroll to the output section
    setTimeout(() => {
        document.getElementById('script-output')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

  }, [loadingMessage, loadedMessage, teleportCoords, propsList]);
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">GTA V ASM Map Editor</h1>
          <p className="text-gray-400 mt-2">Create your custom prop maps for console scripts with ease.</p>
        </header>

        <main className="space-y-12">
          {/* Global Settings */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">Global Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="loadingMessage" className="block text-sm font-medium text-gray-300 mb-1">Loading Message</label>
                <input type="text" id="loadingMessage" value={loadingMessage} onChange={e => setLoadingMessage(e.target.value)} className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
              </div>
              <div>
                <label htmlFor="loadedMessage" className="block text-sm font-medium text-gray-300 mb-1">Loaded Message</label>
                <input type="text" id="loadedMessage" value={loadedMessage} onChange={e => setLoadedMessage(e.target.value)} className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-1">Teleport Coordinates (on load)</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input type="text" name="x" placeholder="X" value={teleportCoords.x} onChange={handleTeleportChange} className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                  <input type="text" name="y" placeholder="Y" value={teleportCoords.y} onChange={handleTeleportChange} className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                  <input type="text" name="z" placeholder="Z" value={teleportCoords.z} onChange={handleTeleportChange} className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Props List */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
              <h2 className="text-2xl font-semibold">Props</h2>
              <button onClick={handleAddProp} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200">
                <AddIcon />
                Add Prop
              </button>
            </div>
            <div className="space-y-4">
              {propsList.map((prop, index) => (
                <PropEditor
                  key={prop.id}
                  prop={prop}
                  onPropChange={handlePropChange}
                  onRemove={handleRemoveProp}
                  index={index}
                />
              ))}
              {propsList.length === 0 && <p className="text-center text-gray-400 py-4">No props added yet. Click "Add Prop" to start building your map!</p>}
            </div>
          </div>

          {/* Actions and Output */}
          <div id="script-output" className="pt-4">
            {generatedScript && (
              <ScriptOutput script={generatedScript} />
            )}
          </div>
        </main>

        {/* Sticky Footer for Generate Button */}
        <footer className="sticky bottom-0 z-10 p-4 -mx-4 -mb-4 sm:-mx-6 sm:-mb-6 lg:-mx-8 lg:-mb-8 mt-12 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700">
            <div className="max-w-7xl mx-auto flex justify-center">
                 <button onClick={generateScript} className="w-full md:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg text-lg transition-all transform hover:scale-105">
                    <GenerateIcon />
                    Generate Script
                </button>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
