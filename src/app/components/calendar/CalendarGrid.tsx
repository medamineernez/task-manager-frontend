
"use client";

import { Task } from "@/hooks/types/tasks";
import CalendarDay from "../calendar/CalendarDay";

type Props = {
  currentDate: Date;
  tasksByDate: Record<string, Task[]>;
  onTaskClick: (taskId: number) => void;
};

export default function CalendarGrid({
  currentDate,
  tasksByDate,
  onTaskClick,
}: Props) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const days = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      date: new Date(year, month - 1, daysInPrevMonth - i),
    });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      day: i,
      isCurrentMonth: true,
      date: new Date(year, month, i),
    });
  }

  const remainingDays = 42 - days.length; 
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      day: i,
      isCurrentMonth: false,
      date: new Date(year, month + 1, i),
    });
  }

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-sm text-[var(--color-muted)] py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((dayObj, index) => {
          const dateStr = dayObj.date.toISOString().split("T")[0];
          const tasksForDay = tasksByDate[dateStr] || [];

          return (
            <CalendarDay
              key={index}
              day={dayObj.day}
              isCurrentMonth={dayObj.isCurrentMonth}
              tasks={tasksForDay}
              onTaskClick={onTaskClick}
            />
          );
        })}
      </div>
    </div>
  );
}
