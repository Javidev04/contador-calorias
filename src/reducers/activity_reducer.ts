import type { Activity } from '../types';

export type ActivityActions = 
    {type: 'save_activity', payload: {newActivity: Activity}} | 
    {type: 'set_activeId', payload: {id: Activity['id']}} | 
    {type: 'delete_activity', payload: {id: Activity['id']}} |
    {type: 'restart_app'}

export type ActivityState = {
    activities: Activity[],
    activeId: Activity['id']
}

const localStorageActivities = ():Activity[] => {
    const activities = localStorage.getItem('activities');
    return activities ? JSON.parse(activities) : [];
}

export const initialState: ActivityState = {
    activities: localStorageActivities(),
    activeId: ''
}

export const activityReducer = (
    state: ActivityState = initialState,
    action: ActivityActions
) => {
    let updatedActivities: Activity[] = []
    if(action.type === 'save_activity') {
        if(state.activeId){
            updatedActivities = state.activities.map( activity => activity.id === state.activeId ? action.payload.newActivity : activity)
        } else {
            updatedActivities = [...state.activities, action.payload.newActivity]
        }

        //Este codigo maneja la logica para guardar la actividad en el estado
        return {
            ...state,
            activities: updatedActivities,
            activeId: ''
        }
    }

    if(action.type === 'set_activeId') {
        return {
            ...state,
            activeId: action.payload.id
        }
    }

    if(action.type === 'delete_activity') {
        return {
            ...state,
            activities: state.activities.filter( activity => activity.id !== action.payload.id)
        }
    }

    if (action.type === 'restart_app') {
        return {
            activities: [],
            activeId: ''
        }
    }

    return state;
}