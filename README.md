# test-rag (Fullstack LLM + RAG + OCR Case Study)

โปรเจคศึกษา Fullstack LLM (NestJS + TypeORM + PostgreSQL 18 + `pgvector`) โดยรันโมเดลเองผ่าน Colab (`Typhoon OCR V2` + `BAAI/bge-m3` 1024-dim + `Qwen2.5-1.5B-Instruct`)

---

## วิธีรัน Database (Docker Compose)

ส่ง `--env-file` เพื่อให้ Docker Compose แทนค่า `${DB_*}` ได้ครบ:

```powershell
# สำหรับ dev
docker compose --env-file ./env/.env.dev up -d

# สำหรับ prod
$env:ENV="prod"; docker compose --env-file ./env/.env.prod up -d
```

รัน NestJS (โหมด dev จะเปิด `synchronize: true` และสร้าง extension `vector` + ตารางทั้งหมดให้อัตโนมัติ):

```powershell
npm run start:dev
```

---

## โครงสร้าง NestJS Modules

```text
src/
├── document/       # เอกสารและ Chunk + Vector สำหรับ RAG
├── chat/           # ห้องแชทและประวัติข้อความ (คุยทั่วไป + RAG)
├── prompt/         # เก็บ Prompt Template + Version
└── activity-log/   # Log การทำงานของ OCR / Embedding / LLM
```

---

## สรุป Database (6 ตาราง — PK เป็น `uuid` แบบ UUIDv7 สร้างจากฝั่ง App)

| ตาราง | หน้าที่หลัก | คอลัมน์สำคัญ |
|---|---|---|
| **`documents`** | ตารางหลักเก็บไฟล์ 1 ไฟล์ | `filename`, `file_hash` (กันอัปโหลดซ้ำ), `page_count`, `raw_content`, `embedding_model`, `status` |
| **`document_chunks`** | ตารางรองหั่นเนื้อหาเอกสารเป็นท่อน + เก็บ Vector | `document_id` (FK), `chunk_index`, `page_number` (ไว้อ้างอิงหน้า), `content`, `embedding` (`vector(1024)`), `metadata` (`jsonb`) |
| **`chat_sessions`** | ห้องแชท 1 ห้อง = 1 บทสนทนา | `title`, `mode` (`chat` / `rag`), `prompt_id` (FK), `updated_at` |
| **`chat_messages`** | ข้อความทีละบรรทัดในห้องแชท | `session_id` (FK), `role` (`system`/`user`/`assistant`), `content`, `sources` (`jsonb` เก็บ chunk อ้างอิงของ RAG) |
| **`prompts`** | จัดการ Prompt Template แยกจากโค้ด | `name`, `type` (`ocr`/`rag`/`chat`/`analyze`), `content`, `version`, `is_active` |
| **`activity_logs`** | บันทึกการใช้งาน & วัดผลโมเดลทั้งระบบ | `action_type`, `model`, `ocr_page`, `ocr_confidence`, `token_input`, `token_output`, `analyzed_confidence`, `finish_reason`, `duration_ms`, `status`, `error_message`, `activity_date` |

### ความสัมพันธ์ & กฎการลบ (Delete Rules)

```mermaid
erDiagram
    documents ||--o{ document_chunks : "CASCADE"
    prompts ||--o{ chat_sessions : "SET NULL"
    chat_sessions ||--o{ chat_messages : "CASCADE"
    documents ||--o{ activity_logs : "SET NULL"
    chat_sessions ||--o{ activity_logs : "SET NULL"
    prompts ||--o{ activity_logs : "SET NULL"
```

- **`CASCADE`** (`documents` → `document_chunks`, `chat_sessions` → `chat_messages`): ลบตัวแม่แล้วลบลูกทิ้งตาม ไม่ให้ข้อมูลค้าง
- **`SET NULL`** (ฝั่ง `activity_logs` และ `prompts`): ลบเอกสารหรือห้องแชทแล้ว **ไม่ลบ Log ทิ้ง** เพื่อเก็บสถิติ token / เวลา / confidence ไว้ครบ
