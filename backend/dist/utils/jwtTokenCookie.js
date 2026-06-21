// create token and saving that in cookies
export const sendToken = (res, token) => {
    // Options for cookies
    const options = {
        expires: new Date(Date.now() + Number(process.env.COOKIE_EXPIRE) * 24 * 60 * 60 * 1000),
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production'
    };
    res.cookie("jwt", token, options);
};
