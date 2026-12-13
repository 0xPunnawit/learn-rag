import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { DocumentEntity } from './document.entity';

export interface DocumentChunkMetadata {
  method?: 'pdf_text' | 'ocr' | 'plain_text';
  [key: string]: unknown;
}

@Entity('document_chunks')
@Index(['documentId', 'chunkIndex'], { unique: true })
export class DocumentChunkEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Index()
  @Column({ name: 'document_id', type: 'uuid' })
  documentId: string;

  @ManyToOne(() => DocumentEntity, (doc) => doc.chunks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'document_id' })
  document: DocumentEntity;

  @Column({ name: 'chunk_index', type: 'int' })
  chunkIndex: number;

  @Column({ name: 'page_number', type: 'int', nullable: true })
  pageNumber: number | null;

  @Column({ type: 'text' })
  content: string;

  /** 1024-dim embedding vector from BAAI/bge-m3 */
  @Column({ type: 'vector', length: 1024, nullable: true })
  embedding: number[] | null;

  @Column({ type: 'jsonb', nullable: true })
  metadata: DocumentChunkMetadata | null;
}
