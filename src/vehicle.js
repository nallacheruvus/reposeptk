function reducer(state = { vehicle: '' }, action) {
    switch (action.type) {
        case "Car":
            return {
                vehicle:action.pl
            }
         case "Bike":
            return {
                vehicle:action.pl
            }   
    
        default:
           return {
                vehicle:""
            }   
    }
}

export default reducer;