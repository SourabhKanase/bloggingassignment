const isAuth=(req, res, next) => {
    if (req.session.isAuth) {
        next(); // User is authenticated, proceed to the next middleware or route handler
    } else {
        res.status(401).send({
            message: "Unauthorized access ",
            status: "401"
        }); // User is not authenticated, send an error response
    }                           
};

module.exports = isAuth;