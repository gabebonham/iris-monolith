export interface ResultDto<T> {
    data?:T
    message?:string
    success:boolean
}