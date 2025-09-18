export const API_KEY = 'AIzaSyBjdbl3GVwm04U9wsQ6M8QytswF3ZezwUg';

export const value_converter = (value) => {
    if (value >= 1000000) {
        return Math.floor(value / 1000000) + 'M';
    }
    else if (value >= 1000) {
        return Math.floor(value / 1000) + 'K';
    }
    else{
        return value;
    }
}