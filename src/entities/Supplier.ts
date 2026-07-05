export class Supplier {

    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: Date;

    constructor(
        id: string,
        name: string,
        email: string,
        phone: string
    ) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.createdAt = new Date();

    }

}