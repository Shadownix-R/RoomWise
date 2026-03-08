import puter from "@heyputer/puter.js";

export const signIn=async () => await puter.auth.signIn();
export const signOut=async () => await puter.auth.signOut();
export const getCurrecntUser = async () => {
    try {
        return await puter.auth.getUser();
    } catch {
        return null;
    }
}