import { useMemo } from "react";
import type { InitialState } from "../interfaces";

export interface CalorieTrackerProps {
  activities: InitialState[];
}

export const CalorieTracker = ({ activities }: CalorieTrackerProps) => {
  //* Contadores
  const caloriesConsumed = useMemo(
    () =>
      activities.reduce(
        (total, activity) =>
          activity.category === 1 ? total + activity.calories : total,
        0,
      ),
    [activities],
  );

  const caloriesBurned = useMemo(
    () =>
      activities.reduce(
        (total, activity) =>
          activity.category === 2 ? total + activity.calories : total,
        0,
      ),
    [activities],
  );

  return (
    <>
      <h2 className="text-4xl font-black text-text text-center">
        Resumen de calorias
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
        <p className="text-hero font-bold rounded-full grid grid-cols-1 gap-3 text-center">
          <span className="font-semibold text-4xl text-red-600">
            {caloriesConsumed}
          </span>
        </p>

        <p className="text-hero font-bold rounded-full grid grid-cols-1 gap-3 text-center">
          <span className="font-semibold text-4xl text-red-600">
            {caloriesBurned}
          </span>
        </p>
      </div>
    </>
  );
};
