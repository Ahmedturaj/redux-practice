export const logger = (store: any) => (next: any) => (action: any) => {
    console.log('dispatching', action);
    console.log('prev state', store.getState());
    const result = next(action);
    console.log('new state', store.getState());
    console.groupEnd();
    return result;
}