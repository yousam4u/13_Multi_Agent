# YouDefine Platform Database Design

> 정본 문서. Supabase 프로젝트: `AfterSchool-Pro` (ref `arhykgctsixmgtvntlrj`) 재사용 — DECISIONS D-14.
> 기존 방과후 테이블(schools, students, attendance, class_sessions, annual_plans, holidays, doc_jobs, semester_evaluations, youth_center_records, school_documents, video_projects, action_ledger)과 이름이 겹치지 않도록 아래 테이블명을 유지한다.

## 1. 설계 원칙
- 핵심 운영 데이터는 정규화한다.
- 공개 데이터와 관리자 데이터를 동일 테이블에서 visibility로 제어할 수 있다.
- 민감정보는 최소 수집한다.
- 모든 관리자 테이블은 RLS 적용을 기본으로 한다.
- 외부 앱의 도메인 특화 데이터는 억지로 통합하지 않는다. (같은 Supabase 프로젝트 안에 있어도 FK로 엮지 않는다.)
- 마이그레이션은 `supabase/migrations/*.sql`로 관리하고 GitHub에 커밋한다.

## 2. Phase 1 핵심 테이블

### profiles
- id uuid PK
- user_id uuid UNIQUE
- display_name text
- role text
- bio text
- avatar_url text
- created_at timestamptz
- updated_at timestamptz

### qualifications
- id uuid PK
- profile_id uuid FK
- name text
- issuer text
- grade text
- acquired_date date
- expires_date date nullable
- credential_number text nullable
- category text
- description text
- evidence_url text nullable
- is_featured boolean
- visibility text
- sort_order int
- created_at timestamptz
- updated_at timestamptz

### activities (활동·경력, D-05)
- id uuid PK
- profile_id uuid FK
- title text
- activity_type text  — 권장값: position(직책) / award / press(기자·저술) / research / advisory / speaking / other
- organization text
- started_at date
- ended_at date nullable
- description text
- link_url text nullable
- is_featured boolean
- visibility text
- sort_order int
- created_at timestamptz
- updated_at timestamptz

### institutions
- id uuid PK
- name text
- institution_type text  — 권장값(D-09): school / education_office / university / public / company / edu_institute / academy / research / other
- region text
- address text
- website_url text
- contact_name text
- contact_email text
- contact_phone text
- notes text
- created_at timestamptz
- updated_at timestamptz

### lectures
- id uuid PK
- title text
- slug text UNIQUE
- institution_id uuid FK nullable
- lecturer_profile_id uuid FK
- lecture_type text  — 권장값: lecture / workshop / afterschool / training / consulting
- category text  — EDUCATION 슬러그 고정(D-08): generative-ai / ai-convergence / canva / notion / vibe-coding / drone / training / institution
- description text
- target_audience text
- expected_attendees int
- actual_attendees int
- start_at timestamptz
- end_at timestamptz
- location text
- delivery_mode text
- fee numeric
- travel_cost numeric
- material_cost numeric
- other_cost numeric
- payment_status text
- visibility text
- status text
- created_at timestamptz
- updated_at timestamptz

### lecture_attendees
- id uuid PK
- lecture_id uuid FK
- name text
- email text nullable
- phone text nullable
- organization text nullable
- notes text
- created_at timestamptz

### lecture_attendance
- id uuid PK
- lecture_id uuid FK
- attendee_id uuid FK
- session_date date
- status text
- checked_at timestamptz nullable

### lecture_materials
- id uuid PK
- lecture_id uuid FK
- title text
- material_type text
- file_url text nullable
- external_url text nullable
- visibility text
- created_at timestamptz

### lecture_reviews
- id uuid PK
- lecture_id uuid FK
- reviewer_name text nullable
- rating numeric nullable
- content text
- visibility text
- created_at timestamptz

### lecture_surveys
- id uuid PK
- lecture_id uuid FK
- response_json jsonb
- created_at timestamptz

### lecture_evidence
- id uuid PK
- lecture_id uuid FK
- evidence_type text
- title text
- file_url text
- notes text
- created_at timestamptz

### inquiries
- id uuid PK
- inquiry_type text  — lecture / project / collaboration / general (D-06)
- name text
- organization text nullable
- email text
- phone text nullable
- subject text
- message text
- status text
- created_at timestamptz
- updated_at timestamptz

## 3. Phase 2+ 테이블 후보
- contents
- content_categories
- content_tags
- social_accounts
- social_jobs
- social_publish_logs
- agents
- agent_runs
- agent_tools
- knowledge_documents
- wiki_pages
- wiki_versions
- knowledge_entities
- projects
- finance_records

## 4. 공통 상태값 권장

### profiles.role
- admin
- super_admin
- (향후) member / editor / manager

### visibility
- private
- public
- unlisted

### lecture status
- draft
- scheduled
- in_progress
- completed
- cancelled

### payment status
- pending
- invoiced
- paid
- cancelled

### inquiry status
- new
- reviewed
- consulting
- active
- completed
- on_hold

### wiki status
- draft
- review
- official
- archived

## 5. RLS 기본 정책
- PUBLIC: visibility = 'public' 데이터만 SELECT
- ADMIN: 인증된 admin role만 CRUD
- service_role: 서버 전용 작업
- 개인 연락처/문의/증빙자료는 public SELECT 금지
- inquiries만 anon INSERT 허용(공개 문의 폼). 나머지 테이블 anon 쓰기 금지
- admin 판별은 `profiles.role IN ('admin','super_admin')`을 보는 `is_admin()` 함수로 통일

## 6. 공개 페이지 연결
- qualifications.visibility='public' → About/Profile
- activities.visibility='public' → About/Career
- lectures.category → /education/{category} 페이지 "교육 사례" 섹션
- lectures.visibility='public' AND status='completed' → Career/Portfolio
- lecture_reviews.visibility='public' → 교육 사례/후기
