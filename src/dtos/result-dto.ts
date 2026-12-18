export interface ResultDto<T> {
    data?: T | null
    message?: string
    success: boolean
}