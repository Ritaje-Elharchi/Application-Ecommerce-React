import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    UPDATE_QUANTITY,
    ADD_TO_FAVORITES,
    REMOVE_FROM_FAVORITES,
    SET_PRODUCTS,
    ADD_ORDER
} from "./actions";

const initialState = {
    products: [],
    cart: [],
    favorites: [],
    orders: []
};

function rootReducer(state = initialState, action) {

    switch (action.type) {

        case SET_PRODUCTS:
            return {
                ...state,
                products: action.payload
            };

        case ADD_TO_CART: {
            const exist = state.cart.find(
                p => p.id === action.payload.id
            );

            if (exist) {
                return {
                    ...state,
                    cart: state.cart.map(p =>
                        p.id === action.payload.id
                            ? { ...p, quantity: p.quantity + 1 }
                            : p
                    )
                };
            }

            return {
                ...state,
                cart: [...state.cart, {
                    ...action.payload,
                    quantity: 1
                }]
            };
        }

        case REMOVE_FROM_CART:
            return {
                ...state,
                cart: state.cart.filter(
                    p => p.id !== action.payload
                )
            };

        case UPDATE_QUANTITY:
            return {
                ...state,
                cart: state.cart.map(p =>
                    p.id === action.payload.id
                        ? { ...p, quantity: action.payload.quantity }
                        : p
                )
            };

        case ADD_TO_FAVORITES:
            if (state.favorites.some(
                p => p.id === action.payload.id
            )) {
                return state;
            }

            return {
                ...state,
                favorites: [...state.favorites, action.payload]
            };

        case REMOVE_FROM_FAVORITES:
            return {
                ...state,
                favorites: state.favorites.filter(
                    p => p.id !== action.payload
                )
            };

        case ADD_ORDER:
            return {
                ...state,
                orders: [...state.orders, action.payload]
            };

        default:
            return state;
    }
}

export default rootReducer;