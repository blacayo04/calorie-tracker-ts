import { act, useMemo } from "react";
import type { InitialState } from "../interfaces";
import { CalorieDisplay } from "./CalorieDisplay";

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

  const difference = useMemo(
    () => caloriesConsumed - caloriesBurned,
    [activities],
  );

  return (
    <>
      <h2 className="text-4xl font-black text-text text-center">
        Resumen de calorias
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
        <CalorieDisplay calories={caloriesConsumed} text="consumidas" />
        <CalorieDisplay calories={caloriesBurned} text="Ejercicio" />
        <CalorieDisplay calories={difference} text="Diferencia" />
      </div>
    </>
  );
};
