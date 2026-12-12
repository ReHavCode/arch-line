

const isEmpty = (value) => {
    if(value === null || value === undefined) return true;
    if(typeof value === "string" && value.trim(value) === "") return true;
    return false;
}

module.exports = isEmpty;

