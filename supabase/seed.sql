-- Optional seed data for public website content.

insert into public.course_categories (name, slug, description, sort_order) values
  ('Office & Accounting', 'office-accounting', 'Office automation, accounting, GST, and business tools.', 1),
  ('Programming', 'programming', 'Web development, software basics, and app projects.', 2),
  ('Design & Media', 'design-media', 'Graphic design, brand systems, and social media creatives.', 3),
  ('Networking', 'networking', 'Hardware, LAN, security basics, and troubleshooting.', 4),
  ('Career Skills', 'career-skills', 'Analytics, dashboards, interviews, and workplace readiness.', 5)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

with category_map as (
  select id, slug from public.course_categories
)
insert into public.courses (
  category_id, title, slug, summary, duration, fees, eligibility, syllabus, tools,
  career_opportunities, instructor_name, level, mode, is_featured, is_published
) values
  ((select id from category_map where slug = 'office-accounting'), 'Advanced Diploma in Computer Applications', 'advanced-diploma-computer-applications', 'Complete office productivity, internet, accounting, and project-based computer foundation.', '12 months', 14500, 'Class 10 or above', '["Computer fundamentals","Office productivity","Tally Prime","Cloud collaboration","Capstone project"]', '["Windows","MS Office","Google Workspace","Tally Prime"]', '["Office Executive","Data Entry Operator","Accounts Assistant"]', 'Priya Mohanty', 'Beginner', 'Classroom + labs', true, true),
  ((select id from category_map where slug = 'programming'), 'Full Stack Web Development', 'full-stack-web-development', 'Build production-ready web apps with React, Next.js, Supabase, and deployment workflows.', '9 months', 28500, 'Class 12 or basic programming knowledge', '["HTML CSS accessibility","JavaScript TypeScript Git","React Next.js","Supabase database auth storage","Portfolio deployment"]', '["TypeScript","React","Next.js","Supabase","Vercel"]', '["Frontend Developer","Junior Full Stack Developer","Web Designer"]', 'Rohit Nayak', 'Advanced', 'Hybrid bootcamp', true, true),
  ((select id from category_map where slug = 'design-media'), 'Graphic Design & Digital Media', 'graphic-design-digital-media', 'Create brand systems, social creatives, posters, and professional portfolio presentations.', '6 months', 18500, 'Class 10 or above', '["Design principles","Photoshop","Illustrator","Canva production","Portfolio presentation"]', '["Photoshop","Illustrator","Canva","Figma"]', '["Graphic Designer","Social Media Designer","Creative Assistant"]', 'Ankita Das', 'Intermediate', 'Studio labs', true, true)
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  duration = excluded.duration,
  fees = excluded.fees,
  syllabus = excluded.syllabus,
  tools = excluded.tools,
  career_opportunities = excluded.career_opportunities,
  instructor_name = excluded.instructor_name,
  is_featured = excluded.is_featured,
  is_published = excluded.is_published;

insert into public.faculty (name, title, experience, qualification, focus) values
  ('Priya Mohanty', 'Senior Office Automation Trainer', '9+ years', 'MCA, Certified Tally Trainer', 'ADCA, office productivity, accounting workflows'),
  ('Rohit Nayak', 'Web Development Mentor', '7+ years', 'B.Tech CSE, Full Stack Developer', 'React, Next.js, APIs, deployment, portfolio coaching'),
  ('Ankita Das', 'Creative Design Instructor', '6+ years', 'BFA, Adobe Certified Professional', 'Brand design, social media production, portfolio systems')
on conflict do nothing;

insert into public.notices (title, body, audience, priority) values
  ('May-June batch admission open', 'Applications are open for ADCA, Web Development, Tally GST, Design, and Networking programs.', 'Applicants', 'High'),
  ('Power BI internal assessment schedule', 'Data Analytics students should submit dashboard files before the assessment lab session.', 'Students', 'Medium'),
  ('Certificate distribution update', 'Completed certificates for March assessment batches are available for verification and collection.', 'Alumni', 'Medium')
on conflict do nothing;

insert into public.faq (question, answer, sort_order) values
  ('Does GCTI provide certificates?', 'Yes. Eligible students receive digitally verifiable certificates after completion and assessment.', 1),
  ('Can I apply online?', 'Yes. The admission form supports student details, course selection, passport photo, and Aadhaar upload.', 2),
  ('Is placement support available?', 'Yes. GCTI supports resume reviews, mock interviews, internship guidance, and recruiter updates.', 3)
on conflict do nothing;

insert into public.certificates (certificate_number, student_name, course_title, issued_on, status, qr_payload) values
  ('GCTI-CERT-2026-1007', 'Puja Das', 'Advanced Diploma in Computer Applications', '2026-04-30', 'issued', 'GCTI-CERT-2026-1007'),
  ('GCTI-CERT-2026-1024', 'Rakesh Jena', 'Full Stack Web Development', '2026-05-10', 'issued', 'GCTI-CERT-2026-1024')
on conflict (certificate_number) do update set
  student_name = excluded.student_name,
  course_title = excluded.course_title,
  issued_on = excluded.issued_on,
  status = excluded.status,
  qr_payload = excluded.qr_payload;
