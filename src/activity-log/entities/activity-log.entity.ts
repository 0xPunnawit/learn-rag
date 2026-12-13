import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { ChatSessionEntity } from '../../chat/entities/chat-session.entity';
import { DocumentEntity } from '../../document/entities/document.entity';
import { PromptEntity } from '../../prompt/entities/prompt.entity';

export enum ActivityActionType {
  OCR = 'ocr',
  EMBED = 'embed',
  CHAT = 'chat',
  RAG_CHAT = 'rag_chat',
  ANALYZE = 'analyze',
}

export enum ActivityStatus {
  SUCCESS = 'success',
  FAILED = 'failed',
}

@Entity('activity_logs')
export class ActivityLogEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Index()
  @Column({ name: 'action_type', type: 'varchar', length: 32 })
  actionType: ActivityActionType;

  @Column({ type: 'varchar', length: 120, nullable: true })
  model: string | null;

  @Column({ name: 'ocr_page', type: 'int', nullable: true })
  ocrPage: number | null;

  @Column({ name: 'ocr_confidence', type: 'float', nullable: true })
  ocrConfidence: number | null;

  @Column({ name: 'token_input', type: 'int', nullable: true })
  tokenInput: number | null;

  @Column({ name: 'token_output', type: 'int', nullable: true })
  tokenOutput: number | null;

  @Column({ name: 'analyzed_confidence', type: 'float', nullable: true })
  analyzedConfidence: number | null;

  @Column({ name: 'finish_reason', type: 'varchar', length: 32, nullable: true })
  finishReason: string | null;

  @Column({ name: 'duration_ms', type: 'int', nullable: true })
  durationMs: number | null;

  @Index()
  @Column({ type: 'varchar', length: 16, default: ActivityStatus.SUCCESS })
  status: ActivityStatus;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage: string | null;

  @Index()
  @Column({ name: 'document_id', type: 'uuid', nullable: true })
  documentId: string | null;

  @ManyToOne(() => DocumentEntity, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'document_id' })
  document: DocumentEntity | null;

  @Index()
  @Column({ name: 'chat_session_id', type: 'uuid', nullable: true })
  chatSessionId: string | null;

  @ManyToOne(() => ChatSessionEntity, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'chat_session_id' })
  chatSession: ChatSessionEntity | null;

  @Index()
  @Column({ name: 'prompt_id', type: 'uuid', nullable: true })
  promptId: string | null;

  @ManyToOne(() => PromptEntity, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'prompt_id' })
  prompt: PromptEntity | null;

  @Index()
  @CreateDateColumn({ name: 'activity_date', type: 'timestamptz' })
  activityDate: Date;
}
