const MAX_HISTORY = 50;

export const initialState = {
  layers: [],
  selectedLayerId: null,
  history: [],
  historyIndex: -1,
};

function pushHistory(state) {
  const newHistory = state.history.slice(0, state.historyIndex + 1);
  newHistory.push(JSON.parse(JSON.stringify(state.layers)));
  if (newHistory.length > MAX_HISTORY) newHistory.shift();
  return { history: newHistory, historyIndex: newHistory.length - 1 };
}

export function layerReducer(state, action) {
  switch (action.type) {
    case "INIT_LAYERS": {
      const layers = action.payload;
      return {
        ...state,
        layers,
        history: [JSON.parse(JSON.stringify(layers))],
        historyIndex: 0,
      };
    }

    case "ADD_LAYER": {
      const newLayers = [...state.layers, action.payload];
      const hist = pushHistory({ ...state, layers: newLayers });
      return {
        ...state,
        layers: newLayers,
        selectedLayerId: action.payload.id,
        ...hist,
      };
    }

    case "REMOVE_LAYER": {
      const id = action.payload;
      const layer = state.layers.find((l) => l.id === id);
      if (layer && layer.type === "background") return state;
      const newLayers = state.layers.filter((l) => l.id !== id);
      const hist = pushHistory({ ...state, layers: newLayers });
      return {
        ...state,
        layers: newLayers,
        selectedLayerId:
          state.selectedLayerId === id ? null : state.selectedLayerId,
        ...hist,
      };
    }

    case "UPDATE_LAYER": {
      const { id, props } = action.payload;
      const newLayers = state.layers.map((l) =>
        l.id === id ? { ...l, ...props } : l
      );
      const hist = pushHistory({ ...state, layers: newLayers });
      return { ...state, layers: newLayers, ...hist };
    }

    case "UPDATE_LAYER_NO_HISTORY": {
      const { id, props } = action.payload;
      const newLayers = state.layers.map((l) =>
        l.id === id ? { ...l, ...props } : l
      );
      return { ...state, layers: newLayers };
    }

    case "REORDER_LAYERS": {
      const { fromIndex, toIndex } = action.payload;
      const newLayers = [...state.layers];
      const [moved] = newLayers.splice(fromIndex, 1);
      newLayers.splice(toIndex, 0, moved);
      const hist = pushHistory({ ...state, layers: newLayers });
      return { ...state, layers: newLayers, ...hist };
    }

    case "SELECT_LAYER": {
      return { ...state, selectedLayerId: action.payload };
    }

    case "DUPLICATE_LAYER": {
      const source = state.layers.find((l) => l.id === action.payload.sourceId);
      if (!source || source.type === "background") return state;
      const duplicate = {
        ...JSON.parse(JSON.stringify(source)),
        id: action.payload.newId,
        name: source.name + " copy",
        x: source.x + 20,
        y: source.y + 20,
      };
      const newLayers = [...state.layers, duplicate];
      const hist = pushHistory({ ...state, layers: newLayers });
      return {
        ...state,
        layers: newLayers,
        selectedLayerId: duplicate.id,
        ...hist,
      };
    }

    case "UNDO": {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      const layers = JSON.parse(JSON.stringify(state.history[newIndex]));
      return {
        ...state,
        layers,
        historyIndex: newIndex,
        selectedLayerId: null,
      };
    }

    case "REDO": {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      const layers = JSON.parse(JSON.stringify(state.history[newIndex]));
      return {
        ...state,
        layers,
        historyIndex: newIndex,
        selectedLayerId: null,
      };
    }

    default:
      return state;
  }
}
