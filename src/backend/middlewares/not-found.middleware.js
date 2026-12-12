

// * Import static page datas
const staticPagesData = require("../data/static-pages.data");

// * If the user's request is not answered in any of the APIs (not found middleware)
const notFoundMiddleware = (req , res , next) => {
    return res.status(404).render("404" , staticPagesData.notFound);
}

module.exports = notFoundMiddleware;
