import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PromptEntity } from '../../prompt/entities/prompt.entity';
import { ChatMessageEntity } from './chat-message.entity';

export enum ChatMode {
  CHAT = 'chat',
  RAG = 'rag',
}

@Entity('chat_sessions')
export class ChatSessionEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  title: string | null;

  @Column({ type: 'varchar', length: 16, default: ChatMode.CHAT })
  mode: ChatMode;

  @Index()
  @Column({ name: 'prompt_id', type: 'uuid', nullable: true })
  promptId: string | null;

  @ManyToOne(() => PromptEntity, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'prompt_id' })
  prompt: PromptEntity | null;

  @OneToMany(() => ChatMessageEntity, (message) => message.session)
  messages: ChatMessageEntity[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
