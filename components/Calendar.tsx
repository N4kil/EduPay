'use client'

import dynamic from "next/dynamic";
import FullCalendar from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/breezy";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import listPlugin from '@fullcalendar/react/list'
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/breezy/theme.css'; 
import '@fullcalendar/react/themes/breezy/palettes/indigo.css'; 

const Calendar = () =>
{
    return(
        <FullCalendar
            plugins={[
                themePlugin, 
                dayGridPlugin,
                listPlugin
            ]}
            headerToolbar={{
                start: 'prev,today,next',
                center: 'title',
                end: 'dayGridDay,dayGridWeek,listWeek',
            }}
            initialView="dayGridDay"
        />
    )
}

export default dynamic(() => Promise.resolve(Calendar), { ssr: false });

// const calendar = new FullCalendar.Calendar(calendarEl, {
//   locale: 'ru', // включает русскую локаль (дни недели, месяцы)
//   buttonText: {
//     today: 'Сегодня',
//     month: 'Месяц',
//     week: 'Неделя',
//     day: 'День'
//   },
// }); 