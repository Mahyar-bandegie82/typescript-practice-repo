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
