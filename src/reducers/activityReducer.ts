import type { InitialState } from "../interfaces"

export type ActivityActions = 
{ type: 'guardar-actividad', payload: { newActivity: InitialState} } |
{ type: 'verificar-id-activo', payload: { id: InitialState['id']}}



export interface ActivityState {
    activities : InitialState[],
    activeID: InitialState['id']
}

export const initialState : ActivityState = {
    activities: [],
    activeID: ''
}

export const activityReducer = (
    state : ActivityState = initialState, 
    actions : ActivityActions
) => {
    switch (actions.type) {
        case 'guardar-actividad':{
            return {
                ...state,
                activities: [...state.activities, actions.payload.newActivity],
            }
        }
        case 'verificar-id-activo': {
            return {
                ...state,
                activeId: actions.payload.id 
            }
        } 
    
        default: 
            return state
    }
}