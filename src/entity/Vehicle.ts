import { Entity, Column,PrimaryGeneratedColumn, ManyToOne, JoinColumn  }  from "typeorm"
import { Driver } from "./Driver.js"

@Entity()

// vehicle class
export class Vehicle {
    
    // vehicle id
    @PrimaryGeneratedColumn("uuid")
    id!: string

    // reference to driver class as a foreign key
    @ManyToOne(() => Driver , { nullable: false })
    @JoinColumn({ name: "driverId" })
    driver!: Driver;

    // vehicle model
    @Column("varchar")
    vehicleModel: string

    // vehicle license plate
    @Column("varchar")
    licensePlate: string

    // vehicle color
    @Column("varchar")
    color: string
}












