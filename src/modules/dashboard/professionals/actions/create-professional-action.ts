'use server'
import { getCurrentUser } from "@/lib/get-current-user";
import { createProfessionalSchema } from "../schema/create-professional-schema";
import { postProfessional } from "@/src/services/professionals-service";
import { postUser } from "@/src/services/users-service";
import bcrypt from 'bcryptjs'

export async function createProfessionalAction(
    prevState: { success: boolean; error?: string },
    formData: FormData
) {
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        documentNumber: formData.get('documentNumber'),
        councilNumber: formData.get('councilNumber'),
        councilState: formData.get('councilState'),
        password: formData.get('password'),
        phone: formData.get('phone'),
        professionalTypeId: formData.get('professionalTypeId')
    }
    const validation = createProfessionalSchema.safeParse(data)

    if (!validation.success) {
        return {
            success: false,
            message: validation.error.issues.map(issue => issue.message).join('\n')
        }
    }

    const payload = await getCurrentUser()

    const {
        documentNumber,
        name,
        email,
        councilNumber,
        councilState,
        password,
        professionalTypeId,
        phone
    } = validation.data

    const user = await postUser({
        clinicId: payload?.clinicId!,
        email,
        name,
        password: await bcrypt.hash(password, 12),
        phone
    })

    await postProfessional({
        clinicId: payload?.clinicId!,
        documentNumber,
        councilNumber,
        councilState,
        isActive: true,
        professionalTypeId,
        userId: user!.id
    })

    return {
        success:true
    }
}