import { useState } from 'react'
import { DutiesList } from './components/duties/DutiesList'
import type { DutyDto } from './dtos/duty.dto'
import { CreateDutyForm } from './components/duties/CreateDutyForm';

function App() {

  const [newDuty, onDutyCreated] = useState<DutyDto | undefined>();

  return (
    <>
      <div style={{ padding: 24 }}>
        <CreateDutyForm onDutyCreated={(duty) => onDutyCreated(duty)}/>
        <DutiesList newDuty={newDuty}/>
      </div>
    </>
  )
}

export default App
