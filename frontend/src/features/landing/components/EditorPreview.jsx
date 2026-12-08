import React from 'react';
import { motion } from 'motion/react';
import Timeline from './Timeline';

const decisions = [
  {
    icon: '✓',
    title: '7 dead-air pauses trimmed',
    detail: 'Reduced 14:28 raw cut to 04:18.',
  },
  {
    icon: '◎',
    title: 'Cinematic LUT & -14 LUFS',
    detail: 'Balanced skin tones and vocal clarity.',
  },
];

const EditorPreview = () => {
  return (
    <div className='bg-emerald-400'>
      <div className="left">
        <h1>Smart Editing</h1>
      </div>
    </div>
  )
};

export default EditorPreview;