import { useMemo } from "react";
import type { InitialState } from "../interfaces";
import { categories } from "../mock/mock.data";
import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/24/outline";
import type { ActivityActions } from "../reducers/activityReducer";

interface ActivityListProps {
  activities: InitialState[];
  dispatch: React.ActionDispatch<[actions: ActivityActions]>;
}

export const ActivityList = ({ activities, dispatch }: ActivityListProps) => {
  const categoryName = useMemo(
    () => (category: InitialState["category"]) =>
      categories.map((cat) => (cat.id === category ? cat.name : "")),
    [activities],
  );

  const estaVacio = useMemo(() => activities.length === 0, [activities]);
  return (
    <>
      <h2 className="text-4xl font-medium text-center text-text py-4">
        {" "}
        Comidas y actividades
      </h2>

      {estaVacio ? (
        <p className="text-lg uppercase text-center font-bold">
          No hay actividades.
        </p>
      ) : (
        activities.map((activitie) => (
          <div
            key={activitie.id}
            className="px-5 py-10 bg-text flex justify-between"
          >
            <div className="space-y-2 relative">
              <p
                className={`text-2xl font-black p-2 ${activitie.category === 1 ? "bg-gray-600 text-white" : "bg-hero"}`}
              >
                {categoryName(+activitie.category)}
              </p>
              <p className="text-2xl font-bold text-black first-letter:uppercase">
                {activitie.activity}
                {""}
              </p>
              <p className="font-black text-4xl text-black">
                {activitie.calories}
                <span> Calorias</span>
              </p>
            </div>

            <div className="flex gap-5 items-center ">
              <button
                className="cursor-pointer"
                onClick={() =>
                  dispatch({
                    type: "verificar-id-activo",
                    payload: { id: activitie.id },
                  })
                }
              >
                <PencilSquareIcon className="h-10 w-10 text-gray-600" />
              </button>

              <button
                className="cursor-pointer"
                onClick={() =>
                  dispatch({
                    type: "eliminar-actividad",
                    payload: { id: activitie.id },
                  })
                }
              >
                <XCircleIcon className="h-10 w-10 text-gray-600" />
              </button>
            </div>
          </div>
        ))
      )}
    </>
  );
};
