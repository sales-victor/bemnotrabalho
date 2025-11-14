const AUTH_SERVER_URL = "http://localhost:8080";
const CLIENT_ID = "bemnotrabalho";
const REDIRECT_URI_ENCODE = "http%3A%2F%2Flocalhost%3A5173%2F";
const REDIRECT_URI = "http://localhost:5173/";
const SCOPE = "MASTER";

export function redirectToLogin() {
    const authUrl = `${AUTH_SERVER_URL}/oauth2/authorize?response_type=code&client_id=${CLIENT_ID}&scope=${SCOPE}&redirect_uri=${REDIRECT_URI_ENCODE}`;
    window.location.href = authUrl;
}

export async function exchangeCodeForToken(code) {
    const response = await fetch(`${AUTH_SERVER_URL}/oauth2/token`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Authorization": "Basic YmVtbm90cmFiYWxobzpiZW1ub3RyYWJhbGhv"
        },
        body: new URLSearchParams({
            grant_type: "authorization_code",
            code,
            redirect_uri: REDIRECT_URI,
            client_id: CLIENT_ID,
        }),
    });
    console.log(response)
    return response.json();
}

export async function getUserInfo(token) {
    const res = await fetch(`${AUTH_SERVER_URL}/userinfo`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
}