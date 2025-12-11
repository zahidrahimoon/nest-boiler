import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserRole } from '../user.types';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false }) 
  fname: string;

  @Column({ nullable: false }) 
  lname: string;

  @Column({ unique: true, nullable: false }) 
  email: string;

  @Column({ nullable: false }) 
  password: string;

  @Column({ nullable: true , default: UserRole.User}) 
  role: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
