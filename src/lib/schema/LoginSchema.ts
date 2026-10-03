import {z} from 'zod';


export const getLoginSchema = (t:(key:string, options?:any)=>string)=>z.object({
    email:z.string()
    .min(1,t("validation.required"))
    .email(t("validation.emailOrPhoneInvalid")).or(
        z.string()
        .min(7,t("validation.phoneLength",{count:7}))
        .max(15,t("validation.phoneLength",{count:15}))
        .regex(/^[0-9]+$/,t("validation.emailOrPhoneInvalid"))
    ),
password:z.string()
.min(8,t("validation.passwordLength",{count:8}))
.regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#])[A-Za-z\d@$!%*?&^#]+$/,
        t("validation.passwordComplex")

),
  rememberMe: z.boolean().optional(),
    
})
export type LoginInput = z.infer<ReturnType<typeof getLoginSchema>>;