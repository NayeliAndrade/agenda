import { Calendar, dayjsLocalizer } from 'react-big-calendar'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import dayjs from 'dayjs'



function App() {
  const localizer = dayjsLocalizer(dayjs);
  const events = [
    {
      title: 'Cita con el Dr. Smith',
      start: dayjs('2026-01-18T12:00:00').toDate(), // 10 de junio de 2024, 10:00 AM
      end: dayjs('2026-01-18T13:00:00').toDate(),   // 10 de junio de 2024, 11:00 AM
    },
  ];
  return (
    <div
      style={{
        height: '95vh',
        width: '70vw',
      }}>
      {/* <Cita /> */}

      <Calendar
        localizer={localizer}
        events={events}
        views={['month', 'week', 'day']}
        //view='week'
        date={dayjs('2026-01-18T12:00:00').toDate()}
        
      />


    </div>
  )
}

export default App
