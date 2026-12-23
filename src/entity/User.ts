import { Entity, PrimaryGeneratedColumn,TableInheritance, Column,CreateDateColumn } from "typeorm"

@Entity()
@TableInheritance({ column: { type: "varchar", name: "role" } })
export abstract class User {

    // PrimaryGeneratedColumn for users id, using uuid to generate unique id
    @PrimaryGeneratedColumn("uuid")
    id!: string

    // users first name
    @Column("varchar")
    firstName: string

    // users last name
    @Column("varchar")
    lastName: string

    // users email
    @Column("varchar", { nullable: true })
    emailAddress: string

    // users password
    @Column("varchar")
    password: string

    // user role
    @Column("varchar")
    role: string

    // created account date
    @CreateDateColumn()
    createdAt: Date

    // updated account date
    @Column({ type: "timestamp", nullable: true })
    updatedAt?: Date

    // users status
    @Column("varchar")
    status: string

    // sessionToken management
    @Column({ type: "uuid", default: () => "uuid_generate_v4()", nullable: true })
    sessionToken: string


}
