// Icons usable by name in data configs (src/config/modules). Importing them explicitly keeps the bundle small.
// Add a new icon here before using its name in a config.
import {
  Activity, AlarmClock, Award, BadgeCheck, Ban, BookOpen, CalendarCheck, CalendarClock, CalendarDays, CircleCheck, CirclePlay, CircleX, Clock, Coins, DoorOpen, Eye, EyeOff, FilePen, FileSignature, FileText, Flag, Gauge, Handshake, HardDrive, Hourglass, Inbox, IndianRupee, KeyRound, ListChecks, ListTodo, LogIn, LogOut, Mail, MapPin, Megaphone, Mic, Navigation, Pause, Plane, Play, Radio, Receipt, Rocket, RotateCcw, Route, ScanLine, Send, ShieldCheck, ShoppingBag, Sparkles, Store, Target, Timer, Trash2, TrendingUp, Trophy, UserCheck, UserPlus, Users, Video, Wallet, Wrench,
  Building2, ClipboardList, FileSpreadsheet, FolderKanban, Gift, HardHat, Network, Sun,
} from 'lucide-react'

export const ICONS = { Activity, AlarmClock, Award, BadgeCheck, Ban, BookOpen, CalendarCheck, CalendarClock, CalendarDays, CircleCheck, CirclePlay, CircleX, Clock, Coins, DoorOpen, Eye, EyeOff, FilePen, FileSignature, FileText, Flag, Gauge, Handshake, HardDrive, Hourglass, Inbox, IndianRupee, KeyRound, ListChecks, ListTodo, LogIn, LogOut, Mail, MapPin, Megaphone, Mic, Navigation, Pause, Plane, Play, Radio, Receipt, Rocket, RotateCcw, Route, ScanLine, Send, ShieldCheck, ShoppingBag, Sparkles, Store, Target, Timer, Trash2, TrendingUp, Trophy, UserCheck, UserPlus, Users, Video, Wallet, Wrench,
  Building2, ClipboardList, FileSpreadsheet, FolderKanban, Gift, HardHat, Network, Sun }

export const getIcon = (name) => ICONS[name]
