import { useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Badge as AntBadge, Button, Drawer, Layout, Menu, Modal, Tag } from 'antd'
import { Bell, LogOut, Menu as MenuIcon, PanelLeft, PanelLeftClose, RotateCcw, Shield, UserRoundCog } from 'lucide-react'
import RoleTag from '../components/app/RoleTag'
import GlobalSearch from '../components/app/GlobalSearch'
import AssistantPanel from '../components/app/AssistantPanel'
import { Avatar, Dropdown, Logo } from '../components/ui'
import { DEMO_PASSWORD, useAuth } from '../context/AuthContext'
import { useUI } from '../context/UIContext'
import { getModule, SIDEBAR_GROUPS } from '../data/modules'
import { api } from '../services/api'
import { store } from '../services/store'

const { Sider, Header, Content } = Layout

const itemLabel = (m) => (
  <span className="flex items-center justify-between gap-2">
    {m.short}
    {m.ai && <span className="rounded-full bg-gold-500/15 px-1.5 text-[10px] font-semibold leading-4 text-gold-400">AI</span>}
    {m.isNew && <span className="rounded-full bg-emerald-500/15 px-1.5 text-[10px] font-semibold leading-4 text-emerald-400">NEW</span>}
  </span>
)

/**
 * Sidebar items from the module registry, filtered by the user's View permission.
 * Business groups render as titled groups; Administration is a collapsible sub-menu at the end.
 */
function useMenuItems(collapsed, can) {
  return useMemo(() => SIDEBAR_GROUPS.map((g) => {
    const mods = g.slugs.filter((s) => can(s, 'view')).map(getModule)
    if (!mods.length) return null
    const children = mods.map((m) => ({ key: m.slug, icon: <m.icon className="size-[18px]" />, label: itemLabel(m) }))
    if (g.admin) return { key: 'admin', icon: <Shield className="size-[18px]" />, label: 'Administration', children }
    return { type: 'group', key: g.label, label: collapsed ? null : g.label, children }
  }).filter(Boolean), [collapsed, can])
}

export default function AppLayout() {
  const { user, logout, login, can } = useAuth()
  const { toast, confirm } = useUI()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const items = useMenuItems(collapsed, can)
  const mobileItems = useMenuItems(false, can)
  const selected = pathname.split('/')[2] || 'dashboard'
  const isAdminPage = ['users', 'roles', 'settings', 'audit'].includes(selected)
  const [openKeys, setOpenKeys] = useState(isAdminPage ? ['admin'] : [])
  const [switcher, setSwitcher] = useState(false)
  useEffect(() => { if (isAdminPage) setOpenKeys(['admin']) }, [isAdminPage])

  useEffect(() => {
    window.scrollTo(0, 0)
    // On short screens with Administration expanded, keep the active item visible (scrollbar stays hidden).
    const t = setTimeout(() => document.querySelector('.ant-layout-sider .ant-menu-item-selected')?.scrollIntoView({ block: 'nearest' }), 350)
    return () => clearTimeout(t)
  }, [pathname])

  const go = ({ key }) => { navigate(`/app/${key}`); setMobileOpen(false) }
  const handleLogout = () => { logout(); navigate('/login') }
  // Demo helper: sign in as another account to try each role's access.
  const switchTo = async (u) => {
    setSwitcher(false)
    logout()
    try { await login(u.email, DEMO_PASSWORD); toast(`Signed in as ${u.name}`); navigate('/app') } catch (e) { toast(e.message, 'error'); navigate('/login') }
  }
  const resetData = async () => {
    if (!(await confirm({ title: 'Reset demo data?', message: 'All records you created or edited will be replaced with the original demo data.', confirmLabel: 'Reset' }))) return
    api.resetDemoData()
    toast('Demo data restored')
  }

  const userCard = (small) => (
    <div className="flex shrink-0 items-center gap-3 border-t border-white/10 px-4 py-3">
      <Avatar name={user.name} />
      {!small && <>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white">{user.name}</p><p className="truncate text-xs text-neutral-500">{user.role}</p></div>
        <Button type="text" onClick={handleLogout} aria-label="Log out" icon={<LogOut className="size-4 text-neutral-400" />} />
      </>}
    </div>
  )

  return (
    <Layout className="min-h-screen">
      <Sider width={280} collapsedWidth={80} collapsed={collapsed} trigger={null} breakpoint="lg" onBreakpoint={(broken) => broken && setCollapsed(false)}
        className="!sticky top-0 !hidden h-screen lg:!block">
        <div className="flex h-full flex-col">
          <div className={`flex h-16 shrink-0 items-center border-b border-white/10 px-4 ${collapsed ? 'justify-center' : ''}`}><Logo dark collapsed={collapsed} to="/app/dashboard" /></div>
          <div className="scrollbar-none flex-1 overflow-y-auto overflow-x-hidden"><Menu theme="dark" mode="inline" inlineCollapsed={collapsed} selectedKeys={[selected]} openKeys={collapsed ? undefined : openKeys} onOpenChange={setOpenKeys} items={items} onClick={go} className="!border-0" /></div>
        </div>
      </Sider>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} placement="left" size={300} closable={false}
        styles={{ body: { padding: 0, background: '#0a0a0a', display: 'flex', flexDirection: 'column' }, header: { display: 'none' } }}>
        <div className="flex h-16 shrink-0 items-center border-b border-white/10 px-4"><Logo dark to="/app/dashboard" /></div>
        <div className="scrollbar-none flex-1 overflow-y-auto overflow-x-hidden py-2"><Menu theme="dark" mode="inline" selectedKeys={[selected]} defaultOpenKeys={['admin']} items={mobileItems} onClick={go} className="!border-0" /></div>
        {userCard(false)}
      </Drawer>

      <Layout>
        <Header className="sticky top-0 z-30 flex items-center gap-3 !leading-normal border-b border-black/5 !px-4 backdrop-blur sm:!px-6">
          <Button type="text" className="lg:!hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu" icon={<MenuIcon className="size-5" />} />
          <Button type="text" className="!hidden lg:!inline-flex" onClick={() => setCollapsed((c) => !c)} aria-label="Toggle sidebar"
            icon={collapsed ? <PanelLeft className="size-5 text-neutral-500" /> : <PanelLeftClose className="size-5 text-neutral-500" />} />
          <GlobalSearch />
          <div className="ml-auto flex items-center gap-3">
            <AntBadge dot color="#d4af37" offset={[-4, 4]}>
              <Button type="text" shape="circle" aria-label="Notifications" icon={<Bell className="size-5" />} />
            </AntBadge>
            <Dropdown label="Account" trigger={
              <span className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 hover:bg-neutral-100">
                <Avatar name={user.name} />
                <span className="hidden text-left leading-tight md:block">
                  <span className="block text-sm font-medium">{user.name}</span>
                  <span className="flex items-center gap-1 text-xs text-neutral-500"><span className="size-1.5 rounded-full" style={{ background: user.roleColor }} />{user.role}</span>
                </span>
              </span>} items={[
              { label: 'Switch demo account', icon: UserRoundCog, onClick: () => setSwitcher(true) },
              { label: 'Reset demo data', icon: RotateCcw, onClick: resetData, hidden: !can('settings', 'edit') },
              { divider: true, label: 'd' },
              { label: 'Log out', icon: LogOut, onClick: handleLogout, danger: true },
            ]} />
          </div>
        </Header>
        <Modal open={switcher} onCancel={() => setSwitcher(false)} footer={null} title="Switch demo account" centered width={520}>
          <p className="mb-4 text-sm text-neutral-500">Sign in as another user to see exactly what their role can access. Demo password: <code>{DEMO_PASSWORD}</code></p>
          <div className="space-y-2">
            {store.all('users').map((u) => (
              <button key={u.id} type="button" disabled={u.id === user.id} onClick={() => switchTo(u)}
                className="flex w-full items-center gap-3 rounded-xl border border-black/5 px-3 py-2.5 text-left transition hover:border-gold-400 hover:bg-gold-50/50 disabled:cursor-default disabled:bg-gold-50">
                <Avatar name={u.name} size="sm" />
                <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{u.name}{u.id === user.id && ' (you)'}</span><span className="block truncate text-xs text-neutral-500">{u.email}</span></span>
                <RoleTag roleId={u.role} />
                {u.status !== 'Active' && <Tag color={u.status === 'Suspended' ? 'error' : 'processing'} className="!m-0 !rounded-full">{u.status}</Tag>}
              </button>
            ))}
          </div>
        </Modal>
        <Content className="px-4 py-4 sm:px-5 lg:px-6 lg:py-5">
          <div key={pathname} className="mx-auto max-w-[1600px] animate-fade-up"><Outlet /></div>
        </Content>
        <AssistantPanel />
      </Layout>
    </Layout>
  )
}
