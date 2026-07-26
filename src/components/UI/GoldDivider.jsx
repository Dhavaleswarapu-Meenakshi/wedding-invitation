import React from 'react';

export const GoldDivider = ({ width = '100%', maxWidth = '240px', margin = '1.2rem auto' }) => {
  return (
    <div
      style={{
        width: width,
        maxWidth: maxWidth,
        margin: margin,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
      }}
    >
      <div
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, #C89B47 100%)'
        }}
      />
      <div
        style={{
          width: '5px',
          height: '5px',
          backgroundColor: '#C89B47',
          transform: 'rotate(45deg)',
          flexShrink: 0
        }}
      />
      <div
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, #C89B47 0%, transparent 100%)'
        }}
      />
    </div>
  );
};

export default GoldDivider;
