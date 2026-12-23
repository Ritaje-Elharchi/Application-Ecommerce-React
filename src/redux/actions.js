export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const UPDATE_QUANTITY = "UPDATE_QUANTITY";

export const ADD_TO_FAVORITES = "ADD_TO_FAVORITES";
export const REMOVE_FROM_FAVORITES = "REMOVE_FROM_FAVORITES";

export const SET_PRODUCTS = "SET_PRODUCTS";

export const ADD_ORDER = "ADD_ORDER";

// Cart Actions
export const addToCart = (product) => ({
    type: ADD_TO_CART,
    payload: product
});

export const removeFromCart = (id) => ({
    type: REMOVE_FROM_CART,
    payload: id
});

export const updateQuantity = (id, quantity) => ({
    type: UPDATE_QUANTITY,
    payload: { id, quantity }
});

// Favorites Actions
export const addToFavorites = (product) => ({
    type: ADD_TO_FAVORITES,
    payload: product
});

export const removeFromFavorites = (id) => ({
    type: REMOVE_FROM_FAVORITES,
    payload: id
});

// Products Actions
export const setProducts = (products) => ({
    type: SET_PRODUCTS,
    payload: products
});

// Orders Actions
export const addOrder = (order) => ({
    type: ADD_ORDER,
    payload: order
});