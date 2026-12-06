import {addAllUsers, filterUserBy} from "./services/managingUser.js";
import {checkIfFileExists , generateDirectoryIfNotExists} from "./services/util/fileManager.js";
import {usersSet} from "./datasets/userdataset.js";

// console.log(await checkIfFileExists('./src/databases/users.json'))

// console.log(await generateDirectoryIfNotExists('./src/databases', 'users.json'))

// console.log(await addAllUsers(usersSet))

console.log(await filterUserBy("age", 33))
