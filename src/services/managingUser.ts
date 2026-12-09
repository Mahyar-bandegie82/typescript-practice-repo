import type { userDB, user } from "../types/type.js";
import {
    readFile,
    writeFile,
    mkdir,
    readdir,
    stat,
    access,
} from "node:fs/promises";
import {
    checkIfFileExists,
    generateDirectoryIfNotExists,
} from "./util/fileManager.js";
import { usersSet } from "../datasets/userdataset.js";

export async function addAllUsers(users: userDB): Promise<userDB | void> {
    try {
        const path = "./src/databases/users.json";
        const fileExists = await checkIfFileExists(path);
        let data: userDB;
        if (!fileExists) {
            await generateDirectoryIfNotExists("./src/databases", "users.json");
            await writeFile(path, JSON.stringify(users, null, 4), {
                encoding: "utf-8",
            });
        } else {
            await writeFile(path, JSON.stringify(users, null, 4), {
                encoding: "utf-8",
            });
            const usersData = await readFile(path, { encoding: "utf-8" });
            data = JSON.parse(usersData);
            return data;
        }
    } catch (error) {
        console.error("Error occurred while adding all users:", error);
    }
}

type filterUserByType = "userName" | "email" | "age" | "phoneNumber";
export async function filterUserBy<userPropType extends filterUserByType>(filterby: userPropType, value: user[userPropType]): Promise<user | userDB | void> {
    try {
        const path = "./src/databases/FILTERED-users.json";
        const fileExists = await checkIfFileExists(path);
        if (!fileExists) {
            await generateDirectoryIfNotExists("./src/databases", "FILTERED-users.json");
        }
        const usersData = await readFile("./src/databases/users.json", { encoding: "utf-8" });
        const users: userDB = JSON.parse(usersData);
        const filteredData = users.filter((user) => user[filterby] === value);
        await writeFile(path, JSON.stringify(filteredData, null, 4), {
            encoding: "utf-8",
        });
        return filteredData;
    } catch (error) {
        console.error("Error occurred while filtering users:", error);
    }
}

export async function deleteUserBy<userPropType extends filterUserByType>(filterby: userPropType, value: user[userPropType]): Promise<void> {
    try {
        const usersData = await readFile("./src/databases/users.json", { encoding: "utf-8" });
        const users: userDB = JSON.parse(usersData);
        const updatedUsers = users.filter((user) => user[filterby] !== value);
        await writeFile("./src/databases/users.json", JSON.stringify(updatedUsers, null, 4), {
            encoding: "utf-8",
        });
    } catch (error) {
        console.error("Error occurred while deleting user:", error);
    }
}
