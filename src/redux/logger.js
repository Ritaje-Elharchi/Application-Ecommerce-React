const logger = store => next => action => {

    console.log("Action:", action.type);

    console.log("Payload:", action.payload);

    console.log("State Before:", store.getState());

    const result = next(action);

    console.log("State After:", store.getState());

    return result;
};

export default logger;