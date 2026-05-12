import { useEffect, useState, type Dispatch, useMemo } from "react";
import { categories } from "../mock/mock.data";
import { v4 as uuid } from "uuid";
import type { InitialState } from "../interfaces";
import type {
  ActivityActions,
  ActivityState,
} from "../reducers/activityReducer";

type FormProps = {
  dispatch: Dispatch<ActivityActions>;
  state: ActivityState;
};

export const Form = ({ dispatch, state }: FormProps) => {
  const initialState: InitialState = {
    id: uuid(),
    category: 1,
    activity: "",
    calories: 0,
  };
  const [data, setData] = useState<InitialState>(initialState);

  useEffect(() => {
    if (state.activeID) {
      const selectedActivity = state.activities.filter(
        (activity) => activity.id === state.activeID,
      )[0];
      setData(selectedActivity);
    }
  }, [state.activeID]);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement, HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => {
    //* Conversion de datos de stirng a int, se selecciona los 2 campos a convertir a int
    const isNumber = ["category", "calories"].includes(e.target.id);
    // console.log(isNumberField);
    setData({
      ...data,
      [e.target.id]: isNumber ? +e.target.value : e.target.value,
    });
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "guardar-actividad", payload: { newActivity: data } });
    setData(initialState);
  };

  const handleKeydown = (e: React.KeyboardEvent<HTMLSelectElement>) => {
    if (e.key === "Enter") return;
  };

  const isValidActivity = () => {
    const { activity, calories } = data;
    return activity.trim() !== "" && calories > 0;
  };

  const handleReset = () => {
    dispatch({ type: "reiniciar-aplicacion" });
  };

  const puedeReiniciarApp = () =>
    useMemo(() => state.activities.length, [state.activities]);
  return (
    <form
      className="space-y-5 bg-white shadow-2xl p-10 rounded-lg"
      onSubmit={handleSubmit}
    >
      <p className="text-3xl text-center text-emerald-600 uppercase font-bold">
        Calorias
      </p>
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="category">Categoria:</label>
        <select
          id="category"
          className="border-2 border-green-500 p-2 rounded-lg text-black"
          value={data.category}
          onChange={handleChange}
          onKeyDown={handleKeydown}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="activity">Actividades:</label>
        <input
          type="text"
          id="activity"
          className="border-2 border-green-500 p-2 rounded-lg text-black"
          placeholder="Comida, Ejercicio"
          value={data.activity}
          onChange={handleChange}
        />
      </div>
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="calories">Calorias:</label>
        <input
          type="number"
          id="calories"
          className="border-2 border-green-500 p-2 rounded-lg text-black"
          placeholder="500"
          value={data.calories}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="submit"
          className="bg-mist-500 w-full p-2 text-white uppercase text-lg cursor-pointer hover:bg-mist-800 disabled:opacity-50"
          value={data.category === 1 ? "Guardar comida" : "Guardar ejercicio"}
          disabled={!isValidActivity()}
        />
        <button
          className="bg-mist-500 w-full p-2 text-white uppercase text-lg cursor-pointer hover:bg-mist-800 disabled:opacity-30"
          disabled={!puedeReiniciarApp()}
          onClick={handleReset}
        >
          Reiniciar
        </button>
      </div>
    </form>
  );
};
