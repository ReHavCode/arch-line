

const normalizeArray = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) {
        return value.map(item => item.trim()).filter(Boolean);
    }
    if (typeof value === "string") {
        return value.split(",").map(item => item.trim()).filter(Boolean);
    }
    return [String(value)];
};


// * Convert to number
const normalizeNumber = (value , defaultValue = null) => {
    const number = Number(value);
    return isNaN(number) ? defaultValue : number;
}

// * Convert to object
const normalizeObject = (value) => {
    if(value && typeof value === "string"){
        return JSON.parse(value);
    }
}

module.exports = {normalizeArray , normalizeNumber , normalizeObject};

