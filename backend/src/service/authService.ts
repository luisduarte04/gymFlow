import {prisma} from "../database/db"

const login = (data: {email: string, password: string}) => {
    prisma.user.count()
}
export default {login}