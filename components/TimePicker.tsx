import React, { useState } from 'react';
import { TimeConfig } from '../types';

interface TimePickerProps {
  initialTime?: TimeConfig;
}

export const TimePicker: React.FC<TimePickerProps> = ({ initialTime }) => {
  const [time, setTime] = useState<TimeConfig>(initialTime || { hours: '12', minutes: '00', period: 'AM' });

  const incrementHour = () => {
    let h = parseInt(time.hours);
    h = h >= 12 ? 1 : h + 1;
    setTime({ ...time, hours: h.toString().padStart(2, '0') });
  };

  const decrementHour = () => {
    let h = parseInt(time.hours);
    h = h <= 1 ? 12 : h - 1;
    setTime({ ...time, hours: h.toString().padStart(2, '0') });
  };

  const incrementMinute = () => {
    let m = parseInt(time.minutes);
    m = m >= 55 ? 0 : m + 5;
    setTime({ ...time, minutes: m.toString().padStart(2, '0') });
  };

  const decrementMinute = () => {
    let m = parseInt(time.minutes);
    m = m <= 0 ? 55 : m - 5;
    setTime({ ...time, minutes: m.toString().padStart(2, '0') });
  };

  return (
    <div className="flex gap-2 items-center justify-center p-3 bg-background-dark rounded-lg border border-divider">
      {/* Hours */}
      <div className="flex flex-col items-center gap-1">
        <button onClick={incrementHour} className="text-text-muted hover:text-white">
          <span className="material-symbols-outlined text-sm">keyboard_arrow_up</span>
        </button>
        <div className="flex h-12 w-12 items-center justify-center rounded bg-divider border border-[#324467]">
          <p className="text-white text-xl font-bold tracking-tight">{time.hours}</p>
        </div>
        <button onClick={decrementHour} className="text-text-muted hover:text-white">
          <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
        </button>
      </div>
      
      <span className="text-white font-bold text-xl pb-4">:</span>
      
      {/* Minutes */}
      <div className="flex flex-col items-center gap-1">
        <button onClick={incrementMinute} className="text-text-muted hover:text-white">
          <span className="material-symbols-outlined text-sm">keyboard_arrow_up</span>
        </button>
        <div className="flex h-12 w-12 items-center justify-center rounded bg-divider border border-[#324467]">
          <p className="text-white text-xl font-bold tracking-tight">{time.minutes}</p>
        </div>
        <button onClick={decrementMinute} className="text-text-muted hover:text-white">
          <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
        </button>
      </div>
      
      {/* AM/PM */}
      <div className="flex flex-col ml-2 bg-divider rounded border border-[#324467] overflow-hidden">
        <button 
          onClick={() => setTime({ ...time, period: 'AM' })}
          className={`px-3 py-2 text-[10px] font-bold ${time.period === 'AM' ? 'text-primary bg-white/10' : 'text-text-muted hover:bg-white/5'}`}
        >
          AM
        </button>
        <button 
          onClick={() => setTime({ ...time, period: 'PM' })}
          className={`px-3 py-2 text-[10px] font-bold ${time.period === 'PM' ? 'text-primary bg-white/10' : 'text-text-muted hover:bg-white/5'}`}
        >
          PM
        </button>
      </div>
    </div>
  );
};