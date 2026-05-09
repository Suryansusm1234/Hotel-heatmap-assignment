import { DayCell } from './DayCell.jsx';
import { CalendarHeader } from './CalendarHeader.jsx';
import {generateMonthGrid,getOccupancyMap,getUniqueRoomCount,formatDateToKey,isInRange} from '../../utils/dateUtils.js';
import { useAppContext } from '../../context/AppContext.jsx';
import { useDragSelection } from '../../src/hooks/useDragselection.js';

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function CalendarGrid() {
  const { state,dispatch} = useAppContext(); 
  const { dragState, selection } = state;
  const { handleMouseDown } = useDragSelection(dispatch);
  
  const year = state.currentMonth.getFullYear();
const month = state.currentMonth.getMonth();

const grid = generateMonthGrid(year, month);
  const roomType = state.filters.roomType;
  const occupancy = getOccupancyMap(state.bookings, roomType);
  const totalRooms = getUniqueRoomCount(state.bookings, roomType);

  const today = new Date();
  const getIsSelected = (date) => {
    if (dragState.isDragging && dragState.dragStart && dragState.dragCurrent) {
      const start = dragState.dragStart < dragState.dragCurrent
        ? dragState.dragStart
        : dragState.dragCurrent;
      const end = dragState.dragStart < dragState.dragCurrent
        ? dragState.dragCurrent
        : dragState.dragStart;
      return isInRange(date, start, end);
    }
    if (selection) {
      return isInRange(date, selection.start, selection.end);
    }
    return false;
  };

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      <CalendarHeader />

      {/* Weekday labels */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(7, 1fr)',
          backgroundColor: '#f0f3ff',
          borderBottom: '1px solid #c2c6d6',
        }}
      >
        {WEEKDAYS.map((day, i) => (
          <div
            key={day}
            className="flex items-center justify-center"
            style={{
              padding: '12px 0',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: '#424754',
              borderRight: i < 6 ? '1px solid #c2c6d6' : 'none',
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(7, 1fr)',
          gridAutoRows: 'minmax(100px, auto)',
          userSelect: 'none',
        }}
      >
        {grid.map((day, index) => {
          
          
          const dateKey = formatDateToKey(day.date);
          
          
          const occupancyCount = occupancy[dateKey]?? 0;
          const isToday =
            day.date.getDate() === today.getDate() &&
            day.date.getMonth() === today.getMonth() &&
            day.date.getFullYear() === today.getFullYear();

          return (
            <DayCell
              key={index}
              date={day.date}
              occupancyCount={occupancyCount}
              totalRooms={totalRooms}
              isCurrentMonth={day.isCurrentMonth}
              isSelected={getIsSelected(day.date)}
              isToday={isToday}
               onMouseDown={handleMouseDown}
            />
          );
        })}
      </div>
    </div>
  );
}

export { CalendarGrid };
