# AWS SAA-C03 Knowledge Hub

Trang web **ghi chú & chia sẻ kiến thức** ôn thi chứng chỉ **AWS Certified Solutions Architect — Associate (SAA-C03)**. Không phải khoá học — đây là knowledge base cá nhân tổng hợp lại nội dung học được để dùng lại và chia sẻ cho anh em đi sau.

Built với Next.js 16, TypeScript, Tailwind CSS v4 và shadcn-style UI.

![SAA-C03](https://img.shields.io/badge/AWS-SAA--C03-FF9900?logo=amazonaws&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Tính năng

- **Ghi chú kiến thức** (`/notes`): bộ notes tự curate theo 10 chủ đề AWS (Foundations, Compute, Storage, Networking, Database, Security, Integration, Observability, Migration & DR, Cost & Governance) với heading, bullet list và callout (tip/warning/info).
- **Roadmap ôn thi** (`/roadmap`): dàn ý toàn bộ chủ đề cần nắm cho SAA-C03 dựa trên syllabus thực tế. Tick ✓ mục đã tự tin, lưu tiến độ trong `localStorage`.
- **Cheat Sheet** (`/cheatsheet`): 17 dịch vụ cốt lõi (S3, EC2, EBS, EFS, VPC, IAM, RDS, DynamoDB, ELB, ASG, Lambda, SQS, SNS, CloudFront, Route 53, KMS, CloudWatch) với key points, specs, use cases & exam tips.
- **Architecture Diagrams** (`/diagrams`): 7 sơ đồ kiến trúc kinh điển dựng bằng Mermaid, auto theme theo dark/light.
- **Quiz tự luyện** (`/quiz`): 6 bộ trắc nghiệm theo chủ đề, chấm điểm + giải thích từng câu.
- **Full-text search** (`/search`): index notes + cheat sheet + diagrams, chạy client-side với Fuse.js.
- **Dark / Light mode** (`next-themes`).
- **Responsive**, sidebar ẩn trên mobile.

## Tech Stack

- [Next.js 16 App Router](https://nextjs.org/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (zero config, `@theme inline`)
- shadcn-style UI primitives trên Radix UI (Accordion, Tabs, Progress, Dialog…)
- [Fuse.js](https://fusejs.io/) cho search
- [Mermaid](https://mermaid.js.org/) cho diagrams
- `next-themes`, `lucide-react`

## Chạy local

Yêu cầu **Node.js ≥ 20** và `npm`.

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

### Build production

```bash
npm run build
npm run start
```

## Cấu trúc thư mục

```
src/
├─ app/
│  ├─ layout.tsx              # Layout gốc (Theme + Sidebar + Header)
│  ├─ page.tsx                # Homepage
│  ├─ notes/                  # Notes index + notes/[slug]
│  ├─ roadmap/                # Dàn ý ôn thi (checklist)
│  ├─ cheatsheet/             # Cheat sheet các dịch vụ
│  ├─ diagrams/               # Mermaid diagrams
│  ├─ quiz/                   # Quiz index + quiz/[slug]
│  └─ search/                 # Full-text search
├─ components/                # UI & feature components
│  └─ ui/                     # shadcn-style primitives
├─ data/
│  ├─ notes.ts                # ★ Notes curate theo topic (phần chính)
│  ├─ cheatsheet.ts           # Cheat sheet data
│  ├─ diagrams.ts             # Mermaid charts
│  ├─ quiz.ts                 # Quiz sets
│  ├─ course.ts               # Syllabus roadmap (auto-gen từ JSON)
│  └─ types.ts                # Types
├─ lib/
│  ├─ course.ts               # Helpers cho roadmap
│  ├─ progress.ts             # Hook useProgress (localStorage) cho roadmap check
│  └─ utils.ts                # cn(), slugify()
└─ scripts/build-course.js    # Regenerate course.ts từ syllabus JSON
```

## Regenerate syllabus roadmap

Syllabus dùng cho `/roadmap` được generate từ file JSON. Nếu có syllabus mới:

```bash
node scripts/build-course.js
```

## Đóng góp nội dung

Phần giá trị nhất là **ghi chú kiến thức**. Để thêm / chỉnh:

- **Notes**: sửa `src/data/notes.ts` — mỗi note có `slug`, `topic`, `summary`, `tags` và mảng `sections` gồm heading + paragraphs / bullets / callout.
- **Cheat sheet**: thêm item trong `src/data/cheatsheet.ts`.
- **Diagram**: thêm `DiagramDef` trong `src/data/diagrams.ts` (cú pháp Mermaid).
- **Quiz**: thêm `QuizSet` trong `src/data/quiz.ts`.

Sau khi sửa file data, Next.js dev sẽ hot-reload ngay.

## Lưu ý

- Roadmap check ✓ lưu trong `localStorage` key `aws-saa:progress:v1`. Xoá storage = reset.
- Trang chạy hoàn toàn static (App Router + SSG), có thể deploy lên Vercel / Netlify / Cloudflare Pages / GitHub Pages.
- Nội dung hoàn toàn là **ghi chú tự viết**, không reproduce nội dung khoá học nào.

## License

MIT — tự do dùng cho mục đích học tập cá nhân.
