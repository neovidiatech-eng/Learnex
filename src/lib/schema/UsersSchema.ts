import{z} from'zod';


export const UsersSchema =z.object({
    id:z.string(),
    name:z.string().min(3,'Name must be at least 3 characters'),
    email:z.string().email('Email is invalid'),
    role:z.enum(["Admin","Teacher","Student"]),
    status:z.enum(["Active","Inactive","Pending"]),
    joined:z.string(),
})

export type UsersFormValues = z.infer<typeof UsersSchema>