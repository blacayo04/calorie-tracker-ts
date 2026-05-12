import type { InitialState } from "../interfaces"

export type ActivityActions =
    { type: 'guardar-actividad', payload: { newActivity: InitialState } } |
    { type: 'verificar-id-activo', payload: { id: InitialState['id'] } } |
    { type: 'eliminar-actividad', payload: { id: InitialState['id'] } } |
    { type: 'reiniciar-aplicacion'} 



export interface ActivityState {
    activities: InitialState[],
    activeID: InitialState['id']
}

const localStorageActivities = () : InitialState[] => {
    const activities =  localStorage.getItem('actividades')
    return activities ? JSON.parse(activities) : []
}

export const initialState: ActivityState = {
    activities: localStorageActivities(),
    activeID: ''
}

export const activityReducer = (
    state: ActivityState = initialState,
    actions: ActivityActions
) => {
    switch (actions.type) {
        case 'guardar-actividad': {
            let updatedActivities: InitialState[] = []

            if (state.activeID) {
                updatedActivities = state.activities.map(activity => activity.id === state.activeID ? actions.payload.newActivity : activity)

            } else {
                updatedActivities = [...state.activities, actions.payload.newActivity]
            }
            return {
                ...state,
                activities: updatedActivities,
                activeID: ''
            }
        }
        case 'verificar-id-activo': {
            return {
                ...state,
                activeID: actions.payload.id
            }
        }

        case 'eliminar-actividad': {
            const eliminado = state.activities.filter( activity => activity.id !== actions.payload.id )
            return {
                ...state,
                activities: eliminado
            }
        }
        
        case "reiniciar-aplicacion": {
            return {
                activities: [],
                activeID: ''
            }
        }


        default:
            return state
    }
}