import type { InfosPomodoroProtocol } from '../protocols/InfosPomodoroProtocol';
import { converteTime } from '../utils/converteTime';
import '../css/infosPomodoro.css';

function InfosPomodoro({cyclesComplets, secondsWork, secondsRest, restartInfos}: InfosPomodoroProtocol) {
  function handleRestart() {
    restartInfos();
  }
  return (
    <>
      <h1 className='h1-infos'>Informações de atividade</h1>
      <div className='div-centralizatiom'>
        <div className='div-infos'>
            <p>Ciclos Completados: {cyclesComplets}</p>
            <p>Tempo de Trabalho: {converteTime(secondsWork)}</p>
            <p>Tempo de Descanso: {converteTime(secondsRest)}</p>
            <button className='btn-restart' onClick={handleRestart}>Zerar Informações</button>
        </div>
      </div>
    </>
  );
}

export default InfosPomodoro;
