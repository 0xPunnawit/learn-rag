import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { DocumentChunkEntity } from './document-chunk.entity';

export enum DocumentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
}

@Entity('documents')
export class DocumentEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ type: 'varchar', length: 255 })
  filename: string;

  @Column({ name: 'content_type', type: 'varchar', length: 120, nullable: true })
  contentType: string | null;

  @Index()
  @Column({ name: 'file_hash', type: 'varchar', length: 64, nullable: true })
  fileHash: string | null;

  @Column({ name: 'page_count', type: 'int', default: 0 })
  pageCount: number;

  @Column({ name: 'raw_content', type: 'text', nullable: true })
  rawContent: string | null;

  @Column({ name: 'embedding_model', type: 'varchar', length: 120, nullable: true })
  embeddingModel: string | null;

  @Index()
  @Column({ type: 'varchar', length: 32, default: DocumentStatus.PENDING })
  status: DocumentStatus;

  @OneToMany(() => DocumentChunkEntity, (chunk) => chunk.document)
  chunks: DocumentChunkEntity[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}
