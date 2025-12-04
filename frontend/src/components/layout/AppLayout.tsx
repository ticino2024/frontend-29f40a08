import DashboardIcon from '@mui/icons-material/Dashboard'
import GroupsIcon from '@mui/icons-material/Groups'
import MenuIcon from '@mui/icons-material/Menu'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
import SettingsIcon from '@mui/icons-material/Settings'
import ViewKanbanIcon from '@mui/icons-material/ViewKanban'
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { NotificationBell } from '@/components/notifications/NotificationBell'
import { useAuth } from '@/hooks/useAuth'
import { useAppSelector } from '@/store/hooks'
import { selectUnreadCount } from '@/store/slices/notificationSlice'

const navItems = [
  { label: 'Overview', path: '/', icon: <DashboardIcon /> },
  { label: 'Boards', path: '/boards', icon: <ViewKanbanIcon /> },
  { label: 'Analytics', path: '/analytics', icon: <QueryStatsIcon /> },
  { label: 'Projects', path: '/projects', icon: <GroupsIcon /> },
  { label: 'Settings', path: '/settings', icon: <SettingsIcon /> },
]

const drawerWidth = 260

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, signOut } = useAuth()
  const unread = useAppSelector(selectUnreadCount)
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box px={3} py={2}>
        <Typography variant="h5" fontWeight={700} color="primary">
          TaskForge
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Deliver faster with focus
        </Typography>
      </Box>
      <Divider />
      <List sx={{ flex: 1 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            selected={location.pathname === item.path}
            onClick={() => {
              navigate(item.path)
              setMobileOpen(false)
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      {user && (
        <Box px={3} py={2} display="flex" alignItems="center" gap={1.5}>
          <Avatar src={user.avatar} alt={user.name} />
          <Box>
            <Typography fontWeight={600}>{user.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {user.role}
            </Typography>
          </Box>
        </Box>
      )}
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backdropFilter: 'blur(8px)',
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          {!isDesktop && (
            <IconButton color="inherit" edge="start" onClick={() => setMobileOpen((prev) => !prev)}>
              <MenuIcon />
            </IconButton>
          )}
          <Box flex={1} />
          <NotificationBell count={unread} onClick={() => navigate('/boards')} />
          {user && (
            <IconButton color="inherit" onClick={(event) => setAnchorEl(event.currentTarget)}>
              <Avatar src={user.avatar} alt={user.name} sx={{ width: 36, height: 36 }} />
            </IconButton>
          )}
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
            <MenuItem
              onClick={() => {
                navigate('/settings')
                setAnchorEl(null)
              }}
            >
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null)
                signOut()
                navigate('/login')
              }}
            >
              Sign out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isDesktop ? 'permanent' : 'temporary'}
          open={isDesktop ? true : mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  )
}
