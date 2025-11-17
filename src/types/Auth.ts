
export type Register = {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    role?: string;
}

export type Login = {
    email: string;
    password: string;
}