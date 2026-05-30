export interface IStudent {
    fname: string;
    lname: string;
    email: string;
    contact: string;
    stdId: string;
    isActive: boolean;
}
export interface IStudRes{
    msg : string;
    data : IStudent;
}