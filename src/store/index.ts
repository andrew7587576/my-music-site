import { createStore } from 'redux';

// Define initial state
const initialState = {
  tracks: [],
  currentTrack: null,
  isPlaying: false,
};

// Define action types
const ADD_TRACKS = 'ADD_TRACKS';
const SET_CURRENT_TRACK = 'SET_CURRENT_TRACK';
const TOGGLE_PLAY = 'TOGGLE_PLAY';

// Define action creators
export const addTracks = (tracks) => ({
  type: ADD_TRACKS,
  payload: tracks,
});

export const setCurrentTrack = (track) => ({
  type: SET_CURRENT_TRACK,
  payload: track,
});

export const togglePlay = () => ({
  type: TOGGLE_PLAY,
});

// Define reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TRACKS:
      return { ...state, tracks: action.payload };
    case SET_CURRENT_TRACK:
      return { ...state, currentTrack: action.payload };
    case TOGGLE_PLAY:
      return { ...state, isPlaying: !state.isPlaying };
    default:
      return state;
  }
};

// Create store
const store = createStore(reducer);

export default store;