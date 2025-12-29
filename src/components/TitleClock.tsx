import { useEffect, useState } from 'react';

import { TitleClockProtocol } from '../protocols/TitleClockProtocol';
import '../css/titleClock.css';

function TitleClock({...props}: TitleClockProtocol) {
  const [nameForClock, setNameForClock] = useState('');

  useEffect(() => {
    let newNameClock = '';

    if (props.clockName === 'working') newNameClock = 'Tempo de trabalho';
    if (props.clockName === 'rest') newNameClock = 'Tempo de descanso';
    if (props.clockName === 'long') newNameClock = 'descanso longo';

    setNameForClock(newNameClock);
  }, [props.clockName]);

  return (
    <div className='div-title'>
      <h1>
        {nameForClock}
      </h1>
        <div className='div-time'>
          {
            props.timeMinutes < 10 ? `0${props.timeMinutes}` : props.timeMinutes}
            :
            {props.timeSeconds < 10 ? `0${props.timeSeconds}` : props.timeSeconds
          }
        </div>
    </div>
  );
}

export default TitleClock;
