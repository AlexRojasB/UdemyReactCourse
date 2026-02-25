export default function ticketReducer(state, action) {
  switch (action.type) {
    case "ADD_TICKET":
      return { ...state, tickets: [...state.tickets, action.payload] };
    case "UPDATE_TICKET":
      return {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === action.payload.id
            ? { ...ticket, ...action.payload }
            : ticket,
        ),
        editingTicket: null,
      };
    case "DELETE_TICKET":
      return {
        ...state,
        tickets: state.tickets.filter((ticket) => ticket.id !== action.payload),
        editingTicket:
          state.editingTicket && state.editingTicket.id === action.payload
            ? null
            : state.editingTicket,
      };
    case "SET_EDITING_TICKET":
      return {
        ...state,
        editingTicket: action.payload,
      };
    case "CLEAR_EDITING_TICKET":
      return { ...state, editingTicket: null };
    case "SET_SORT_PREFERENCE":
      return { ...state, sortPreference: action.payload };
    default:
      return state;
  }
}
