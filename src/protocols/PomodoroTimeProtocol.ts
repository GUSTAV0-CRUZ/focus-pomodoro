import { Dispatch, SetStateAction } from 'react';

export type TimeProtocol = {
  clockName: 'working' | 'rest' | 'long'
  functionUseState?: Dispatch<SetStateAction<TimeProtocol>>
}
