import { useEffect, useRef } from 'react';
import { parseLocalDate } from '../../utils/dateUtils';

export function useDragSelection(dispatch) {
  const isDragging = useRef(false);

  const handleMouseDown = (date) => {
    isDragging.current = true;
    dispatch({ type: 'DRAG_START', payload: date });
  };

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!isDragging.current) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cell = el?.closest('[data-date]');
      if (!cell) return;
      const date = parseLocalDate(cell.dataset.date);
      dispatch({ type: 'DRAG_MOVE', payload: date });
    };

    const onMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      dispatch({ type: 'DRAG_END' });
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, [dispatch]);

  return { handleMouseDown };
}