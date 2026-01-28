import { db } from "../utils/db.js";


export async function fetchUserById(id) {
    // ❌ Bug: assumes id is a number
    const normalizedId = id.toFixed(0);
    return db.users.find(u => u.id === normalizedId);
}


export async function saveUser(data) {
    const user = { id: Date.now().toString(), ...data };
    db.users.push(user);
    return user;
}
