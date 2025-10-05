'use client';

import React, { useMemo } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { motion } from 'framer-motion';

export interface ActivityData {
  date: string;
  count: number;
}

export interface ActivityHeatmapProps {
  data: ActivityData[];
  colorScale?: string[];
  showMonths?: boolean;
  showWeekdays?: boolean;
  className?: string;
}

const WEEKDAYS = ['Пн', 'Ср', 'Пт'];
const MONTHS = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

const DEFAULT_COLOR_SCALE = [
  'rgba(255,255,255,0.05)',
  '#3A3A3A',
  '#555555',
  '#FFC107',
  'linear-gradient(90deg, #E53935, #1E88E5)',
];

export function ActivityHeatmap({
  data,
  colorScale = DEFAULT_COLOR_SCALE,
  showMonths = false,
  showWeekdays = false,
  className = '',
}: ActivityHeatmapProps) {
  const { grid, monthLabels } = useMemo(() => {
    const today = new Date();
    const nineMonthsAgo = new Date(today);
    nineMonthsAgo.setMonth(today.getMonth() - 9);

    const dataMap = new Map(data.map(d => [d.date, d.count]));

    const weeks: Array<Array<{ date: Date; count: number }>> = [];
    let currentWeek: Array<{ date: Date; count: number }> = [];

    const startDate = new Date(nineMonthsAgo);
    startDate.setDate(startDate.getDate() - startDate.getDay() + 1);

    const monthLabelsArray: Array<{ month: string; weekIndex: number }> = [];
    let lastMonth = -1;

    const daysCount = 270;
    for (let i = 0; i < daysCount; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dateStr = date.toISOString().split('T')[0];
      const count = dataMap.get(dateStr) || 0;

      currentWeek.push({ date, count });

      if (date.getMonth() !== lastMonth) {
        monthLabelsArray.push({
          month: MONTHS[date.getMonth()],
          weekIndex: weeks.length,
        });
        lastMonth = date.getMonth();
      }

      if (currentWeek.length === 7 || i === daysCount - 1) {
        while (currentWeek.length < 7) {
          currentWeek.push({ date: new Date(), count: -1 });
        }
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }

    return { grid: weeks, monthLabels: monthLabelsArray };
  }, [data]);

  const getColorForLevel = (count: number): string => {
    if (count === 0) return colorScale[0];
    if (count <= 2) return colorScale[1];
    if (count <= 5) return colorScale[2];
    if (count <= 10) return colorScale[3];
    return colorScale[4];
  };

  const getLevelText = (count: number): string => {
    if (count === 0) return 'Нет активности';
    if (count === 1) return '1 действие';
    if (count <= 4) return `${count} действия`;
    return `${count} действий`;
  };

  return (
    <div
      className={`bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl p-4 ${className}`}
    >
      <div className="flex gap-2">
        <div className="flex-1 overflow-x-auto">
          <div className="flex gap-[3px]">
            {grid.map((week, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-[3px]">
                {week.map((day, dayIdx) => {
                  if (day.count === -1) {
                    return <div key={dayIdx} className="w-[12px] h-[12px]" />;
                  }

                  const color = getColorForLevel(day.count);

                  return (
                    <Tooltip.Provider key={dayIdx}>
                      <Tooltip.Root delayDuration={0}>
                        <Tooltip.Trigger asChild>
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (weekIdx * 7 + dayIdx) * 0.001 }}
                            className="w-[12px] h-[12px] rounded-sm transition-all duration-200 hover:scale-110 hover:ring-1 hover:ring-white/30 cursor-pointer"
                            style={{
                              background: color,
                            }}
                          />
                        </Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Content
                            className="bg-[rgba(42,52,65,0.95)] backdrop-blur-md rounded-lg px-3 py-2 text-sm text-white border border-white/10 shadow-lg z-50"
                            sideOffset={5}
                          >
                            <div className="space-y-1">
                              <div className="font-semibold">
                                {day.date.toLocaleDateString('ru-RU', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </div>
                              <div className="text-gray-300">{getLevelText(day.count)}</div>
                            </div>
                            <Tooltip.Arrow className="fill-[rgba(42,52,65,0.95)]" />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    </Tooltip.Provider>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 text-xs text-gray-400">
        <span>Меньше</span>
        <div className="flex gap-1">
          {colorScale.map((color, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-sm"
              style={{ background: color }}
            />
          ))}
        </div>
        <span>Больше</span>
      </div>
    </div>
  );
}
