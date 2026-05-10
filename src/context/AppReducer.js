const AppReducer = (state, action) => {
    switch (action.type) {
        case 'USER_MESSAGE' : 
            return {
                ...state,
                messages: [...state.messages ,action.payload]
            }
        case 'BOT_MESSAGE' :
            return {
                ...state,
                messages: [...state.messages ,action.payload]
            }
        case 'EMPTY_MESSAGE' : 
            return {
                ...state,
                messages: []
            }
        default:
            return state;
    }
  };
  export default AppReducer;