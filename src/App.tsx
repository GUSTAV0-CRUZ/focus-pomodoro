import { useEffect, useState } from 'react';

import PomodoroTime from './components/PomodoroTime';
import { TimeProtocol } from './protocols/PomodoroTimeProtocol';
import './css/app.css';

export function App() {
  const [nameOfClock, setNameOfClock] = useState<TimeProtocol>({clockName: 'working'});

  useEffect(() => {
    const body = document.querySelector('body') as HTMLElement;

    body.classList.remove('restTime');
    body.classList.remove('restLongTime');

    if (nameOfClock.clockName === 'working') body.classList.add('workTime');
    if (nameOfClock.clockName === 'rest') body.classList.add('restTime');
    if (nameOfClock.clockName === 'long') body.classList.add('restLongTime');
  }, [nameOfClock]);

  function handleWorking() {
    setNameOfClock({clockName: 'working'});
  }

  function handleRest() {
    setNameOfClock({clockName: 'rest'});
  }

  function handleLong() {
    setNameOfClock({clockName: 'long'});
  }

  return (
    <>
      <div className='div-clockNames'>
        {
        nameOfClock.clockName !== 'working' ? <button
         className='button-clockNames btn-work'
         onClick={handleWorking}>
          Trabalho</button> : <></>
        }
        {
          nameOfClock.clockName !== 'rest' ? <button
         className='button-clockNames btn-rest'
         onClick={handleRest}>
          Descanso</button> : <></>
        }
        {
          nameOfClock.clockName !== 'long' ? <button
         className='button-clockNames btn-restLong'
         onClick={handleLong}>
          Descanso Longo</button> : <></>
        }
      </div>
      <PomodoroTime clockName={nameOfClock.clockName} functionUseState={setNameOfClock} />
    </>
  );
}

export default App;
