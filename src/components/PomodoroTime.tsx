import { ChangeEvent, MouseEvent, useEffect, useState } from 'react';

import { useInterval } from '../hooks/useInterval';
import { TimeProtocol } from '../protocols/PomodoroTimeProtocol';
import TitleClock from './TitleClock';
import '../css/pomodoroTime.css';
import InfosPomodoro from './InfosPomodoro';

const CALLS_FOR_LONG_TIME = 7;
const CALLS_FOR_ONE_CYCLE = 8;
// eslint-disable-next-line @typescript-eslint/no-var-requires
const srcSoundStart = require('../sounds/bell-start.mp3');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const srcSoundFinish = require('../sounds/bell-finish.mp3');
const soundStart = new Audio(srcSoundStart);
const soundFinish = new Audio(srcSoundFinish);

const PomodoroTime = ({clockName, functionUseState}: TimeProtocol) => {
  const [timeSeconds, setTimeSeconds] = useState<number>(0);
  const [timeMinutes, setTimeMinutes] = useState<number>(0);
  const [isActiveTime, setIsActiveTime] = useState(false);
  const [inputWorkTime, setInputWorkTime] = useState({min: 25, sec: 0});
  const [inputRestTime, setInputRestTime] = useState({min: 5, sec: 0});
  const [inputLongRestTime, setInputLongRestTime] = useState({min: 15, sec: 0});
  const [countTime, setCountTime] = useState(1);
  const [cyclesComplets, setCyclesWorkComplets] = useState(0);
  const [secondsWork, setsecondsWork] = useState(0);
  const [secondsRest, setsecondsRest] = useState(0);

  function restartInfos() {
    setCyclesWorkComplets(0);
    setsecondsWork(0);
    setsecondsRest(0);
  }

  function checkNameClock() {
    if (clockName === 'working') return inputWorkTime;
    if (clockName === 'rest') return inputRestTime;
    return inputLongRestTime;
  }

  useEffect(() => {
    setTimeSeconds(checkNameClock().sec);
    setTimeMinutes(checkNameClock().min);
  }, [clockName]);

  useInterval(() => {

    if (timeSeconds <= 0 && timeMinutes > 0) {
      setTimeSeconds(59);
      setTimeMinutes(timeMinutes - 1);
      return;
    }

    if (timeSeconds <= 0 && timeMinutes <= 0) {
      setCountTime(countTime + 1);
      if (countTime === CALLS_FOR_ONE_CYCLE) {
        setCyclesWorkComplets(cyclesComplets + 1);
        setCountTime(0);
      }

      if (!functionUseState) return;

      if (countTime === CALLS_FOR_LONG_TIME) {
        functionUseState({clockName: 'long'});
        soundFinish.play();
        return;
      }

      if (countTime % 2 === 0) {
        functionUseState({clockName: 'working'});
        soundStart.play();
        return;
      }

      if (countTime % 2 !== 0) {
        functionUseState({clockName: 'rest'});
        soundFinish.play();
        return;
      }
    }
    if (clockName === 'working') {
      setsecondsWork(secondsWork + 1);
    } else {
      setsecondsRest(secondsRest + 1);
    }
    setTimeSeconds(timeSeconds - 1);
  }, isActiveTime ? 1000 : null);

  function handleStart() {
    soundStart.play();

    if (timeSeconds <= 0 && timeMinutes <= 0) return;

    setIsActiveTime(true);
  }

  function handlePause() {
    setIsActiveTime(false);
  }

  function handleStop() {
    setIsActiveTime(false);

    setTimeSeconds(checkNameClock().sec);

    setTimeMinutes(checkNameClock().min);

    setCountTime(0);
  }

  function handleCleanInput(e: MouseEvent<HTMLInputElement>) {
    const inputClock = e.target as HTMLInputElement;

      if (inputClock.value !== '00') return;

      inputClock.value = '';
  }

  function selectToNameClock() {
    return {
      working: setInputWorkTime,
      rest: setInputRestTime,
      long: setInputLongRestTime,
    };
  }

  function addItensSets(valueInput: number, timeSecOrMin: string) {
    const addSecunds = timeSecOrMin === 'sec' ? {sec: valueInput < 60 ? valueInput : 60} : {sec: timeSeconds};
    const addMinutes = timeSecOrMin === 'min' ? {min: valueInput < 60 ? valueInput : 60} : {min: timeMinutes};

    const setItemsClock = selectToNameClock();
    setItemsClock[clockName]?.({...addMinutes, ...addSecunds});
  }

  function handleChangeInput(e: ChangeEvent<HTMLInputElement>) {
    const valueInput = Number(e.target.value);

    if (e.target.classList.contains('sec')) {
      setTimeSeconds(valueInput < 60 ? valueInput : 60);
      addItensSets(valueInput, 'sec');
    }

    if (e.target.classList.contains('min')) {
      setTimeMinutes(valueInput < 60 ? valueInput : 60);
      addItensSets(valueInput, 'min');
    }
  }

  return (
    <>
      <TitleClock
       clockName={clockName}
       timeMinutes={timeMinutes}
       timeSeconds={timeSeconds}
      />
      <div className='div-inputs'>
        <input
          type='number'
          className='select-time min'
          placeholder='00'
          max={60}
          value={timeMinutes === 0 ? '00' : timeMinutes}
          onChange={handleChangeInput}
          onClick={(e) => handleCleanInput(e)}
        />
        <input
          type='number'
          className='select-time sec'
          placeholder='00'
          max={60}
          value={timeSeconds === 0 ? '00' : timeSeconds}
          onChange={handleChangeInput}
          onClick={handleCleanInput}
        />
      </div>
      <div className='div-btn-comands'>
        <button className='btn-comands' onClick={handleStart}>Start</button>
        <button className='btn-comands' onClick={handleStop}>Stop</button>
        <button className='btn-comands' onClick={handlePause}>Pause</button>
      </div>
      <InfosPomodoro cyclesComplets={cyclesComplets} secondsWork={secondsWork} secondsRest={secondsRest} restartInfos={restartInfos}/>
    </>
);
};

export default PomodoroTime;
