-- Initial portfolio records. Review and confirm the client names, project facts,
-- and outcomes before publishing them publicly.
insert into public.projects
  (slug, name, subtitle, industry, kind, problem, solution, modules, stack, outcomes, accent, preview, published)
values
  (
    'mututsvafsms', 'MUTUTSVA FSMS', 'Fuel Station Management System', 'Fuel & Energy', 'UNIFYX-built system',
    'A fuel station operation juggling pump sales, tank stock, multiple shifts and attendants, with end-of-shift reconciliation and head-office reporting dependent on manual records.',
    'A purpose-built system to capture sales, stock and shift activity together, with stock monitoring, reconciliation and management reporting.',
    '["Tank & fuel stock monitoring", "Sales capture by product, pump and attendant", "Shift reconciliation & variance reporting", "Employee & attendant management", "Multi-branch management reporting", "Role-based access & audit trail"]'::jsonb,
    '["Next.js / React", "TypeScript", "PostgreSQL", "Secure authentication & role-based access"]'::jsonb,
    '["Sales, stock and shifts recorded in one system instead of manual records", "Shift variances visible the same day", "Management reports compiled from system data"]'::jsonb,
    '#E8B86D', 'fuel', true
  ),
  (
    'ruzawi-farm', 'RUZAWI FARM', 'Smart Irrigation & Crop Monitoring System', 'Agriculture', 'UNIFYX-built system',
    'Farm crop records, irrigation activity and field operations were difficult to coordinate and track consistently across fields and seasons.',
    'A system bringing field records, crop information and irrigation activity into one organised platform for the farm team.',
    '["Field & crop records", "Irrigation activity monitoring", "Farm operations logging", "Input & inventory records", "Seasonal reporting by field"]'::jsonb,
    '["Next.js / React", "TypeScript", "PostgreSQL", "Responsive field-friendly interface"]'::jsonb,
    '["Farm operations recorded in one structured system", "Irrigation and crop activity visible across fields", "Seasonal records retained for planning"]'::jsonb,
    '#95A673', 'farm', true
  ),
  (
    'unifyx-service-desk', 'UNIFYX SERVICE DESK', 'Repair Job Management System — Demonstration', 'Automotive & Repair Services', 'Demonstration system',
    'Repair workshops can lose time and money when job cards go missing, work is not invoiced, or customers are not updated.',
    'A demonstration showing customer and vehicle booking, job cards, technician assignment, status tracking, parts usage and invoicing.',
    '["Customer & vehicle records", "Job card creation and tracking", "Technician assignment", "Job status pipeline", "Parts issued per job", "Invoice generation from completed jobs"]'::jsonb,
    '["Next.js / React", "TypeScript", "PostgreSQL", "Role-based workshop workflows"]'::jsonb,
    '["Demonstrates a visible job pipeline", "Shows how invoicing can follow completed work", "Illustrates a workshop-load overview"]'::jsonb,
    '#D8875A', 'desk', true
  )
on conflict (slug) do nothing;
