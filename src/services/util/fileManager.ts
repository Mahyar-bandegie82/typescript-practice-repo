import {writeFile, mkdir, readdir, stat} from 'node:fs/promises';

const path = './src/databases/users.json'
export async function checkIfFileExists(filePath: string): Promise<boolean> {
    try{
        const info = await stat(filePath)
        return info.isFile()
    } catch (error) {
        console.error('Error occurred while checking if file exists:', error);
        return false;
    }
}

export async function generateDirectoryIfNotExists(dirPath: string, fileName: string): Promise<string | string[] | void> {
    try {
        const exixst = await checkIfFileExists(dirPath)
        if (!exixst) {
            await mkdir(dirPath, { recursive: true });
            await writeFile(`${dirPath}/${fileName}`, JSON.stringify([]))
            return await readdir(dirPath)
        } else {
            console.log(`Directory already exists at: ${dirPath}`);
            return 'directory already exists'
        }
    } catch (error) {
        console.error('Error occurred while generating directory:', error);
    }
}

