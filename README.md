# FieldForce Pro: Frontend

Workforce automation SaaS frontend built with **React 19 + Vite + Ant Design 6 + Formik/Yup + Tailwind CSS v4** (Tailwind for layout and spacing, antd for every component). No backend yet: login and data are dummy, served through a mock service layer.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

**Demo login:** pick a demo account on the login page (password `demo1234` for all). Use **Switch demo account** in the avatar menu to test each role.

| Account | Role | Data scope |
|---|---|---|
| admin@demo.com | Super Admin | All (locked, full access) |
| anjali@demo.com, priya@demo.com | Manager | Team (self + direct reports) |
| rahul@demo.com, vikram@demo.com | Field Agent | Own records |
| finance@demo.com | Finance | All (expenses, reports) |
| frontdesk@demo.com | Front Desk | All visitors |
| hr@demo.com | HR | All (team, attendance, users) |
| amit@demo.com | Technician | Own tickets (assigned / raised) |
| neha@demo.com | Field Agent | Suspended (blocked at login) |
| sneha@demo.com | Field Agent | Invited (activates on first login) |

## Plan & status

| Phase | Scope | Status |
|---|---|---|
| 1. Foundation | Vite, Tailwind theme (gold / black / white), routing, folder structure | ✅ |
| 2. Design system | Reusable UI kit in `src/components/ui` | ✅ |
| 3. Landing page | Hero, pain points, all features, how it works, AI suite, testimonials, FAQ, footer | ✅ |
| 4. Auth (dummy) | Login, protected `/app/*` routes, logout | ✅ |
| 5. Form engine | `DynamicForm`: 20+ field types, validation, conditional fields, line items, file/photo, GPS, rating, OCR | ✅ |
| 6. Data layer | localStorage store seeded with demo data, REST-shaped `services/api.js`, live hooks | ✅ |
| 7. Modules | 18 modules: each has a live dashboard, records table, create/edit form, detail page, status actions and activity log | ✅ |
| 8. Visitor management | QR passes (print/WhatsApp), camera QR scanner, check-in/out, public kiosk `/kiosk` | ✅ |
| 9. Extras | Form builder, Analytics with CSV exports, global search (`/`), toasts, confirm dialogs, reset demo data | ✅ |
| 10. Competitor analysis | [docs/COMPETITOR_ANALYSIS.md](docs/COMPETITOR_ANALYSIS.md) | ✅ |
| 11. Live tracking | Real map: pick an employee → fetch location → fly to them, today's route, accuracy, speed, battery; live pings; map styles | ✅ |
| 12. Access control | Users & Access, Roles & Permissions (matrix + data scope), Settings, Audit Log; enforced in service layer + UI | ✅ |
| 13. Maintenance workflow | Tickets: approve → assign → resolve → verify → certify, SLA, queues, board, certificate | ✅ |
| 14. Next | Notifications, dark mode, i18n, automated tests | ⏳ |
| 15. Backend | Swap `services/api.js` to `http()` calls; real JWT auth, file uploads, OCR/AI endpoints | ⏳ |

## Routes

| Path | Page |
|---|---|
| `/` | Landing page |
| `/login` | Login (dummy) |
| `/kiosk` | Public visitor self check-in (shows a QR pass) |
| `/app/dashboard` | Main dashboard |
| `/app/tracking` · `/app/assistant` · `/app/reports` | Live map · AI assistant · Analytics |
| `/app/visitors/scan` | Front-desk QR scanner |
| `/app/forms/new`, `/app/forms/:id` | Form builder · fill form & see responses |
| `/app/:module` | Module dashboard and records table |
| `/app/:module/new`, `/app/:module/:id`, `/app/:module/:id/edit` | Create · detail · edit (any module) |

## Structure

```
src/
  config/modules/   One file per module: form schema, stats, charts, columns, filters, status actions
  components/
    ui/             Design system (Button, Card, DataTable, Chart, Modal, Tabs, Dropdown…)
    form/           DynamicForm engine + field types
    app/            App pieces: cell renderers, FieldValue, detail panels, VisitorPass, QrScanner, GlobalSearch…
    landing/        Landing page sections
  pages/            Landing, Login, Kiosk; app/ (Dashboard, Reports, FormBuilder, VisitorScanner, records/*)
  services/         api.js (the only data entry point), store.js (local DB), sideEffects.js (cross-module automation)
  hooks/            useResource / useRecord: live data that updates on every change
  lib/              validation, metrics engine, formatting, CSV, icons, cn()
  data/             brand, module registry, landing copy, seed data
```

## Access control (RBAC)

- **Permissions** per module × action: View, Create, Edit, Delete, Approve, Export. The matrix lives in `src/config/access.js` (`PERMISSION_MATRIX`).
- **Roles** (Administration › Roles & Permissions): name, colour, landing page, **data scope** (All / My team / Own records) and the permission matrix. Super Admin is a locked system role. Changes apply immediately to every user with the role.
- **Users** (Administration › Users & Access): login accounts linked to an employee record (required for Team/Own scope), with role, status (Invited / Active / Suspended), 2FA and password reset. Create a login straight from an employee's profile.
- **Enforced in two layers.** `src/services/api.js` plays the backend: it checks permission and scope on every list, get, create, update and delete, and throws `ForbiddenError` (403). The UI uses `useAccess().can(module, action)`, `<Can>` and `<RequireAccess>` to hide menus, buttons and row actions and to show a 403 page. **When the real backend is built, it must enforce the same rules server-side.**
- **Data scope:** `OWNER_KEYS` says which field links a record to a person (e.g. `expenses.employee`). Owner dropdowns only offer people inside your scope.
- **Audit log** (Administration › Audit Log): sign-ins, creates, updates, approvals, deletions, role and settings changes.
- **Settings** (Administration › Settings): company, working hours, attendance, tracking (drives the live map ping interval), expenses, visitors (kiosk on/off), notifications, security.

## Maintenance & ticket workflow

```
Raised → Pending Approval → Approved → Assigned → In Progress (⇄ On Hold) → Resolved → Verified → Certified & Closed
                     ↘ Rejected                                        verification fails ↘ Reopened → rework
```

- Defined declaratively in `src/config/modules/tickets.js` (`workflow.transitions`): each step has `from` states, a `permission` (approve / assign / resolve / verify / certify), an optional Formik `form`, an optional `guard`, and a `patch`. Any module can opt in to a workflow the same way.
- Enforced by `api.transition()` (backend contract: `POST /:resource/:id/transitions/:key`): valid current state, permission, data scope and guards.
- Guards (segregation of duties): no self-approval, only the assigned technician can start, hold or resolve, and the resolver can't verify their own work. Tickets can't be edited after approval.
- SLA from priority (Critical 4h · High 24h · Medium 3d · Low 7d), shown as due, overdue, met or breached.
- UI: workflow tracker with who and when, action modals, "Awaiting my action" / "Raised by me" / "Assigned to me" queues, Kanban board, printable Certificate of Completion with QR, full audit trail.

## UI & forms stack

| Concern | Library | Where |
|---|---|---|
| Components | **Ant Design 6** (Layout, Menu, Table, Form.Item, Select, DatePicker, Upload, Steps, Descriptions, Timeline, Modal, message…) | `src/components/ui/*` wraps antd with brand defaults |
| Theme | antd `ConfigProvider` tokens: gold `#d4af37`, black `#0a0a0a`, white | `src/theme/antdTheme.js` |
| Forms | **Formik** for state, **Yup** for validation (schema generated from field configs) | `src/components/form/*`, `src/lib/formSchema.js` |
| Layout & spacing | Tailwind CSS v4 | antd styles sit in `@layer antd`, so Tailwind utilities can override them (`src/index.css`) |
| Toasts / confirm | antd `App` → `message`, `modal.confirm` via `useUI()` | `src/context/UIContext.jsx` |
| Charts | Recharts (antd has no chart components), lazy-loaded | `src/components/ui/Chart.jsx` |
| Maps | Leaflet + react-leaflet, lazy-loaded. Tiles: Esri Streets/Dark/Satellite and OpenStreetMap (no key) | `src/components/map/*`; change providers in `tiles.js` |

**Writing a one-off form** outside the schema engine: use `<Formik>` + a Yup schema + antd `Form.Item` (see `pages/Login.jsx` and `components/landing/CTA.jsx`).

## How it's built to be reused

- **One schema, every screen.** A module is one config file. Its `form` drives the create/edit page *and* the detail page. `stats` and `charts` are evaluated live by `lib/metrics.js`. `columns` (with `type`: status, currency, date, avatar, progress…) drive the table. `actions` (e.g. Approve → `{ status: 'Approved' }`, when `status: 'Pending'`) become buttons on the detail page.
- **Field config:** `{ name, label, type, required, options | optionsFrom, default ('today' | 'now' | 'currentUser' | 'code:VP'), showIf: { field, equals | in | notEquals }, min, max, pattern, validate(v, all), span, help }`.
- **UI kit:** brand wrappers over antd (`Button variant="dark"`, `DataTable`, `StatusBadge`…), each with a stable API. To restyle, change `theme/antdTheme.js` once instead of every page.
- **Data access** only goes through `services/api.js` via `useResource` / `useRecord`, so a backend swap doesn't touch pages.

### Add a new module
1. Add it to `MODULES` (and a `SIDEBAR_GROUPS` group) in `data/modules.js`.
2. Create `config/modules/<slug>.js` and register it in `config/modules/index.js`.
3. Optionally add seed rows in `data/seed.js` and a detail panel in `components/app/detailExtras.jsx`.

It then appears on the landing page and in the sidebar, and gets its dashboard, table, form and detail page. Icon names used in configs must be listed in `lib/icons.js`.

### Connect the backend
Set `VITE_API_URL` (see `.env.example`). The location contract is documented on `api.getLocation()`: `GET /employees/:id/location`; push live pings over WebSocket instead of the demo timer. Then replace the method bodies in `services/api.js` with `http()` calls, e.g. `list: (r) => http('/' + r)`. Move `services/sideEffects.js` logic server-side. Replace `login()` in `AuthContext` and store the token as `ffp_token`.
