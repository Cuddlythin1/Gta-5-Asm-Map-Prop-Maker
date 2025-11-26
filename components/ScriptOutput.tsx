
import React, { useState, useCallback } from 'react';
import { CopyIcon } from './Icons';

interface ScriptOutputProps {
  script: string;
}

export const ScriptOutput: React.FC<ScriptOutputProps> = ({ script }) => {
  const [copyText, setCopyText] = useState('Copy to Clipboard');

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(script).then(() => {
      setCopyText('Copied!');
      setTimeout(() => setCopyText('Copy to Clipboard'), 2000);
    });
  }, [script]);

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg">
      <div className="flex justify-between items-center p-4 border-b border-gray-700">
        <h2 className="text-2xl font-semibold">Generated Script</h2>
        <button onClick={handleCopy} className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 text-sm">
          <CopyIcon />
          {copyText}
        </button>
      </div>
      <div className="p-4">
        <pre className="text-sm bg-gray-900 text-green-300 p-4 rounded-md overflow-x-auto max-h-96 font-mono">
          <code>{script}</code>
        </pre>
      </div>
    </div>
  );
};
