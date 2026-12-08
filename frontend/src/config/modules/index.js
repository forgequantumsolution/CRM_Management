// Registry of config-driven modules. Each file describes one module's form, dashboard, table and actions.
import attendance from './attendance'
import beatPlanning from './beat-planning'
import campaigns from './campaigns'
import cardScanner from './card-scanner'
import clients from './clients'
import employees from './employees'
import expenses from './expenses'
import forms from './forms'
import knowledge from './knowledge'
import meetings from './meetings'
import mom from './mom'
import tasks from './tasks'
import tickets from './tickets'
import users from './users'
import visitors from './visitors'
import visits from './visits'

export const MODULE_CONFIGS = {
  employees, attendance, 'beat-planning': beatPlanning, tasks, tickets, visits, clients, expenses, campaigns, forms,
  knowledge, meetings, mom, 'card-scanner': cardScanner, visitors, users,
}
